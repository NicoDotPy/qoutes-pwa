    const STORAGE_KEY = "nigru_qoute_data_v1";
    const SYNC_KEY = "nigru_qoute_sync_v1";

    const I18N = {
      de: {
        appTitle: "Zitate",
        quotesCount: (n) => `${n} Zitate`,
        filteredCount: (v, t) => `${v} von ${t}`,
        selectedCount: (n) => `${n} ausgewählt`,
        allQuotes: "Alle Zitate",
        noCategory: "Keine",
        trash: "Papierkorb",
        categories: "Kategorien",
        settings: "Einstellungen",
        favOnly: "Nur Favoriten",
        alphaAsc: "Alphabetisch (A–Z)",
        newest: "Neueste zuerst",
        oldest: "Älteste zuerst",
        authorAsc: "Autor (A–Z)",
        authorDesc: "Autor (Z–A)",
        selectMode: "Auswählen",
        searchPlaceholder: "Zitate oder Autoren durchsuchen…",
        emptyList: "Keine Zitate vorhanden.",
        emptyTrash: "Der Papierkorb ist leer.",
        emptyTrashBtn: "Papierkorb leeren",
        newQuote: "Neues Zitat",
        editQuote: "Zitat bearbeiten",
        unknown: "Unbekannt",
        copied: "In Zwischenablage kopiert",
        movedTrash: (n) => n === 1 ? "Zitat in den Papierkorb verschoben" : `${n} Zitate in den Papierkorb verschoben`,
        undo: "Rückgängig",
        restored: "Zitat wiederhergestellt",
        dupTitle: (p) => `Mögliches Duplikat (${p} % Ähnlichkeit)`,
        dupDesc: "Ein sehr ähnliches Zitat existiert bereits. Möchtest du es trotzdem speichern?"
      },
      en: {
        appTitle: "Quotes",
        quotesCount: (n) => `${n} quotes`,
        filteredCount: (v, t) => `${v} of ${t}`,
        selectedCount: (n) => `${n} selected`,
        allQuotes: "All quotes",
        noCategory: "None",
        trash: "Bin",
        categories: "Categories",
        settings: "Settings",
        favOnly: "Favourites only",
        alphaAsc: "Alphabetical (A–Z)",
        newest: "Newest first",
        oldest: "Oldest first",
        authorAsc: "Author (A–Z)",
        authorDesc: "Author (Z–A)",
        selectMode: "Select",
        searchPlaceholder: "Search quotes or authors…",
        emptyList: "No quotes yet.",
        emptyTrash: "The bin is empty.",
        emptyTrashBtn: "Empty bin",
        newQuote: "New quote",
        editQuote: "Edit quote",
        unknown: "Unknown",
        copied: "Copied to clipboard",
        movedTrash: (n) => n === 1 ? "Quote moved to bin" : `${n} quotes moved to bin`,
        undo: "Undo",
        restored: "Quote restored",
        dupTitle: (p) => `Possible duplicate (${p}% similarity)`,
        dupDesc: "A very similar quote already exists. Save anyway?"
      }
    };

    let state = loadState();
    let syncConfig = loadSyncConfig();
    let ui = {
      filter: "all", // "all" | "none" | "trash" | categoryId
      onlyFavorites: false,
      sortOrder: "alpha_asc",
      searchQuery: "",
      searchOpen: false,
      selectionMode: false,
      selectedIds: new Set(),
      editingQuoteId: null,
      editorCatIds: new Set(),
      pendingQuote: null
    };

    function uuid() {
      return crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2);
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            lang: parsed.lang === "en" ? "en" : "de",
            updatedAt: parsed.updatedAt || 0,
            categories: Array.isArray(parsed.categories) ? parsed.categories : [],
            quotes: Array.isArray(parsed.quotes) ? parsed.quotes : []
          };
        }
      } catch (_) {}
      return { lang: "de", updatedAt: Date.now(), categories: [], quotes: [] };
    }

    function loadSyncConfig() {
      try {
        const raw = localStorage.getItem(SYNC_KEY);
        if (raw) return JSON.parse(raw);
      } catch (_) {}
      return { token: "", gistId: "" };
    }

    function saveSyncConfig() {
      localStorage.setItem(SYNC_KEY, JSON.stringify(syncConfig));
      updateSyncUiVisibility();
    }

    function saveState(triggerCloudPush = true) {
      state.updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      render();
      if (triggerCloudPush && syncConfig.token) {
        pushToGist(true);
      }
    }

    function t() {
      return I18N[state.lang] || I18N.de;
    }

    /* Duplicate Detection (>= 85%) */
    function normalizeText(str) {
      return str
        .toLowerCase()
        .replace(/[„“"'.,!?;:()\-–—]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function levenshtein(a, b) {
      if (a === b) return 0;
      if (!a.length) return b.length;
      if (!b.length) return a.length;
      const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
      const curr = new Array(b.length + 1);
      for (let i = 1; i <= a.length; i++) {
        curr[0] = i;
        for (let j = 1; j <= b.length; j++) {
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
        }
        for (let k = 0; k < prev.length; k++) prev[k] = curr[k];
      }
      return prev[b.length];
    }

    function combinedSimilarity(textA, textB) {
      const a = normalizeText(textA);
      const b = normalizeText(textB);
      if (!a || !b) return 0;
      const maxLen = Math.max(a.length, b.length);
      const charSim = (maxLen - levenshtein(a, b)) / maxLen;

      const setA = new Set(a.split(" ").filter(Boolean));
      const setB = new Set(b.split(" ").filter(Boolean));
      let inter = 0;
      setA.forEach((w) => { if (setB.has(w)) inter++; });
      const union = new Set([...setA, ...setB]).size;
      const wordSim = union ? inter / union : 0;

      return charSim * 0.65 + wordSim * 0.35;
    }

    function findDuplicate(candidateText, ignoreId = null) {
      let best = null;
      for (const q of state.quotes) {
        if (q.isDeleted || q.id === ignoreId) continue;
        const score = combinedSimilarity(candidateText, q.text);
        if (score >= 0.85 && (!best || score > best.score)) {
          best = { quote: q, score };
        }
      }
      return best;
    }

    /* Filtering & Sorting */
    function getVisibleQuotes() {
      const activeQuotes = state.quotes.filter((q) => !q.isDeleted);
      if (ui.filter === "trash") {
        return state.quotes
          .filter((q) => q.isDeleted)
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      }

      const qLower = ui.searchQuery.trim().toLowerCase();
      const filtered = activeQuotes.filter((q) => {
        if (ui.filter === "none" && (q.categoryIds && q.categoryIds.length > 0)) return false;
        if (ui.filter !== "all" && ui.filter !== "none" && !(q.categoryIds || []).includes(ui.filter)) return false;
        if (ui.onlyFavorites && !q.isFavorite) return false;
        if (qLower) {
          const inText = q.text.toLowerCase().includes(qLower);
          const inAuthor = (q.author || "").toLowerCase().includes(qLower);
          if (!inText && !inAuthor) return false;
        }
        return true;
      });

      return filtered.sort((a, b) => {
        if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
        switch (ui.sortOrder) {
          case "newest":
            return (b.createdAt || 0) - (a.createdAt || 0);
          case "oldest":
            return (a.createdAt || 0) - (b.createdAt || 0);
          case "author_asc":
            return (a.author || "").localeCompare(b.author || "", undefined, { sensitivity: "base" }) ||
              a.text.localeCompare(b.text, undefined, { sensitivity: "base" });
          case "author_desc":
            return (b.author || "").localeCompare(a.author || "", undefined, { sensitivity: "base" }) ||
              a.text.localeCompare(b.text, undefined, { sensitivity: "base" });
          case "alpha_asc":
          default:
            return a.text.localeCompare(b.text, undefined, { sensitivity: "base" });
        }
      });
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function highlightHtml(text, query) {
      const safe = escapeHtml(text);
      const q = query.trim();
      if (!q) return safe;
      const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return safe.replace(new RegExp(`(${escapedQ})`, "gi"), "<mark>$1</mark>");
    }

    /* Snackbar */
    let snackbarTimer = null;
    function showSnackbar(message, actionLabel = null, onAction = null) {
      const bar = document.getElementById("snackbar");
      const msg = document.getElementById("snackbarMsg");
      const btn = document.getElementById("snackbarActionBtn");
      msg.textContent = message;
      if (actionLabel && onAction) {
        btn.textContent = actionLabel;
        btn.style.display = "inline";
        btn.onclick = () => {
          bar.classList.remove("open");
          onAction();
        };
      } else {
        btn.style.display = "none";
        btn.onclick = null;
      }
      bar.classList.add("open");
      clearTimeout(snackbarTimer);
      snackbarTimer = setTimeout(() => bar.classList.remove("open"), 4200);
    }

    /* Render */
    function render() {
      const tr = t();
      document.documentElement.lang = state.lang;
      document.getElementById("drawerTitle").textContent = tr.appTitle;
      document.getElementById("labelAllQuotes").textContent = tr.allQuotes;
      document.getElementById("labelNoCategory").textContent = tr.noCategory;
      document.getElementById("labelTrash").textContent = tr.trash;
      document.getElementById("labelCategoriesHeader").textContent = tr.categories;
      document.getElementById("labelSettings").textContent = tr.settings;
      document.getElementById("menuFavOnlyLabel").textContent = tr.favOnly;
      document.getElementById("searchInput").placeholder = tr.searchPlaceholder;
      document.getElementById("emptyTrashBtn").textContent = tr.emptyTrashBtn;

      const sortLabels = {
        alpha_asc: tr.alphaAsc,
        newest: tr.newest,
        oldest: tr.oldest,
        author_asc: tr.authorAsc,
        author_desc: tr.authorDesc
      };
      document.querySelectorAll(".sort-opt").forEach((el) => {
        const key = el.dataset.sort;
        el.innerHTML = (ui.sortOrder === key ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> ` : "") + sortLabels[key];
      });
      document.getElementById("menuSelectMode").textContent = tr.selectMode;
      document.getElementById("menuFavOnly").classList.toggle("fav-active", ui.onlyFavorites);

      const activeQuotes = state.quotes.filter((q) => !q.isDeleted);
      const trashedQuotes = state.quotes.filter((q) => q.isDeleted);
      const uncategorizedCount = activeQuotes.filter((q) => !q.categoryIds || q.categoryIds.length === 0).length;

      document.getElementById("countAll").textContent = activeQuotes.length;
      document.getElementById("countNone").textContent = uncategorizedCount;
      document.getElementById("countTrash").textContent = trashedQuotes.length;

      document.getElementById("filterAllBtn").classList.toggle("active", ui.filter === "all");
      document.getElementById("filterNoneBtn").classList.toggle("active", ui.filter === "none");
      document.getElementById("filterTrashBtn").classList.toggle("active", ui.filter === "trash");

      // Categories in Drawer
      const catListEl = document.getElementById("drawerCategoriesList");
      catListEl.innerHTML = "";
      state.categories.forEach((cat) => {
        const count = activeQuotes.filter((q) => (q.categoryIds || []).includes(cat.id)).length;
        const row = document.createElement("div");
        row.className = "cat-row";
        row.innerHTML = `
          <button class="drawer-item ${ui.filter === cat.id ? "active" : ""}">
            <span class="cat-name">${escapeHtml(cat.name)}</span>
            <span class="badge">${count}</span>
          </button>
          <button class="mini-btn" title="Umbenennen"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
          <button class="mini-btn" title="Löschen"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></svg></button>
        `;
        const [selectBtn, editBtn, delBtn] = row.querySelectorAll("button");
        selectBtn.onclick = () => {
          ui.filter = cat.id;
          closeDrawer();
          render();
        };
        editBtn.onclick = () => {
          const next = prompt("Kategorie umbenennen:", cat.name);
          if (next && next.trim()) {
            cat.name = next.trim();
            saveState();
          }
        };
        delBtn.onclick = () => {
          if (confirm(`Kategorie „${cat.name}“ löschen? Zitate bleiben erhalten und wechseln ggf. zu „Keine“.`)) {
            state.categories = state.categories.filter((c) => c.id !== cat.id);
            state.quotes.forEach((q) => {
              q.categoryIds = (q.categoryIds || []).filter((id) => id !== cat.id);
            });
            if (ui.filter === cat.id) ui.filter = "all";
            saveState();
          }
        };
        catListEl.appendChild(row);
      });

      // Topbar mode
      document.getElementById("normalTopbar").style.display = ui.selectionMode ? "none" : "block";
      document.getElementById("selectionTopbar").style.display = ui.selectionMode ? "block" : "none";
      document.getElementById("selectionCountLabel").textContent = tr.selectedCount(ui.selectedIds.size);

      const visible = getVisibleQuotes();
      const isFiltered = ui.filter !== "all" || ui.onlyFavorites || ui.searchQuery.trim().length > 0;
      document.getElementById("quoteCounter").textContent =
        ui.filter === "trash"
          ? `${tr.trash} (${visible.length})`
          : isFiltered
            ? tr.filteredCount(visible.length, activeQuotes.length)
            : tr.quotesCount(activeQuotes.length);

      document.getElementById("trashToolbar").style.display =
        ui.filter === "trash" && visible.length > 0 ? "flex" : "none";
      document.getElementById("addQuoteFab").style.display =
        ui.filter === "trash" || ui.selectionMode ? "none" : "flex";

      // Quote List
      const listEl = document.getElementById("quotesList");
      listEl.innerHTML = "";

      if (!visible.length) {
        listEl.innerHTML = `<div class="empty-state">${ui.filter === "trash" ? tr.emptyTrash : tr.emptyList}</div>`;
        return;
      }

      const catMap = new Map(state.categories.map((c) => [c.id, c.name]));

      visible.forEach((quote) => {
        const card = document.createElement("article");
        card.className = "quote-card" + (ui.selectedIds.has(quote.id) ? " selected" : "");

        const tagsHtml = (quote.categoryIds || [])
          .map((id) => catMap.get(id))
          .filter(Boolean)
          .map((name) => `<span class="tag-pill">${escapeHtml(name)}</span>`)
          .join("");

        const actionsHtml = ui.filter === "trash"
          ? `
            <button class="icon-btn" data-act="restore" title="Wiederherstellen"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button>
            <button class="icon-btn" data-act="purge" title="Endgültig löschen"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
          `
          : `
            <button class="icon-btn" data-act="copy" title="Kopieren"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg></button>
            <button class="icon-btn ${quote.isFavorite ? "active" : ""}" data-act="fav" title="Favorit">${quote.isFavorite ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>` : `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`}</button>
            <button class="icon-btn" data-act="edit" title="Bearbeiten"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
            <button class="icon-btn" data-act="trash" title="Papierkorb"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></svg></button>
          `;

        card.innerHTML = `
          <p class="quote-text">„${highlightHtml(quote.text, ui.searchQuery)}“</p>
          <div class="quote-meta">
            <span class="quote-author">– ${highlightHtml(quote.author || tr.unknown, ui.searchQuery)}</span>
            <div class="card-actions">${actionsHtml}</div>
          </div>
          ${tagsHtml ? `<div class="quote-tags">${tagsHtml}</div>` : ""}
        `;

        // Long press for multi-select
        let pressTimer = null;
        card.addEventListener("pointerdown", (e) => {
          if (ui.filter === "trash" || e.target.closest("button")) return;
          pressTimer = setTimeout(() => {
            ui.selectionMode = true;
            ui.selectedIds.add(quote.id);
            render();
          }, 450);
        });
        card.addEventListener("pointerup", () => clearTimeout(pressTimer));
        card.addEventListener("pointerleave", () => clearTimeout(pressTimer));

        card.addEventListener("click", (e) => {
          if (e.target.closest("button")) return;
          if (ui.selectionMode) {
            if (ui.selectedIds.has(quote.id)) ui.selectedIds.delete(quote.id);
            else ui.selectedIds.add(quote.id);
            if (ui.selectedIds.size === 0) ui.selectionMode = false;
            render();
          }
        });

        card.querySelectorAll("button[data-act]").forEach((btn) => {
          btn.onclick = (e) => {
            e.stopPropagation();
            const act = btn.dataset.act;
            if (act === "copy") {
              const formatted = `„${quote.text}“ – ${quote.author || tr.unknown}`;
              navigator.clipboard?.writeText(formatted);
              showSnackbar(tr.copied);
            } else if (act === "fav") {
              quote.isFavorite = !quote.isFavorite;
              saveState();
            } else if (act === "edit") {
              openQuoteModal(quote);
            } else if (act === "trash") {
              moveToTrashWithUndo([quote.id]);
            } else if (act === "restore") {
              quote.isDeleted = false;
              saveState();
              showSnackbar(tr.restored);
            } else if (act === "purge") {
              if (confirm("Zitat endgültig löschen?")) {
                state.quotes = state.quotes.filter((q) => q.id !== quote.id);
                saveState();
              }
            }
          };
        });

        listEl.appendChild(card);
      });
    }

    function moveToTrashWithUndo(ids) {
      if (!ids.length) return;
      const idSet = new Set(ids);
      state.quotes.forEach((q) => {
        if (idSet.has(q.id)) q.isDeleted = true;
      });
      ui.selectionMode = false;
      ui.selectedIds.clear();
      saveState();
      showSnackbar(t().movedTrash(ids.length), t().undo, () => {
        state.quotes.forEach((q) => {
          if (idSet.has(q.id)) q.isDeleted = false;
        });
        saveState();
      });
    }

    /* Quote Editor Modal */
    function openQuoteModal(quote = null) {
      ui.editingQuoteId = quote ? quote.id : null;
      ui.editorCatIds = new Set(quote ? (quote.categoryIds || []) : []);
      document.getElementById("quoteModalTitle").textContent = quote ? t().editQuote : t().newQuote;
      document.getElementById("quoteTextInput").value = quote ? quote.text : "";
      document.getElementById("quoteAuthorInput").value = quote ? quote.author : "";
      document.getElementById("inlineNewCategoryInput").value = "";

      const authors = [...new Set(state.quotes.filter((q) => !q.isDeleted && q.author).map((q) => q.author))].sort();
      const datalist = document.getElementById("authorsDatalist");
      datalist.innerHTML = authors.map((a) => `<option value="${escapeHtml(a)}"></option>`).join("");

      renderEditorCategoryChips();
      document.getElementById("quoteModalBackdrop").classList.add("open");
    }

    function renderEditorCategoryChips() {
      const container = document.getElementById("editorCategoryChips");
      container.innerHTML = "";
      state.categories.forEach((cat) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip" + (ui.editorCatIds.has(cat.id) ? " selected" : "");
        chip.textContent = cat.name;
        chip.onclick = () => {
          if (ui.editorCatIds.has(cat.id)) ui.editorCatIds.delete(cat.id);
          else ui.editorCatIds.add(cat.id);
          renderEditorCategoryChips();
        };
        container.appendChild(chip);
      });
    }

    function commitQuoteSave(text, author, catIds, editId) {
      if (editId) {
        const target = state.quotes.find((q) => q.id === editId);
        if (target) {
          target.text = text;
          target.author = author;
          target.categoryIds = [...catIds];
        }
      } else {
        state.quotes.push({
          id: uuid(),
          text,
          author,
          isFavorite: false,
          isDeleted: false,
          createdAt: Date.now(),
          categoryIds: [...catIds]
        });
      }
      document.getElementById("quoteModalBackdrop").classList.remove("open");
      document.getElementById("duplicateModalBackdrop").classList.remove("open");
      ui.pendingQuote = null;
      saveState();
    }

    /* GitHub Gist Sync */
    function updateSyncUiVisibility() {
      document.getElementById("syncNowBtn").style.display = syncConfig.token ? "inline-flex" : "none";
      document.getElementById("gistTokenInput").value = syncConfig.token || "";
      document.getElementById("gistIdInput").value = syncConfig.gistId || "";
    }

    async function pushToGist(silent = false) {
      if (!syncConfig.token) return;
      const statusEl = document.getElementById("syncStatusText");
      statusEl.textContent = "Status: Sende…";
      const payload = {
        description: "Zitate App Backup Sync",
        public: false,
        files: {
          "zitate_sync.json": {
            content: JSON.stringify(state, null, 2)
          }
        }
      };
      try {
        const url = syncConfig.gistId
          ? `https://api.github.com/gists/${encodeURIComponent(syncConfig.gistId)}`
          : "https://api.github.com/gists";
        const method = syncConfig.gistId ? "PATCH" : "POST";
        const res = await fetch(url, {
          method,
          headers: {
            "Authorization": `Bearer ${syncConfig.token}`,
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        if (!syncConfig.gistId && data.id) {
          syncConfig.gistId = data.id;
          saveSyncConfig();
        }
        statusEl.textContent = "Status: Synchronisiert (" + new Date().toLocaleTimeString() + ")";
        if (!silent) showSnackbar("Mit GitHub Gist synchronisiert");
      } catch (err) {
        statusEl.textContent = "Status: Sync-Fehler (" + err.message + ")";
        if (!silent) showSnackbar("Sync fehlgeschlagen: " + err.message);
      }
    }

    async function pullFromGist(silent = false) {
      if (!syncConfig.token || !syncConfig.gistId) return;
      const statusEl = document.getElementById("syncStatusText");
      statusEl.textContent = "Status: Lade…";
      try {
        const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(syncConfig.gistId)}`, {
          headers: {
            "Authorization": `Bearer ${syncConfig.token}`,
            "Accept": "application/vnd.github+json"
          }
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        const file = data.files && data.files["zitate_sync.json"];
        if (!file || !file.content) throw new Error("Datei im Gist nicht gefunden");
        const remote = JSON.parse(file.content);
        if (Array.isArray(remote.quotes)) {
          state = {
            lang: remote.lang === "en" ? "en" : "de",
            updatedAt: remote.updatedAt || Date.now(),
            categories: Array.isArray(remote.categories) ? remote.categories : [],
            quotes: remote.quotes
          };
          saveState(false);
          statusEl.textContent = "Status: Geladen (" + new Date().toLocaleTimeString() + ")";
          if (!silent) showSnackbar("Daten vom Gist geladen");
        }
      } catch (err) {
        statusEl.textContent = "Status: Lade-Fehler (" + err.message + ")";
        if (!silent) showSnackbar("Laden fehlgeschlagen: " + err.message);
      }
    }

    /* Events */
    function openDrawer() {
      document.getElementById("navDrawer").classList.add("open");
      document.getElementById("drawerBackdrop").classList.add("open");
    }
    function closeDrawer() {
      document.getElementById("navDrawer").classList.remove("open");
      document.getElementById("drawerBackdrop").classList.remove("open");
    }

    document.getElementById("openDrawerBtn").onclick = openDrawer;
    document.getElementById("closeDrawerBtn").onclick = closeDrawer;
    document.getElementById("drawerBackdrop").onclick = closeDrawer;

    document.getElementById("filterAllBtn").onclick = () => { ui.filter = "all"; closeDrawer(); render(); };
    document.getElementById("filterNoneBtn").onclick = () => { ui.filter = "none"; closeDrawer(); render(); };
    document.getElementById("filterTrashBtn").onclick = () => { ui.filter = "trash"; closeDrawer(); render(); };

    document.getElementById("newCategoryDrawerBtn").onclick = () => {
      const name = prompt("Neue Kategorie:");
      if (name && name.trim()) {
        const exists = state.categories.some((c) => c.name.toLowerCase() === name.trim().toLowerCase());
        if (!exists) {
          state.categories.push({ id: uuid(), name: name.trim() });
          saveState();
        }
      }
    };

    document.getElementById("toggleSearchBtn").onclick = () => {
      ui.searchOpen = !ui.searchOpen;
      const bar = document.getElementById("searchBar");
      bar.classList.toggle("open", ui.searchOpen);
      if (ui.searchOpen) document.getElementById("searchInput").focus();
      else {
        ui.searchQuery = "";
        document.getElementById("searchInput").value = "";
        render();
      }
    };

    document.getElementById("searchInput").oninput = (e) => {
      ui.searchQuery = e.target.value;
      render();
    };
    document.getElementById("clearSearchBtn").onclick = () => {
      ui.searchQuery = "";
      document.getElementById("searchInput").value = "";
      render();
    };

    const filterMenu = document.getElementById("filterMenu");
    document.getElementById("toggleMenuBtn").onclick = (e) => {
      e.stopPropagation();
      filterMenu.classList.toggle("open");
    };
    document.addEventListener("click", () => filterMenu.classList.remove("open"));

    document.getElementById("menuFavOnly").onclick = () => {
      ui.onlyFavorites = !ui.onlyFavorites;
      render();
    };

    document.querySelectorAll(".sort-opt").forEach((btn) => {
      btn.onclick = () => {
        ui.sortOrder = btn.dataset.sort;
        render();
      };
    });

    document.getElementById("menuSelectMode").onclick = () => {
      ui.selectionMode = true;
      ui.selectedIds.clear();
      render();
    };

    /* Selection Actions */
    document.getElementById("exitSelectionBtn").onclick = () => {
      ui.selectionMode = false;
      ui.selectedIds.clear();
      render();
    };

    document.getElementById("batchSelectAllBtn").onclick = () => {
      const visible = getVisibleQuotes();
      if (ui.selectedIds.size === visible.length) ui.selectedIds.clear();
      else visible.forEach((q) => ui.selectedIds.add(q.id));
      render();
    };

    document.getElementById("batchFavBtn").onclick = () => {
      const selected = state.quotes.filter((q) => ui.selectedIds.has(q.id));
      const allFav = selected.every((q) => q.isFavorite);
      selected.forEach((q) => { q.isFavorite = !allFav; });
      saveState();
    };

    document.getElementById("batchCatBtn").onclick = () => {
      if (!ui.selectedIds.size) return;
      const box = document.getElementById("batchCategoryChips");
      box.innerHTML = "";
      if (!state.categories.length) {
        box.innerHTML = `<span class="hint-text">Noch keine Kategorien angelegt.</span>`;
      } else {
        state.categories.forEach((cat) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "chip";
          chip.textContent = cat.name;
          chip.onclick = () => {
            state.quotes.forEach((q) => {
              if (ui.selectedIds.has(q.id)) {
                const set = new Set(q.categoryIds || []);
                set.add(cat.id);
                q.categoryIds = [...set];
              }
            });
            document.getElementById("batchCatModalBackdrop").classList.remove("open");
            saveState();
            showSnackbar(`Kategorie „${cat.name}“ zugewiesen`);
          };
          box.appendChild(chip);
        });
      }
      document.getElementById("batchCatModalBackdrop").classList.add("open");
    };
    document.getElementById("closeBatchCatBtn").onclick = () =>
      document.getElementById("batchCatModalBackdrop").classList.remove("open");

    document.getElementById("batchTrashBtn").onclick = () => {
      moveToTrashWithUndo([...ui.selectedIds]);
    };

    document.getElementById("emptyTrashBtn").onclick = () => {
      if (confirm("Alle Zitate im Papierkorb endgültig löschen?")) {
        state.quotes = state.quotes.filter((q) => !q.isDeleted);
        saveState();
      }
    };

    /* Add/Edit Modal Events */
    document.getElementById("addQuoteFab").onclick = () => openQuoteModal(null);
    document.getElementById("cancelQuoteModalBtn").onclick = () =>
      document.getElementById("quoteModalBackdrop").classList.remove("open");

    document.getElementById("setUnknownAuthorBtn").onclick = () => {
      document.getElementById("quoteAuthorInput").value = t().unknown;
    };

    document.getElementById("inlineAddCategoryBtn").onclick = () => {
      const inp = document.getElementById("inlineNewCategoryInput");
      const name = inp.value.trim();
      if (!name) return;
      let cat = state.categories.find((c) => c.name.toLowerCase() === name.toLowerCase());
      if (!cat) {
        cat = { id: uuid(), name };
        state.categories.push(cat);
      }
      ui.editorCatIds.add(cat.id);
      inp.value = "";
      renderEditorCategoryChips();
    };

    document.getElementById("saveQuoteModalBtn").onclick = () => {
      const text = document.getElementById("quoteTextInput").value.trim();
      const author = document.getElementById("quoteAuthorInput").value.trim() || t().unknown;
      if (!text) {
        alert("Bitte einen Zitattext eingeben.");
        return;
      }
      const dup = findDuplicate(text, ui.editingQuoteId);
      if (dup) {
        const pct = Math.round(dup.score * 100);
        ui.pendingQuote = { text, author, catIds: [...ui.editorCatIds], editId: ui.editingQuoteId };
        document.getElementById("dupModalTitle").textContent = t().dupTitle(pct);
        document.getElementById("dupModalDesc").textContent = t().dupDesc;
        document.getElementById("dupExistingBox").textContent = `„${dup.quote.text}“ – ${dup.quote.author}`;
        document.getElementById("dupNewBox").textContent = `„${text}“ – ${author}`;
        document.getElementById("quoteModalBackdrop").classList.remove("open");
        document.getElementById("duplicateModalBackdrop").classList.add("open");
      } else {
        commitQuoteSave(text, author, ui.editorCatIds, ui.editingQuoteId);
      }
    };

    document.getElementById("dupCancelBtn").onclick = () => {
      ui.pendingQuote = null;
      document.getElementById("duplicateModalBackdrop").classList.remove("open");
    };
    document.getElementById("dupSaveAnywayBtn").onclick = () => {
      if (ui.pendingQuote) {
        commitQuoteSave(ui.pendingQuote.text, ui.pendingQuote.author, ui.pendingQuote.catIds, ui.pendingQuote.editId);
      }
    };

    /* Settings, Export/Import & Sync Events */
    document.getElementById("openSettingsBtn").onclick = () => {
      closeDrawer();
      document.getElementById("langSelect").value = state.lang;
      updateSyncUiVisibility();
      document.getElementById("settingsModalBackdrop").classList.add("open");
    };
    document.getElementById("closeSettingsBtn").onclick = () =>
      document.getElementById("settingsModalBackdrop").classList.remove("open");

    document.getElementById("langSelect").onchange = (e) => {
      state.lang = e.target.value;
      saveState();
    };

    document.getElementById("saveSyncConfigBtn").onclick = () => {
      syncConfig.token = document.getElementById("gistTokenInput").value.trim();
      syncConfig.gistId = document.getElementById("gistIdInput").value.trim();
      saveSyncConfig();
      showSnackbar("Sync-Einstellungen gespeichert");
    };
    document.getElementById("syncPushBtn").onclick = () => pushToGist(false);
    document.getElementById("syncPullBtn").onclick = () => pullFromGist(false);
    document.getElementById("syncNowBtn").onclick = () => pullFromGist(false);

    function downloadFile(filename, content, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }

    document.getElementById("exportJsonBtn").onclick = () => {
      downloadFile(`zitate-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state, null, 2), "application/json");
    };

    document.getElementById("exportTxtBtn").onclick = () => {
      const lines = getVisibleQuotes().map((q) => `„${q.text}“ – ${q.author || t().unknown}`);
      downloadFile(`zitate-${new Date().toISOString().slice(0, 10)}.txt`, lines.join("\n\n"), "text/plain;charset=utf-8");
    };

    document.getElementById("importJsonBtn").onclick = () => document.getElementById("importFileInput").click();
    document.getElementById("importFileInput").onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const imported = JSON.parse(await file.text());
        const impCats = Array.isArray(imported.categories) ? imported.categories : [];
        const impQuotes = Array.isArray(imported.quotes) ? imported.quotes : [];

        const catIdMap = new Map();
        impCats.forEach((c) => {
          if (!c || !c.name) return;
          let existing = state.categories.find((ec) => ec.name.toLowerCase() === c.name.trim().toLowerCase());
          if (!existing) {
            existing = { id: uuid(), name: c.name.trim() };
            state.categories.push(existing);
          }
          catIdMap.set(c.id, existing.id);
        });

        let added = 0;
        let skipped = 0;
        impQuotes.forEach((q) => {
          if (!q || !q.text) return;
          if (findDuplicate(q.text)) {
            skipped++;
            return;
          }
          const mappedCats = (q.categoryIds || []).map((id) => catIdMap.get(id)).filter(Boolean);
          state.quotes.push({
            id: uuid(),
            text: q.text.trim(),
            author: (q.author || t().unknown).trim(),
            isFavorite: Boolean(q.isFavorite),
            isDeleted: Boolean(q.isDeleted),
            createdAt: q.createdAt || Date.now(),
            categoryIds: mappedCats
          });
          added++;
        });

        saveState();
        alert(`Import abgeschlossen:\n• ${added} Zitate hinzugefügt\n• ${skipped} Duplikate übersprungen`);
      } catch (err) {
        alert("Fehler beim Import: " + err.message);
      }
      e.target.value = "";
    };

    // Init
    updateSyncUiVisibility();
    render();
    if (syncConfig.token && syncConfig.gistId) {
      pullFromGist(true);
    }