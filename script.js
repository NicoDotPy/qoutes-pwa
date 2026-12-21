    // Der Schlüssel enthält einen Tippfehler ("qoute"), bleibt aber absichtlich so,
    // damit bereits gespeicherte Zitate nicht verloren gehen.
    const STORAGE_KEY = "nigru_qoute_data_v1";
    const SYNC_KEY = "nigru_qoute_sync_v1";
    const PREFS_KEY = "nigru_qoute_prefs_v1";
    const GIST_FILE = "quotes_sync.json";
    const SYNC_DEBOUNCE_MS = 1500;   // Wartezeit nach einer Änderung bis zum Sync
    const SYNC_POLL_MS = 60000;      // Hintergrund-Abgleich, solange die App sichtbar ist
    const SYNC_FOCUS_MIN_MS = 15000; // Mindestabstand bei Fokus-/Sichtbarkeits-Triggern

    const I18N = {
      de: {
        appTitle: "Zitate",
        quotesCount: (n) => `${n} Zitate`,
        filteredCount: (v, t) => `${v} von ${t}`,
        selectedCount: (n) => `${n} ausgewählt`,
        allQuotes: "Alle Zitate",
        noCategory: "Keine",
        trash: "Papierkorb",
        trashHint: "Gelöschte Zitate",
        categories: "Kategorien",
        newCategoryBtn: "+ Neu",
        settings: "Einstellungen",
        favOnly: "Nur Favoriten",
        alphaAsc: "Alphabetisch (A–Z)",
        newest: "Neueste zuerst",
        oldest: "Älteste zuerst",
        authorAsc: "Autor (A–Z)",
        authorDesc: "Autor (Z–A)",
        selectMode: "Auswählen",
        searchPlaceholder: "Zitate oder Autoren durchsuchen…",
        searchLabel: "Suche",
        clearSearch: "Suche leeren",
        menu: "Menü",
        sortFilterLabel: "Sortieren und Filtern",
        exitSelection: "Auswahl beenden",
        selectAllToggle: "Alle auswählen / abwählen",
        batchFav: "Favorisieren / Entfavorisieren",
        batchCat: "Kategorie zuweisen",
        batchTrash: "In den Papierkorb",
        close: "Schließen",
        emptyList: "Keine Zitate vorhanden.",
        emptyTrash: "Der Papierkorb ist leer.",
        emptyTrashBtn: "Papierkorb leeren",
        newQuote: "Neues Zitat",
        editQuote: "Zitat bearbeiten",
        quoteTextLabel: "Zitattext *",
        quoteTextPlaceholder: "Zitat eingeben…",
        authorLabel: "Autor *",
        authorPlaceholder: "Autor eingeben…",
        unknown: "Unbekannt",
        categoriesMulti: "Kategorien (Mehrfachauswahl)",
        newCategoryPlaceholder: "Neue Kategorie anlegen…",
        cancel: "Abbrechen",
        save: "Speichern",
        done: "Fertig",
        copied: "In Zwischenablage kopiert",
        movedTrash: (n) => n === 1 ? "Zitat in den Papierkorb verschoben" : `${n} Zitate in den Papierkorb verschoben`,
        undo: "Rückgängig",
        restored: "Zitat wiederhergestellt",
        dupTitle: (p) => `Mögliches Duplikat (${p} % Ähnlichkeit)`,
        dupDesc: "Ein sehr ähnliches Zitat existiert bereits. Möchtest du es trotzdem speichern?",
        dupExisting: "Bereits gespeichert:",
        dupNew: "Neueingabe:",
        saveAnyway: "Trotzdem speichern",
        batchCatTitle: "Kategorie zuweisen",
        batchCatHint: "Wähle eine Kategorie für alle markierten Zitate:",
        noCategoriesYet: "Noch keine Kategorien angelegt.",
        catAssigned: (n) => `Kategorie „${n}“ zugewiesen`,
        promptRename: "Kategorie umbenennen:",
        promptNewCat: "Neue Kategorie:",
        confirmDeleteCat: (n) => `Kategorie „${n}“ löschen? Zitate bleiben erhalten und wechseln ggf. zu „Keine“.`,
        confirmPurge: "Zitat endgültig löschen?",
        confirmEmptyTrash: "Alle Zitate im Papierkorb endgültig löschen?",
        enterText: "Bitte einen Zitattext eingeben.",
        renameTitle: "Umbenennen",
        deleteTitle: "Löschen",
        copyTitle: "Kopieren",
        shareTitleBtn: "Als Bild teilen",
        favTitle: "Favorit",
        editTitle: "Bearbeiten",
        trashTitle: "Papierkorb",
        restoreTitle: "Wiederherstellen",
        purgeTitle: "Endgültig löschen",
        imported: (a, s) => `Import abgeschlossen:\n• ${a} Zitate hinzugefügt\n• ${s} Duplikate übersprungen`,
        importError: (m) => `Fehler beim Import: ${m}`,
        storageError: "Speichern im Browser fehlgeschlagen (Speicher voll?)",
        // Einstellungen / Sync
        syncNowTitle: "Jetzt synchronisieren",
        syncTitle: "Cloud-Sync (GitHub Gist – Handy & Laptop)",
        syncHint: "Optional: Hinterlege einen GitHub Personal Access Token (mit „gist“-Berechtigung) und dieselbe Gist-ID auf Handy und Laptop. Ohne Token bleibt alles 100 % lokal.",
        tokenPlaceholder: "GitHub Token (ghp_... oder github_pat_...)",
        gistIdPlaceholder: "Gist-ID (wird beim ersten Sync erzeugt)",
        autoSync: "Auto-Sync",
        autoSyncHint: "Gleicht automatisch ab: beim Start, nach Änderungen, beim Zurückkehren in die App und regelmäßig im Hintergrund. Änderungen von Handy und Laptop werden zusammengeführt, nichts wird einfach überschrieben.",
        syncNow: "Jetzt synchronisieren",
        syncSettingsSaved: "Sync-Einstellungen gespeichert",
        syncDone: "Mit GitHub Gist synchronisiert",
        syncFailed: (m) => `Sync fehlgeschlagen: ${m}`,
        syncRunning: "Synchronisierung läuft …",
        statusLocal: "Status: Lokal",
        statusReady: "Status: Bereit",
        statusSyncing: "Status: Synchronisiere …",
        statusSynced: (time) => `Status: Synchronisiert (${time})`,
        statusError: (m) => `Status: Sync-Fehler (${m})`,
        statusOffline: "Status: Offline – Sync folgt, sobald du wieder online bist",
        errToken: "Token ungültig oder abgelaufen",
        errForbidden: "Zugriff verweigert oder Limit erreicht",
        errNotFound: "Gist nicht gefunden – Gist-ID und Token prüfen",
        errHttp: (s) => `HTTP ${s}`,
        errBadData: "Gist-Datei ist kein gültiges JSON",
        backupTitle: "Datensicherung",
        exportJson: "JSON-Export",
        exportTxt: "TXT-Export",
        importJson: "JSON-Import",
        helpTitle: "Bedienung & Tipps",
        helpText: "• Favoriten (Stern) stehen in jeder Sortierung ganz oben.<br/>• Karte lange gedrückt halten aktiviert die Mehrfachauswahl.<br/>• Ab ≥ 85 % Ähnlichkeit warnt der Duplikatschutz vor Doppelungen.<br/>• Gelöschte Zitate landen zuerst im Papierkorb.<br/>• Mit dem Teilen-Symbol auf einer Karte erzeugst du ein Bild des Zitats.",
        // Teilen als Bild
        shareTitle: "Als Bild teilen",
        shareStyle: "Stil",
        shareFormat: "Format",
        themeDark: "Dunkel",
        themeGold: "Gold",
        themeMelancholy: "Melancholie",
        themeLife: "Lebensfreude",
        themeMotivation: "Motivation",
        themeLove: "Liebe",
        themeNature: "Natur",
        themeWisdom: "Weisheit",
        formatSquare: "Quadrat (1:1)",
        formatPortrait: "Hochformat (9:16)",
        formatWide: "Querformat (16:9)",
        formatCard: "Karte (1:1,6)",
        customShareTitle: "Eigenes Seitenverhältnis",
        customPresetNamePlaceholder: "Name des Formates",
        customWidth: "Breite",
        customHeight: "Höhe",
        customRatioWidth: "Verhältnis Breite",
        customRatioHeight: "Verhältnis Höhe",
        customModeSize: "Größe",
        customModeRatio: "Seitenverhältnis",
        customSavePreset: "Speichern",
        customPresetSaved: "Eigenes Format-Preset gespeichert",
        customPresetNameRequired: "Bitte einen Namen für das Format eingeben.",
        shareSend: "Teilen",
        shareSaveImage: "Bild speichern",
        imageSaved: "Bild gespeichert",
        shareFailed: "Bild konnte nicht erstellt werden"
      },
      en: {
        appTitle: "Quotes",
        quotesCount: (n) => `${n} quotes`,
        filteredCount: (v, t) => `${v} of ${t}`,
        selectedCount: (n) => `${n} selected`,
        allQuotes: "All quotes",
        noCategory: "None",
        trash: "Bin",
        trashHint: "Deleted quotes",
        categories: "Categories",
        newCategoryBtn: "+ New",
        settings: "Settings",
        favOnly: "Favourites only",
        alphaAsc: "Alphabetical (A–Z)",
        newest: "Newest first",
        oldest: "Oldest first",
        authorAsc: "Author (A–Z)",
        authorDesc: "Author (Z–A)",
        selectMode: "Select",
        searchPlaceholder: "Search quotes or authors…",
        searchLabel: "Search",
        clearSearch: "Clear search",
        menu: "Menu",
        sortFilterLabel: "Sort and filter",
        exitSelection: "Exit selection",
        selectAllToggle: "Select / deselect all",
        batchFav: "Favourite / unfavourite",
        batchCat: "Assign category",
        batchTrash: "Move to bin",
        close: "Close",
        emptyList: "No quotes yet.",
        emptyTrash: "The bin is empty.",
        emptyTrashBtn: "Empty bin",
        newQuote: "New quote",
        editQuote: "Edit quote",
        quoteTextLabel: "Quote text *",
        quoteTextPlaceholder: "Enter quote…",
        authorLabel: "Author *",
        authorPlaceholder: "Enter author…",
        unknown: "Unknown",
        categoriesMulti: "Categories (multiple choice)",
        newCategoryPlaceholder: "Create new category…",
        cancel: "Cancel",
        save: "Save",
        done: "Done",
        copied: "Copied to clipboard",
        movedTrash: (n) => n === 1 ? "Quote moved to bin" : `${n} quotes moved to bin`,
        undo: "Undo",
        restored: "Quote restored",
        dupTitle: (p) => `Possible duplicate (${p}% similarity)`,
        dupDesc: "A very similar quote already exists. Save anyway?",
        dupExisting: "Already saved:",
        dupNew: "New entry:",
        saveAnyway: "Save anyway",
        batchCatTitle: "Assign category",
        batchCatHint: "Choose a category for all selected quotes:",
        noCategoriesYet: "No categories yet.",
        catAssigned: (n) => `Category “${n}” assigned`,
        promptRename: "Rename category:",
        promptNewCat: "New category:",
        confirmDeleteCat: (n) => `Delete category “${n}”? Quotes are kept and may move to “None”.`,
        confirmPurge: "Delete quote permanently?",
        confirmEmptyTrash: "Permanently delete all quotes in the bin?",
        enterText: "Please enter the quote text.",
        renameTitle: "Rename",
        deleteTitle: "Delete",
        copyTitle: "Copy",
        shareTitleBtn: "Share as image",
        favTitle: "Favourite",
        editTitle: "Edit",
        trashTitle: "Move to bin",
        restoreTitle: "Restore",
        purgeTitle: "Delete permanently",
        imported: (a, s) => `Import complete:\n• ${a} quotes added\n• ${s} duplicates skipped`,
        importError: (m) => `Import error: ${m}`,
        storageError: "Saving in the browser failed (storage full?)",
        syncNowTitle: "Sync now",
        syncTitle: "Cloud sync (GitHub Gist – phone & laptop)",
        syncHint: "Optional: enter a GitHub personal access token (with “gist” permission) and the same Gist ID on your phone and laptop. Without a token everything stays 100% local.",
        tokenPlaceholder: "GitHub token (ghp_... or github_pat_...)",
        gistIdPlaceholder: "Gist ID (created on first sync)",
        autoSync: "Auto-sync",
        autoSyncHint: "Syncs automatically: on start, after changes, when you return to the app and regularly in the background. Changes from phone and laptop are merged; nothing is simply overwritten.",
        syncNow: "Sync now",
        syncSettingsSaved: "Sync settings saved",
        syncDone: "Synced with GitHub Gist",
        syncFailed: (m) => `Sync failed: ${m}`,
        syncRunning: "Sync in progress …",
        statusLocal: "Status: Local",
        statusReady: "Status: Ready",
        statusSyncing: "Status: Syncing …",
        statusSynced: (time) => `Status: Synced (${time})`,
        statusError: (m) => `Status: Sync error (${m})`,
        statusOffline: "Status: Offline – sync will follow when you are back online",
        errToken: "Token invalid or expired",
        errForbidden: "Access denied or limit reached",
        errNotFound: "Gist not found – check Gist ID and token",
        errHttp: (s) => `HTTP ${s}`,
        errBadData: "Gist file is not valid JSON",
        backupTitle: "Backup",
        exportJson: "JSON export",
        exportTxt: "TXT export",
        importJson: "JSON import",
        helpTitle: "Usage & tips",
        helpText: "• Favourites (star) always appear at the top, whatever the sort order.<br/>• Long-press a card to start multi-select.<br/>• From ≥ 85% similarity, duplicate protection warns you about repeats.<br/>• Deleted quotes go to the bin first.<br/>• Use the share icon on a card to create an image of the quote.",
        shareTitle: "Share as image",
        shareStyle: "Style",
        shareFormat: "Format",
        themeDark: "Dark",
        themeGold: "Gold",
        themeMelancholy: "Melancholy",
        themeLife: "Joy of life",
        themeMotivation: "Motivation",
        themeLove: "Love",
        themeNature: "Nature",
        themeWisdom: "Wisdom",
        formatSquare: "Square (1:1)",
        formatPortrait: "Portrait (9:16)",
        formatWide: "Landscape (16:9)",
        formatCard: "Card (1:1.6)",
        customShareTitle: "Custom aspect ratio",
        customPresetNamePlaceholder: "Format name",
        customWidth: "Width",
        customHeight: "Height",
        customRatioWidth: "Ratio width",
        customRatioHeight: "Ratio height",
        customModeSize: "Dimensions",
        customModeRatio: "Aspect ratio",
        customSavePreset: "Save",
        customPresetSaved: "Custom preset saved",
        customPresetNameRequired: "Please enter a preset name.",
        shareSend: "Share",
        shareSaveImage: "Save image",
        imageSaved: "Image saved",
        shareFailed: "Could not create the image"
      }
    };

    /* ==== PURE:START ==== (reine Logik ohne DOM-Zugriff, wird separat getestet) */

    function emptyState() {
      return { lang: "de", updatedAt: 0, categories: [], quotes: [], shareFormatPresets: [], tombstones: { quotes: {}, categories: {} } };
    }

    function cleanMap(m) {
      const out = {};
      if (m && typeof m === "object") {
        for (const [k, v] of Object.entries(m)) out[k] = Number(v) || 0;
      }
      return out;
    }

    // Bringt lokale wie entfernte Daten (auch im alten Format) in dieselbe Struktur.
    function normalizeState(raw) {
      const s = raw && typeof raw === "object" ? raw : {};
      const base = Number(s.updatedAt) || 0;
      const categories = (Array.isArray(s.categories) ? s.categories : [])
        .filter((c) => c && c.id && typeof c.name === "string" && c.name.trim())
        .map((c) => ({ id: String(c.id), name: c.name.trim(), updatedAt: Number(c.updatedAt) || base }));
      const quotes = (Array.isArray(s.quotes) ? s.quotes : [])
        .filter((q) => q && q.id && typeof q.text === "string" && q.text.trim())
        .map((q) => {
          const createdAt = Number(q.createdAt) || 0;
          const updatedAt = Number(q.updatedAt) || createdAt || base;
          return {
            id: String(q.id),
            text: q.text,
            author: q.author || "",
            isFavorite: Boolean(q.isFavorite),
            isDeleted: Boolean(q.isDeleted),
            createdAt,
            updatedAt,
            deletedAt: q.isDeleted ? (Number(q.deletedAt) || updatedAt) : 0,
            categoryIds: Array.isArray(q.categoryIds) ? q.categoryIds.map(String) : []
          };
        });
      const tomb = s.tombstones && typeof s.tombstones === "object" ? s.tombstones : {};
      const shareFormatPresets = (Array.isArray(s.shareFormatPresets) ? s.shareFormatPresets : [])
        .filter((preset) => preset && preset.id && preset.name)
        .map((preset) => ({
          id: String(preset.id),
          name: String(preset.name).trim().slice(0, 40),
          w: Math.max(1, Math.min(4096, Number(preset.w) || 1080)),
          h: Math.max(1, Math.min(4096, Number(preset.h) || 1080))
        }))
        .filter((preset) => preset.name);
      return {
        lang: s.lang === "en" ? "en" : "de",
        updatedAt: base,
        categories,
        quotes,
        shareFormatPresets,
        tombstones: { quotes: cleanMap(tomb.quotes), categories: cleanMap(tomb.categories) }
      };
    }

    // Bei gleichem Zeitstempel entscheidet der Inhalt, damit alle Geräte zum gleichen Ergebnis kommen.
    function pickNewer(a, b, keyFn) {
      if (a.updatedAt !== b.updatedAt) return a.updatedAt > b.updatedAt ? a : b;
      return keyFn(a) >= keyFn(b) ? a : b;
    }

    function quoteKey(q) {
      return JSON.stringify([q.text, q.author, q.isFavorite, q.isDeleted, q.categoryIds]);
    }

    function catKey(c) {
      return c.name;
    }

    // Führt zwei Datenstände zusammen (pro Zitat/Kategorie gewinnt die neuere Änderung).
    function mergeStates(local, remote) {
      const tomb = { quotes: {}, categories: {} };
      for (const kind of ["quotes", "categories"]) {
        [local.tombstones[kind], remote.tombstones[kind]].forEach((m) => {
          for (const [k, v] of Object.entries(m)) tomb[kind][k] = Math.max(tomb[kind][k] || 0, v);
        });
      }

      // Kategorien: pro ID die neuere Version, danach gleiche Namen auf eine feste ID vereinheitlichen
      const byId = new Map();
      [...local.categories, ...remote.categories].forEach((c) => {
        if (tomb.categories[c.id]) return;
        const cur = byId.get(c.id);
        byId.set(c.id, cur ? pickNewer(cur, c, catKey) : c);
      });
      const canon = new Map();
      byId.forEach((c) => {
        const key = c.name.toLowerCase();
        const cur = canon.get(key);
        if (cur === undefined || c.id < cur) canon.set(key, c.id);
      });
      const idMap = new Map();
      const cats = new Map();
      byId.forEach((c) => {
        const cid = canon.get(c.name.toLowerCase());
        idMap.set(c.id, cid);
        const cand = { id: cid, name: c.name, updatedAt: c.updatedAt };
        const cur = cats.get(cid);
        cats.set(cid, cur ? pickNewer(cur, cand, catKey) : cand);
      });

      const remap = (ids) => {
        const out = [];
        (ids || []).forEach((i) => {
          const m = idMap.get(i);
          if (m && !out.includes(m)) out.push(m);
        });
        return out.sort();
      };

      const qmap = new Map();
      [...local.quotes, ...remote.quotes].forEach((q) => {
        if (tomb.quotes[q.id]) return;
        const copy = { ...q, categoryIds: remap(q.categoryIds) };
        const cur = qmap.get(q.id);
        qmap.set(q.id, cur ? pickNewer(cur, copy, quoteKey) : copy);
      });
      const presetMap = new Map();
      [...(local.shareFormatPresets || []), ...(remote.shareFormatPresets || [])].forEach((preset) => {
        const cur = presetMap.get(preset.id);
        if (!cur || JSON.stringify(preset) > JSON.stringify(cur)) presetMap.set(preset.id, preset);
      });

      return {
        lang: local.lang,
        updatedAt: Math.max(local.updatedAt, remote.updatedAt),
        categories: [...cats.values()],
        quotes: [...qmap.values()],
        shareFormatPresets: [...presetMap.values()].sort((a, b) => a.id.localeCompare(b.id)),
        tombstones: tomb
      };
    }

    function sameMap(a, b) {
      const ka = Object.keys(a);
      if (ka.length !== Object.keys(b).length) return false;
      return ka.every((k) => k in b && a[k] === b[k]);
    }

    function indexQuotes(list) {
      const m = {};
      list.forEach((q) => {
        m[q.id] = `${q.updatedAt}|${q.isDeleted ? 1 : 0}|${[...q.categoryIds].sort().join(",")}`;
      });
      return m;
    }

    function indexCats(list) {
      const m = {};
      list.forEach((c) => { m[c.id] = `${c.updatedAt}|${c.name}`; });
      return m;
    }

    // true, wenn sich die beiden Stände (ohne Sprache) inhaltlich unterscheiden
    function needsPush(a, b) {
      return !(
        sameMap(indexQuotes(a.quotes), indexQuotes(b.quotes)) &&
        sameMap(indexCats(a.categories), indexCats(b.categories)) &&
        sameMap(a.tombstones.quotes, b.tombstones.quotes) &&
        sameMap(a.tombstones.categories, b.tombstones.categories) &&
        JSON.stringify(a.shareFormatPresets || []) === JSON.stringify(b.shareFormatPresets || [])
      );
    }

    /* Duplicate Detection (>= 85%) */
    function normalizeText(str) {
      return str
        .toLowerCase()
        .replace(/[„“”"'‚‘’«».,!?;:()\-–—]/g, " ")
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

    const normCache = new Map();
    function norm(str) {
      let v = normCache.get(str);
      if (v === undefined) {
        v = normalizeText(str);
        if (normCache.size > 5000) normCache.clear();
        normCache.set(str, v);
      }
      return v;
    }

    // Liefert 0, wenn die Texte schon von der Länge her deutlich unter der 85-%-Schwelle liegen
    // (Zeichenähnlichkeit kann höchstens minLen/maxLen betragen, nötig sind ca. 0,77).
    function combinedSimilarity(textA, textB) {
      const a = norm(textA);
      const b = norm(textB);
      if (!a || !b) return 0;
      if (a === b) return 1;
      const maxLen = Math.max(a.length, b.length);
      const minLen = Math.min(a.length, b.length);
      if (minLen / maxLen < 0.76) return 0;
      const charSim = (maxLen - levenshtein(a, b)) / maxLen;

      const setA = new Set(a.split(" ").filter(Boolean));
      const setB = new Set(b.split(" ").filter(Boolean));
      let inter = 0;
      setA.forEach((w) => { if (setB.has(w)) inter++; });
      const union = new Set([...setA, ...setB]).size;
      const wordSim = union ? inter / union : 0;

      return charSim * 0.65 + wordSim * 0.35;
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function escapeRegExp(s) {
      return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    // Markiert Treffer im Originaltext und maskiert erst danach (kein Zerschießen von &amp; usw.)
    function highlightHtml(text, query) {
      const q = String(query || "").trim();
      if (!q) return escapeHtml(text);
      const re = new RegExp(escapeRegExp(q), "gi");
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(text)) !== null) {
        if (m[0] === "") { re.lastIndex++; continue; }
        out += escapeHtml(text.slice(last, m.index)) + "<mark>" + escapeHtml(m[0]) + "</mark>";
        last = m.index + m[0].length;
      }
      return out + escapeHtml(text.slice(last));
    }

    // Zeilenumbruch für das Bild; measure(str) liefert die Textbreite
    function wrapLines(measure, text, maxW) {
      const out = [];
      String(text).replace(/\r/g, "").split("\n").forEach((par) => {
        if (!par.trim()) { out.push(""); return; }
        let line = "";
        par.split(/\s+/).filter(Boolean).forEach((word) => {
          const test = line ? line + " " + word : word;
          if (measure(test) <= maxW) { line = test; return; }
          if (line) { out.push(line); line = ""; }
          if (measure(word) <= maxW) { line = word; return; }
          let chunk = "";
          for (const ch of word) {
            if (chunk && measure(chunk + ch) > maxW) { out.push(chunk); chunk = ch; }
            else chunk += ch;
          }
          line = chunk;
        });
        if (line) out.push(line);
      });
      return out;
    }

    /* ==== PURE:END ==== */

    let state = loadState();
    let syncConfig = loadSyncConfig();
    let prefs = loadPrefs();
    if (Array.isArray(prefs.shareFormatPresets) && prefs.shareFormatPresets.length) {
      state = normalizeState({
        ...state,
        shareFormatPresets: [...state.shareFormatPresets, ...prefs.shareFormatPresets]
      });
      state.shareFormatPresets = [...new Map(state.shareFormatPresets.map((preset) => [preset.id, preset])).values()]
        .sort((a, b) => a.id.localeCompare(b.id));
      delete prefs.shareFormatPresets;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (_) {}
    }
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
      pendingQuote: null,
      ignoreClickUntil: 0,
      shareQuoteId: null,
      shareTheme: prefs.shareTheme,
      shareFormat: prefs.shareFormat,
      customFormat: { name: "", w: 1080, h: 1080 },
      customFormatMode: "size",
      shareBlob: null,
      shareRenderId: 0
    };
    let syncUi = { kind: "idle", detail: "" }; // "idle" | "syncing" | "error" | "offline"

    function uuid() {
      return crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(16).slice(2);
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return normalizeState(JSON.parse(raw));
      } catch (_) {}
      const fresh = emptyState();
      fresh.updatedAt = Date.now();
      return fresh;
    }

    function loadSyncConfig() {
      const base = { token: "", gistId: "", auto: true, lastSync: 0 };
      try {
        const raw = localStorage.getItem(SYNC_KEY);
        if (raw) return { ...base, ...JSON.parse(raw) };
      } catch (_) {}
      return base;
    }

    function loadPrefs() {
      const base = { shareTheme: "dark", shareFormat: "square", shareFormatPresets: [] };
      try {
        const raw = localStorage.getItem(PREFS_KEY);
        if (raw) return { ...base, ...JSON.parse(raw) };
      } catch (_) {}
      return base;
    }

    function savePrefs() {
      prefs.shareTheme = ui.shareTheme;
      prefs.shareFormat = ui.shareFormat;
      delete prefs.shareFormatPresets;
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (_) {}
    }

    function saveSyncConfig() {
      try { localStorage.setItem(SYNC_KEY, JSON.stringify(syncConfig)); } catch (_) {}
      updateSyncUi();
    }

    function persistLocal() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (_) {
        showSnackbar(t().storageError);
      }
    }

    function saveState(triggerSync = true) {
      state.updatedAt = Date.now();
      persistLocal();
      render();
      if (triggerSync) scheduleSync();
    }

    function touch(q) {
      q.updatedAt = Date.now();
    }

    function t() {
      return I18N[state.lang] || I18N.de;
    }

    function createCategory(name) {
      const clean = name.trim();
      let cat = state.categories.find((c) => c.name.toLowerCase() === clean.toLowerCase());
      if (!cat) {
        cat = { id: uuid(), name: clean, updatedAt: Date.now() };
        state.categories.push(cat);
      }
      return cat;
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
          .sort((a, b) => (b.deletedAt || b.createdAt || 0) - (a.deletedAt || a.createdAt || 0));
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

    /* Sprache: statische Texte aus index.html übersetzen */
    function applyLanguage() {
      const tr = t();
      document.documentElement.lang = state.lang;
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const v = tr[el.dataset.i18n];
        if (typeof v === "string") el.textContent = v;
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const v = tr[el.dataset.i18nHtml];
        if (typeof v === "string") el.innerHTML = v;
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const v = tr[el.dataset.i18nPlaceholder];
        if (typeof v === "string") el.placeholder = v;
      });
      document.querySelectorAll("[data-i18n-title]").forEach((el) => {
        const v = tr[el.dataset.i18nTitle];
        if (typeof v === "string") el.title = v;
      });
      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const v = tr[el.dataset.i18nAria];
        if (typeof v === "string") el.setAttribute("aria-label", v);
      });
      renderSyncStatus();
      renderShareChips();
    }

    /* Render */
    function render() {
      const tr = t();

      const sortLabels = {
        alpha_asc: tr.alphaAsc,
        newest: tr.newest,
        oldest: tr.oldest,
        author_asc: tr.authorAsc,
        author_desc: tr.authorDesc
      };
      document.querySelectorAll(".sort-opt").forEach((el) => {
        const key = el.dataset.sort;
        el.innerHTML = (ui.sortOrder === key ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> ` : "") + escapeHtml(sortLabels[key]);
      });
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
          <button class="mini-btn" title="${escapeHtml(tr.renameTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
          <button class="mini-btn" title="${escapeHtml(tr.deleteTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></svg></button>
        `;
        const [selectBtn, editBtn, delBtn] = row.querySelectorAll("button");
        selectBtn.onclick = () => {
          ui.filter = cat.id;
          closeDrawer();
          render();
        };
        editBtn.onclick = () => {
          const next = prompt(tr.promptRename, cat.name);
          if (next && next.trim()) {
            cat.name = next.trim();
            cat.updatedAt = Date.now();
            saveState();
          }
        };
        delBtn.onclick = () => {
          if (confirm(tr.confirmDeleteCat(cat.name))) {
            const now = Date.now();
            state.categories = state.categories.filter((c) => c.id !== cat.id);
            state.tombstones.categories[cat.id] = now;
            state.quotes.forEach((q) => {
              if ((q.categoryIds || []).includes(cat.id)) {
                q.categoryIds = q.categoryIds.filter((id) => id !== cat.id);
                q.updatedAt = now;
              }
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

        const starSvg = `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`;
        const actionsHtml = ui.filter === "trash"
          ? `
            <button class="icon-btn" data-act="restore" title="${escapeHtml(tr.restoreTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button>
            <button class="icon-btn" data-act="purge" title="${escapeHtml(tr.purgeTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
          `
          : `
            <button class="icon-btn" data-act="copy" title="${escapeHtml(tr.copyTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg></button>
            <button class="icon-btn" data-act="share" title="${escapeHtml(tr.shareTitleBtn)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg></button>
            <button class="icon-btn ${quote.isFavorite ? "active" : ""}" data-act="fav" title="${escapeHtml(tr.favTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"${quote.isFavorite ? ' style="fill:currentColor"' : ""}>${starSvg}</svg></button>
            <button class="icon-btn" data-act="edit" title="${escapeHtml(tr.editTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>
            <button class="icon-btn" data-act="trash" title="${escapeHtml(tr.trashTitle)}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></svg></button>
          `;

        card.innerHTML = `
          <p class="quote-text">„${highlightHtml(quote.text, ui.searchQuery)}“</p>
          <div class="quote-meta">
            <span class="quote-author">– ${highlightHtml(quote.author || tr.unknown, ui.searchQuery)}</span>
            <div class="card-actions">${actionsHtml}</div>
          </div>
          ${tagsHtml ? `<div class="quote-tags">${tagsHtml}</div>` : ""}
        `;

        // Long press for multi-select (bricht bei Scrollen/Wegziehen ab)
        let pressTimer = null;
        let startX = 0;
        let startY = 0;
        const cancelPress = () => {
          clearTimeout(pressTimer);
          pressTimer = null;
        };
        card.addEventListener("pointerdown", (e) => {
          if (ui.filter === "trash" || ui.selectionMode || e.target.closest("button")) return;
          startX = e.clientX;
          startY = e.clientY;
          pressTimer = setTimeout(() => {
            pressTimer = null;
            ui.ignoreClickUntil = Date.now() + 600;
            ui.selectionMode = true;
            ui.selectedIds.add(quote.id);
            if (navigator.vibrate) navigator.vibrate(15);
            render();
          }, 450);
        });
        card.addEventListener("pointermove", (e) => {
          if (pressTimer && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) cancelPress();
        });
        ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => card.addEventListener(ev, cancelPress));

        card.addEventListener("click", (e) => {
          if (e.target.closest("button")) return;
          if (Date.now() < ui.ignoreClickUntil) return;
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
              Promise.resolve(navigator.clipboard && navigator.clipboard.writeText(formatted)).catch(() => {});
              showSnackbar(tr.copied);
            } else if (act === "share") {
              openShareModal(quote);
            } else if (act === "fav") {
              quote.isFavorite = !quote.isFavorite;
              touch(quote);
              saveState();
            } else if (act === "edit") {
              openQuoteModal(quote);
            } else if (act === "trash") {
              moveToTrashWithUndo([quote.id]);
            } else if (act === "restore") {
              setDeleted([quote.id], false);
              showSnackbar(tr.restored, tr.undo, () => setDeleted([quote.id], true));
            } else if (act === "purge") {
              if (confirm(tr.confirmPurge)) {
                state.quotes = state.quotes.filter((q) => q.id !== quote.id);
                state.tombstones.quotes[quote.id] = Date.now();
                saveState();
              }
            }
          };
        });

        listEl.appendChild(card);
      });
    }

    // Verschiebt Zitate in den Papierkorb bzw. holt sie zurück
    function setDeleted(ids, deleted) {
      const idSet = new Set(ids);
      const now = Date.now();
      state.quotes.forEach((q) => {
        if (idSet.has(q.id)) {
          q.isDeleted = deleted;
          q.deletedAt = deleted ? now : 0;
          q.updatedAt = now;
        }
      });
      saveState();
    }

    function moveToTrashWithUndo(ids) {
      if (!ids.length) return;
      ui.selectionMode = false;
      ui.selectedIds.clear();
      setDeleted(ids, true);
      showSnackbar(t().movedTrash(ids.length), t().undo, () => setDeleted(ids, false));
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
      const now = Date.now();
      if (editId) {
        const target = state.quotes.find((q) => q.id === editId);
        if (target) {
          target.text = text;
          target.author = author;
          target.categoryIds = [...catIds];
          target.updatedAt = now;
        }
      } else {
        state.quotes.push({
          id: uuid(),
          text,
          author,
          isFavorite: false,
          isDeleted: false,
          createdAt: now,
          updatedAt: now,
          deletedAt: 0,
          categoryIds: [...catIds]
        });
      }
      document.getElementById("quoteModalBackdrop").classList.remove("open");
      document.getElementById("duplicateModalBackdrop").classList.remove("open");
      ui.pendingQuote = null;
      saveState();
    }

    /* ===== Teilen als Bild ===== */
    const SHARE_FONT = 'Georgia, "Times New Roman", "Noto Serif", serif';
    const SHARE_THEMES = {
      dark:  { bg1: "#1a1a1a", bg2: "#000000", text: "#f3f3f3", muted: "#9e9e9e", accent: "#ffc107", labelKey: "themeDark" },
      gold:  { bg1: "#120d04", bg2: "#4b2d08", text: "#fff1a8", muted: "#e4c86a", accent: "#ffc400", labelKey: "themeGold" },
      melancholy: { bg1: "#18202f", bg2: "#070914", text: "#edf1f7", muted: "#abb6c9", accent: "#91a6c8", labelKey: "themeMelancholy" },
      life: { bg1: "#ffda7a", bg2: "#f47b42", text: "#35200f", muted: "#68411f", accent: "#fff0b0", labelKey: "themeLife" },
      motivation: { bg1: "#101d2c", bg2: "#0b5b52", text: "#ffffff", muted: "#bce8df", accent: "#54e2a9", labelKey: "themeMotivation" },
      love: { bg1: "#5c102f", bg2: "#d14d78", text: "#fff7f9", muted: "#ffe0ea", accent: "#ffb3c7", labelKey: "themeLove" },
      nature: { bg1: "#10251b", bg2: "#557a3d", text: "#fbfff4", muted: "#d7e7c4", accent: "#d1f56b", labelKey: "themeNature" },
      wisdom: { bg1: "#10172f", bg2: "#365b82", text: "#f5f9ff", muted: "#cad9e9", accent: "#79c8ff", labelKey: "themeWisdom" }
    };
    const SHARE_FORMATS = {
      square:   { w: 1080, h: 1080, labelKey: "formatSquare" },
      portrait: { w: 1080, h: 1920, labelKey: "formatPortrait" },
      wide:     { w: 1920, h: 1080, labelKey: "formatWide" },
      card:     { w: 1080, h: 675, labelKey: "formatCard" }
    };

    function resolveShareTheme(themeKey) {
      if (SHARE_THEMES[themeKey]) return SHARE_THEMES[themeKey];
      return SHARE_THEMES.dark;
    }

    function resolveShareFormat(formatKey) {
      if (SHARE_FORMATS[formatKey]) return SHARE_FORMATS[formatKey];
      if (formatKey === "custom") return { w: ui.customFormat.w, h: ui.customFormat.h };
      if (formatKey && formatKey.startsWith("format:")) {
        const preset = (state.shareFormatPresets || []).find((item) => item.id === formatKey.slice(7));
        if (preset) return preset;
      }
      return SHARE_FORMATS.square;
    }

    function renderShareImage(canvas, quote, themeKey, formatKey, unknownLabel) {
      const th = resolveShareTheme(themeKey);
      const fmt = resolveShareFormat(formatKey);
      const W = fmt.w;
      const H = fmt.h;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      // Hintergrund
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, th.bg1);
      grad.addColorStop(1, th.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = th.accent;
      ctx.shadowColor = th.accent;
      ctx.shadowBlur = Math.round(W * 0.018);

      if (themeKey === "gold") {
        ctx.globalAlpha = 0.14;
        for (let i = 0; i < 8; i++) {
          ctx.beginPath();
          ctx.arc(W / 2, H / 2, Math.round(W * (0.18 + i * 0.045)), 0, Math.PI * 2);
          ctx.strokeStyle = th.accent;
          ctx.lineWidth = Math.max(2, W * 0.004);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.9;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `${Math.round(W * 0.055)}px Georgia`;
        ctx.fillText("✦", W * 0.5, H * 0.08);
      } else if (themeKey === "melancholy") {
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(W * 0.82, H * 0.18, W * 0.075, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.18;
        ctx.strokeStyle = th.accent;
        ctx.lineWidth = 2;
        for (let i = 0; i < 18; i++) {
          const x = (i * 137) % (W + 180) - 90;
          ctx.beginPath();
          ctx.moveTo(x, H * 0.08);
          ctx.lineTo(x - W * 0.025, H * 0.26);
          ctx.stroke();
        }
      } else if (themeKey === "life") {
        ctx.globalAlpha = 0.82;
        ctx.beginPath();
        ctx.arc(W / 2, H * 0.19, W * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.5;
        ctx.lineWidth = Math.max(4, W * 0.012);
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6;
          ctx.beginPath();
          ctx.moveTo(W / 2 + Math.cos(a) * W * 0.11, H * 0.19 + Math.sin(a) * W * 0.11);
          ctx.lineTo(W / 2 + Math.cos(a) * W * 0.15, H * 0.19 + Math.sin(a) * W * 0.15);
          ctx.stroke();
        }
      } else if (themeKey === "motivation") {
        ctx.globalAlpha = 0.18;
        ctx.translate(W * 0.08, 0);
        ctx.rotate(-0.14);
        for (let i = 0; i < 5; i++) {
          ctx.fillRect(-W * 0.3, H * (0.12 + i * 0.16), W * (0.6 + i * 0.09), H * 0.035);
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 0.9;
        ctx.font = `${Math.round(W * 0.07)}px Georgia`;
        ctx.textAlign = "center";
        ctx.fillText("↑", W * 0.5, H * 0.12);
      } else if (themeKey === "love") {
        ctx.globalAlpha = 0.82;
        ctx.font = `${Math.round(W * 0.11)}px Georgia`;
        ctx.textAlign = "left";
        ctx.fillText("♥", W * 0.07, H * 0.15);
        ctx.textAlign = "right";
        ctx.fillText("♥", W * 0.93, H * 0.86);
      } else if (themeKey === "nature") {
        ctx.globalAlpha = 0.18;
        ctx.translate(W * 0.05, H * 0.82);
        ctx.rotate(-0.25);
        for (let i = 0; i < 9; i++) {
          ctx.beginPath();
          ctx.ellipse(W * i * 0.055, -H * i * 0.025, W * 0.055, W * 0.018, i * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      } else if (themeKey === "wisdom") {
        ctx.globalAlpha = 0.55;
        ctx.textAlign = "center";
        ctx.font = `${Math.round(W * 0.035)}px Georgia`;
        const stars = [[0.13,0.14],[0.78,0.11],[0.88,0.28],[0.18,0.82],[0.72,0.86],[0.5,0.08]];
        stars.forEach(([x,y]) => ctx.fillText("✦", W*x, H*y));
        ctx.globalAlpha = 0.16;
        ctx.strokeStyle = th.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W*0.13,H*0.14); ctx.lineTo(W*0.78,H*0.11); ctx.lineTo(W*0.88,H*0.28);
        ctx.moveTo(W*0.18,H*0.82); ctx.lineTo(W*0.72,H*0.86); ctx.lineTo(W*0.5,H*0.08);
        ctx.stroke();
      } else if (themeKey !== "dark") {
        ctx.globalAlpha = 0.12;
        ctx.beginPath();
        ctx.arc(W * 0.5, H * 0.5, W * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Rahmen
      ctx.save();
      ctx.globalAlpha = themeKey === "dark" ? 0.28 : themeKey === "gold" ? 0.72 : 0.32;
      ctx.strokeStyle = th.accent;
      ctx.lineWidth = themeKey === "dark" ? 3 : Math.max(3, W * 0.006);
      const frame = themeKey === "dark" ? 36 : Math.round(W * 0.045);
      ctx.strokeRect(frame, frame, W - frame * 2, H - frame * 2);
      if (themeKey === "gold") {
        ctx.lineWidth = Math.max(1, W * 0.002);
        ctx.strokeRect(frame * 1.45, frame * 1.45, W - frame * 2.9, H - frame * 2.9);
      }
      ctx.restore();

      const pad = Math.round(W * 0.1);
      const maxW = W - pad * 2;
      const measure = (s) => ctx.measureText(s).width;

      // Dekoratives Anführungszeichen
      const glyphSize = Math.round(W * 0.26);
      ctx.fillStyle = th.accent;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.font = `${glyphSize}px ${SHARE_FONT}`;
      ctx.fillText("“", W / 2, pad + glyphSize * 0.72);

      const yTop = pad + glyphSize * 0.5;
      const yBottom = H - pad;

      const authorSize = Math.round(W * 0.04);
      const ruleH = 4;
      const gapText = Math.round(W * 0.045);
      const gapRule = Math.round(W * 0.03);
      const authorBlock = ruleH + gapRule + authorSize * 1.3;
      const availH = (yBottom - yTop) - gapText - authorBlock;

      // Schrift so groß wählen, dass der Text noch hineinpasst
      const maxFont = Math.round(W * 0.075);
      const minFont = Math.round(W * 0.024);
      let size;
      let lines = [];
      let lineH = 0;
      for (size = maxFont; size >= minFont; size -= 2) {
        ctx.font = `${size}px ${SHARE_FONT}`;
        lines = wrapLines(measure, quote.text, maxW);
        lineH = size * 1.38;
        if (lines.length * lineH <= availH) break;
      }
      if (size < minFont) {
        size = minFont;
        ctx.font = `${size}px ${SHARE_FONT}`;
        lines = wrapLines(measure, quote.text, maxW);
        lineH = size * 1.38;
        const maxLines = Math.max(1, Math.floor(availH / lineH));
        if (lines.length > maxLines) {
          lines = lines.slice(0, maxLines);
          let last = lines[maxLines - 1];
          while (last && measure(last + "…") > maxW) last = last.slice(0, -1);
          lines[maxLines - 1] = last.trimEnd() + "…";
        }
      }

      // Gesamten Block (Text + Linie + Autor) vertikal zentrieren
      const blockH = lines.length * lineH + gapText + authorBlock;
      let y = yTop + Math.max(0, ((yBottom - yTop) - blockH) / 2);

      ctx.fillStyle = th.text;
      ctx.textBaseline = "middle";
      ctx.font = `${size}px ${SHARE_FONT}`;
      lines.forEach((line, i) => {
        ctx.fillText(line, W / 2, y + i * lineH + lineH / 2);
      });
      y += lines.length * lineH + gapText;

      // Akzentlinie
      ctx.fillStyle = th.accent;
      const ruleW = Math.round(W * 0.12);
      ctx.fillRect((W - ruleW) / 2, y, ruleW, ruleH);
      y += ruleH + gapRule;

      // Autor (einzeilig, wird bei Bedarf verkleinert bzw. gekürzt)
      let authorText = "— " + (quote.author || unknownLabel);
      let as = authorSize;
      ctx.font = `italic ${as}px ${SHARE_FONT}`;
      while (as > authorSize * 0.6 && measure(authorText) > maxW) {
        as -= 2;
        ctx.font = `italic ${as}px ${SHARE_FONT}`;
      }
      if (measure(authorText) > maxW) {
        while (authorText.length > 2 && measure(authorText + "…") > maxW) authorText = authorText.slice(0, -1);
        authorText = authorText.trimEnd() + "…";
      }
      ctx.fillStyle = th.muted;
      ctx.fillText(authorText, W / 2, y + authorSize * 0.65);
    }

    function currentShareQuote() {
      return state.quotes.find((q) => q.id === ui.shareQuoteId) || null;
    }

    function renderShareChips() {
      const tr = t();
      const build = (containerId, items, selectedKey, onPick) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = "";
        Object.keys(items).forEach((key) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "chip" + (key === selectedKey ? " selected" : "");
          chip.textContent = items[key].labelKey ? tr[items[key].labelKey] : items[key].label;
          chip.onclick = () => onPick(key);
          container.appendChild(chip);
        });
      };
      const themeItems = { ...SHARE_THEMES };
      build("shareThemeChips", themeItems, ui.shareTheme, (key) => {
        ui.shareTheme = key;
        savePrefs();
        renderShareChips();
        drawSharePreview();
      });
      const formatItems = {
        ...SHARE_FORMATS,
        custom: { label: tr.customShareTitle }
      };
      (state.shareFormatPresets || []).forEach((preset) => {
        if (preset && preset.id) formatItems[`format:${preset.id}`] = { label: preset.name || tr.customShareTitle };
      });
      build("shareFormatChips", formatItems, ui.shareFormat, (key) => {
        ui.shareFormat = key;
        savePrefs();
        renderShareChips();
        drawSharePreview();
      });
    }

    function drawSharePreview() {
      const quote = currentShareQuote();
      if (!quote) return;
      const canvas = document.getElementById("shareCanvas");
      renderShareImage(canvas, quote, ui.shareTheme, ui.shareFormat, t().unknown);
      // PNG schon vorab erzeugen, damit "Teilen" direkt auf den Klick reagieren kann
      const renderId = ++ui.shareRenderId;
      ui.shareBlob = null;
      canvas.toBlob((blob) => {
        if (renderId === ui.shareRenderId) ui.shareBlob = blob;
      }, "image/png");
    }

    function syncCustomFormatInputs() {
      document.getElementById("customPresetName").value = ui.customFormat.name || "";
      document.getElementById("customWidth").value = String(ui.customFormat.w);
      document.getElementById("customHeight").value = String(ui.customFormat.h);
      const divisor = (a, b) => b ? divisor(b, a % b) : a;
      const gcd = divisor(ui.customFormat.w, ui.customFormat.h) || 1;
      document.getElementById("customRatioWidth").value = String((ui.customFormat.w / gcd).toFixed(2).replace(/\.?0+$/, ""));
      document.getElementById("customRatioHeight").value = String((ui.customFormat.h / gcd).toFixed(2).replace(/\.?0+$/, ""));
      updateCustomFormatMode();
    }

    function readCustomFormatInputs() {
      ui.customFormat.name = document.getElementById("customPresetName").value.trim();
      if (ui.customFormatMode === "ratio") {
        const ratioWidth = Math.max(0.01, Number(document.getElementById("customRatioWidth").value) || 1);
        const ratioHeight = Math.max(0.01, Number(document.getElementById("customRatioHeight").value) || 1);
        const scale = 1920 / Math.max(ratioWidth, ratioHeight);
        ui.customFormat.w = Math.max(1, Math.round(ratioWidth * scale));
        ui.customFormat.h = Math.max(1, Math.round(ratioHeight * scale));
      } else {
        ui.customFormat.w = Math.max(360, Math.min(4096, Number(document.getElementById("customWidth").value) || 1080));
        ui.customFormat.h = Math.max(360, Math.min(4096, Number(document.getElementById("customHeight").value) || 1080));
      }
    }

    function updateCustomFormatMode() {
      document.getElementById("customSizeFields").hidden = ui.customFormatMode !== "size";
      document.getElementById("customRatioFields").hidden = ui.customFormatMode !== "ratio";
      document.querySelectorAll("#customFormatMode [data-custom-mode]").forEach((button) => {
        button.classList.toggle("selected", button.dataset.customMode === ui.customFormatMode);
      });
    }

    function setCustomFormatMode(mode) {
      if (mode === ui.customFormatMode) return;
      readCustomFormatInputs();
      ui.customFormatMode = mode;
      syncCustomFormatInputs();
      ui.shareFormat = "custom";
      savePrefs();
      renderShareChips();
      drawSharePreview();
    }

    function openShareModal(quote) {
      ui.shareQuoteId = quote.id;
      syncCustomFormatInputs();
      renderShareChips();
      document.getElementById("shareModalBackdrop").classList.add("open");
      drawSharePreview();
    }

    function closeShareModal() {
      document.getElementById("shareModalBackdrop").classList.remove("open");
      ui.shareQuoteId = null;
      ui.shareBlob = null;
    }

    function canvasToBlob(canvas) {
      return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    }

    function shareFileName(quote) {
      const slug = (quote.author || "zitat")
        .normalize("NFKD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "")
        .toLowerCase()
        .slice(0, 30) || "zitat";
      return `zitat-${slug}.png`;
    }

    function downloadBlob(filename, blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async function getShareBlob() {
      return ui.shareBlob || canvasToBlob(document.getElementById("shareCanvas"));
    }

    async function shareImage() {
      const tr = t();
      const quote = currentShareQuote();
      if (!quote) return;
      const blob = await getShareBlob();
      if (!blob) {
        showSnackbar(tr.shareFailed);
        return;
      }
      const name = shareFileName(quote);
      const file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file] });
        } catch (err) {
          if (err && err.name === "AbortError") return; // vom Nutzer abgebrochen
          downloadBlob(name, blob);
          showSnackbar(tr.imageSaved);
        }
      } else {
        // Gerät/Browser kann keine Dateien teilen → als Bild speichern
        downloadBlob(name, blob);
        showSnackbar(tr.imageSaved);
      }
    }

    async function saveShareImage() {
      const tr = t();
      const quote = currentShareQuote();
      if (!quote) return;
      const blob = await getShareBlob();
      if (!blob) {
        showSnackbar(tr.shareFailed);
        return;
      }
      downloadBlob(shareFileName(quote), blob);
      showSnackbar(tr.imageSaved);
    }

    function saveLocalSharePreset() {
      const tr = t();
      readCustomFormatInputs();
      const name = ui.customFormat.name.trim();
      if (!name) {
        showSnackbar(tr.customPresetNameRequired);
        return;
      }
      const preset = {
        id: uuid(),
        name,
        w: ui.customFormat.w,
        h: ui.customFormat.h
      };
      state.shareFormatPresets = [...(state.shareFormatPresets || []), preset];
      ui.shareFormat = `format:${preset.id}`;
      savePrefs();
      renderShareChips();
      drawSharePreview();
      saveState();
      showSnackbar(tr.customPresetSaved);
    }

    /* ===== GitHub Gist Sync (zusammenführen statt überschreiben) ===== */
    function autoSyncEnabled() {
      return Boolean(syncConfig.token) && syncConfig.auto !== false;
    }

    function updateSyncUi() {
      document.getElementById("syncNowBtn").style.display = syncConfig.token ? "inline-flex" : "none";
      document.getElementById("autoSyncToggle").checked = syncConfig.auto !== false;
      const gistInput = document.getElementById("gistIdInput");
      if (document.activeElement !== gistInput) gistInput.value = syncConfig.gistId || "";
      renderSyncStatus();
    }

    function fillSyncInputs() {
      document.getElementById("gistTokenInput").value = syncConfig.token || "";
      document.getElementById("gistIdInput").value = syncConfig.gistId || "";
      document.getElementById("autoSyncToggle").checked = syncConfig.auto !== false;
    }

    function renderSyncStatus() {
      const tr = t();
      const el = document.getElementById("syncStatusText");
      const btn = document.getElementById("syncNowBtn");
      if (!el) return;
      let txt;
      if (!syncConfig.token) {
        txt = tr.statusLocal;
      } else if (syncUi.kind === "syncing") {
        txt = tr.statusSyncing;
      } else if (syncUi.kind === "error") {
        txt = tr.statusError(syncUi.detail);
      } else if (syncUi.kind === "offline") {
        txt = tr.statusOffline;
      } else {
        txt = syncConfig.lastSync ? tr.statusSynced(new Date(syncConfig.lastSync).toLocaleTimeString()) : tr.statusReady;
      }
      el.textContent = txt;
      btn.classList.toggle("spinning", Boolean(syncConfig.token) && syncUi.kind === "syncing");
    }

    function ghHeaders(withBody = false) {
      const h = {
        "Authorization": `Bearer ${syncConfig.token}`,
        "Accept": "application/vnd.github+json"
      };
      if (withBody) h["Content-Type"] = "application/json";
      return h;
    }

    function httpError(status) {
      const e = new Error("HTTP " + status);
      e.status = status;
      return e;
    }

    function describeError(err) {
      const tr = t();
      if (err && err.status === 401) return tr.errToken;
      if (err && err.status === 403) return tr.errForbidden;
      if (err && err.status === 404) return tr.errNotFound;
      if (err && err.status) return tr.errHttp(err.status);
      if (err && err.code === "BAD_DATA") return tr.errBadData;
      return (err && err.message) || String(err);
    }

    async function fetchRemoteState() {
      const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(syncConfig.gistId)}`, {
        cache: "no-store",
        headers: ghHeaders()
      });
      if (!res.ok) throw httpError(res.status);
      const data = await res.json();
      const file = data.files && data.files[GIST_FILE];
      if (!file) return normalizeState({});
      let content = file.content;
      if (file.truncated && file.raw_url) {
        const raw = await fetch(file.raw_url, { cache: "no-store" });
        if (!raw.ok) throw httpError(raw.status);
        content = await raw.text();
      }
      if (!content || !content.trim()) return normalizeState({});
      try {
        return normalizeState(JSON.parse(content));
      } catch (_) {
        const e = new Error("bad data");
        e.code = "BAD_DATA";
        throw e;
      }
    }

    async function pushRemoteState(snapshot) {
      const payload = {
        description: "Quotes App Backup Sync",
        public: false,
        files: { [GIST_FILE]: { content: JSON.stringify(snapshot, null, 2) } }
      };
      const url = syncConfig.gistId
        ? `https://api.github.com/gists/${encodeURIComponent(syncConfig.gistId)}`
        : "https://api.github.com/gists";
      const res = await fetch(url, {
        method: syncConfig.gistId ? "PATCH" : "POST",
        headers: ghHeaders(true),
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw httpError(res.status);
      const data = await res.json();
      if (!syncConfig.gistId && data.id) {
        syncConfig.gistId = data.id;
        saveSyncConfig();
      }
    }

    let syncRunning = false;
    let syncQueued = false;
    let syncTimer = null;
    let lastSyncAttempt = 0;

    // Ein kompletter Abgleich: laden → zusammenführen → bei Bedarf hochladen
    async function syncNow({ silent = true } = {}) {
      const tr = t();
      if (!syncConfig.token) return false;
      if (syncRunning) {
        syncQueued = true;
        if (!silent) showSnackbar(tr.syncRunning);
        return false;
      }
      if (!navigator.onLine) {
        syncUi = { kind: "offline", detail: "" };
        renderSyncStatus();
        if (!silent) showSnackbar(tr.statusOffline);
        return false;
      }

      syncRunning = true;
      syncQueued = false;
      lastSyncAttempt = Date.now();
      syncUi = { kind: "syncing", detail: "" };
      renderSyncStatus();

      let ok = false;
      try {
        let merged = state;
        let push = true;
        if (syncConfig.gistId) {
          const remote = await fetchRemoteState();
          merged = mergeStates(state, remote);
          if (needsPush(state, merged)) {
            // Es gab Änderungen von einem anderen Gerät → lokal übernehmen
            state = merged;
            persistLocal();
            render();
            if (document.getElementById("shareModalBackdrop").classList.contains("open")) {
              renderShareChips();
              drawSharePreview();
            }
          }
          push = needsPush(merged, remote);
        }
        if (push) await pushRemoteState(merged);

        syncConfig.lastSync = Date.now();
        saveSyncConfig();
        syncUi = { kind: "idle", detail: "" };
        ok = true;
        if (!silent) showSnackbar(tr.syncDone);
      } catch (err) {
        const msg = describeError(err);
        syncUi = { kind: "error", detail: msg };
        if (!silent) showSnackbar(tr.syncFailed(msg));
      } finally {
        syncRunning = false;
        renderSyncStatus();
        if (syncQueued) {
          syncQueued = false;
          setTimeout(() => syncNow({ silent: true }), 300);
        }
      }
      return ok;
    }

    // Nach lokalen Änderungen kurz warten und dann abgleichen
    function scheduleSync(delay = SYNC_DEBOUNCE_MS) {
      if (!autoSyncEnabled()) return;
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        syncTimer = null;
        syncNow({ silent: true });
      }, delay);
    }

    function maybeSync() {
      if (!autoSyncEnabled()) return;
      if (Date.now() - lastSyncAttempt < SYNC_FOCUS_MIN_MS) return;
      syncNow({ silent: true });
    }

    function initAutoSync() {
      if (autoSyncEnabled()) syncNow({ silent: true });

      setInterval(() => {
        if (document.visibilityState === "visible" && autoSyncEnabled()) syncNow({ silent: true });
      }, SYNC_POLL_MS);

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          maybeSync();
        } else if (syncTimer) {
          // App wird in den Hintergrund geschoben: ausstehenden Sync sofort anstoßen
          clearTimeout(syncTimer);
          syncTimer = null;
          syncNow({ silent: true });
        }
      });
      window.addEventListener("focus", maybeSync);
      window.addEventListener("online", () => {
        if (autoSyncEnabled()) syncNow({ silent: true });
      });
      window.addEventListener("offline", () => {
        if (syncConfig.token) {
          syncUi = { kind: "offline", detail: "" };
          renderSyncStatus();
        }
      });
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
      const name = prompt(t().promptNewCat);
      if (name && name.trim()) {
        const exists = state.categories.some((c) => c.name.toLowerCase() === name.trim().toLowerCase());
        if (!exists) {
          createCategory(name);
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
      selected.forEach((q) => { q.isFavorite = !allFav; touch(q); });
      saveState();
    };

    document.getElementById("batchCatBtn").onclick = () => {
      if (!ui.selectedIds.size) return;
      const box = document.getElementById("batchCategoryChips");
      box.innerHTML = "";
      if (!state.categories.length) {
        box.innerHTML = `<span class="hint-text">${escapeHtml(t().noCategoriesYet)}</span>`;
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
                touch(q);
              }
            });
            document.getElementById("batchCatModalBackdrop").classList.remove("open");
            saveState();
            showSnackbar(t().catAssigned(cat.name));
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
      if (confirm(t().confirmEmptyTrash)) {
        const now = Date.now();
        state.quotes.forEach((q) => {
          if (q.isDeleted) state.tombstones.quotes[q.id] = now;
        });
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
      const cat = createCategory(name);
      ui.editorCatIds.add(cat.id);
      inp.value = "";
      renderEditorCategoryChips();
    };

    document.getElementById("saveQuoteModalBtn").onclick = () => {
      const text = document.getElementById("quoteTextInput").value.trim();
      const author = document.getElementById("quoteAuthorInput").value.trim() || t().unknown;
      if (!text) {
        alert(t().enterText);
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

    /* Share Modal Events */
    document.getElementById("shareCloseBtn").onclick = closeShareModal;
    document.getElementById("shareSendBtn").onclick = shareImage;
    document.getElementById("shareSaveBtn").onclick = saveShareImage;
    ["customPresetName", "customWidth", "customHeight", "customRatioWidth", "customRatioHeight"].forEach((id) => {
      document.getElementById(id).addEventListener("input", () => {
        readCustomFormatInputs();
        ui.shareFormat = "custom";
        savePrefs();
        renderShareChips();
        drawSharePreview();
      });
    });
    document.querySelectorAll("#customFormatMode [data-custom-mode]").forEach((button) => {
      button.onclick = () => setCustomFormatMode(button.dataset.customMode);
    });
    document.getElementById("saveCustomPresetBtn").onclick = saveLocalSharePreset;

    /* Settings, Export/Import & Sync Events */
    document.getElementById("openSettingsBtn").onclick = () => {
      closeDrawer();
      document.getElementById("langSelect").value = state.lang;
      fillSyncInputs();
      renderSyncStatus();
      document.getElementById("settingsModalBackdrop").classList.add("open");
    };
    document.getElementById("closeSettingsBtn").onclick = () =>
      document.getElementById("settingsModalBackdrop").classList.remove("open");

    document.getElementById("langSelect").onchange = (e) => {
      state.lang = e.target.value;
      applyLanguage();
      saveState();
    };

    document.getElementById("saveSyncConfigBtn").onclick = () => {
      syncConfig.token = document.getElementById("gistTokenInput").value.trim();
      syncConfig.gistId = document.getElementById("gistIdInput").value.trim();
      saveSyncConfig();
      showSnackbar(t().syncSettingsSaved);
      if (syncConfig.token) {
        syncNow({ silent: true });
      } else {
        syncUi = { kind: "idle", detail: "" };
        renderSyncStatus();
      }
    };

    document.getElementById("autoSyncToggle").onchange = (e) => {
      syncConfig.auto = e.target.checked;
      saveSyncConfig();
      if (e.target.checked) scheduleSync(300);
    };

    document.getElementById("syncRunBtn").onclick = () => syncNow({ silent: false });
    document.getElementById("syncNowBtn").onclick = () => syncNow({ silent: false });

    function downloadFile(filename, content, mime) {
      downloadBlob(filename, new Blob([content], { type: mime }));
    }

    document.getElementById("exportJsonBtn").onclick = () => {
      downloadFile(`quotes-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state, null, 2), "application/json");
    };

    document.getElementById("exportTxtBtn").onclick = () => {
      const lines = getVisibleQuotes().map((q) => `„${q.text}“ – ${q.author || t().unknown}`);
      downloadFile(`quotes-${new Date().toISOString().slice(0, 10)}.txt`, lines.join("\n\n"), "text/plain;charset=utf-8");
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
          if (!c || typeof c.name !== "string" || !c.name.trim()) return;
          catIdMap.set(c.id, createCategory(c.name).id);
        });

        const now = Date.now();
        let added = 0;
        let skipped = 0;
        impQuotes.forEach((q) => {
          if (!q || typeof q.text !== "string" || !q.text.trim()) return;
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
            createdAt: q.createdAt || now,
            updatedAt: now,
            deletedAt: q.isDeleted ? now : 0,
            categoryIds: [...new Set(mappedCats)]
          });
          added++;
        });

        saveState();
        alert(t().imported(added, skipped));
      } catch (err) {
        alert(t().importError(err.message));
      }
      e.target.value = "";
    };

    // Init
    applyLanguage();
    updateSyncUi();
    render();
    initAutoSync();
