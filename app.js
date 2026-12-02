(function () {
  "use strict";

  var STORAGE_KEY = "dd2_campaign_checklist_v1";

  var UI_I18N = {
    pt: {
      htmlLang: "pt-BR",
      pageTitle: "Dragon's Dogma 2 — Companheiro de Campanha PT-BR",
      brandSub: "Companheiro de Campanha · PT-BR",
      navAria: "Navegação principal",
      tabCampaign: "Campanha",
      tabCrystals: "Cristais",
      hudMissables: "Perdíveis",
      hudMissablesTitle: "Filtrar missões perdíveis ou com prazo",
      autosaveTitle: "Salvamento automático no navegador",
      btnOptions: "Opções",
      optIntro: "Regras do Guia",
      optAltTitles: "Mostrar nomes em inglês (EN)",
      optExport: "Exportar progresso (JSON)",
      optImport: "Importar progresso (JSON)",
      optReset: "Resetar progresso",
      searchPlaceholder: "Buscar missão, NPC, vocação ou item...",
      searchClearAria: "Limpar busca",
      filterGroupAria: "Filtrar missões",
      filterAll: "Todas",
      filterMissable: "Perdíveis",
      filterPending: "Pendentes",
      jumpCurrent: "Ir para atual",
      jumpCurrentTitle: "Ir para a próxima missão pendente",
      detailPaneAria: "Passo a passo da missão",
      mobileBack: "← Voltar para a lista de missões",
      crystalsEyebrow: "Rede de Teleporte · Pedras Barca",
      crystalsSubheadTitle: "Portacristais Fixos & Melhores Lugares para Colocar os Seus",
      crystalsSubheadDesc: "Os fixos já existem no mapa (basta chegar perto para ativar). Os portáteis você pode posicionar e recolher quando quiser.",
      introModalTitle: "Regras Essenciais Antes de Começar (DD2)",
      closeAria: "Fechar",
      resetTitle: "Resetar progresso",
      resetDesc: "Escolha se deseja apenas desmarcar as caixas (mantendo suas anotações pessoais) ou apagar tudo.",
      resetChecks: "Desmarcar caixas (manter anotações)",
      resetAll: "Apagar tudo (caixas e anotações)",
      resetCancel: "Cancelar",

      savedDefault: "Salvo",
      savedPrefix: "Salvo",
      noteSavedPrefix: "Nota salva",
      backupImportedPrefix: "Backup importado",
      checksClearedPrefix: "Caixas desmarcadas",
      resetDonePrefix: "Resetado",
      storageBlocked: "Armazenamento bloqueado",
      saveError: "Erro ao salvar",

      crystalsFound: function (done, total) {
        return done + " de " + total + " encontrados";
      },

      tagTimed: "Perdível · Prazo",
      tagHighRisk: "Muito fácil perder",
      tagMissable: "Perdível",
      tagMain: "Principal",
      tagSafe: "Permanente",

      badgeTimed: "Perdível · Com Prazo",
      badgeHighRisk: "Perdível · Muito fácil perder",
      badgeMissable: "Perdível",
      badgeMain: "Missão Principal",
      badgeSide: "Secundária",

      noteIndicatorTitle: "Possui anotação pessoal",
      checkboxAria: function (title) { return "Marcar " + title; },
      emptyFilter: "Nenhuma missão encontrada com esse filtro ou busca.",
      emptySelect: "Selecione uma missão na lista ao lado.",

      checkpointSafe: "Seguro avançar",
      checkpointMissing: function (pending, total) {
        return "Faltam " + pending + " de " + total;
      },

      questWord: "Missão",
      ofWord: "de",
      btnCompleted: "Missão concluída",
      btnMarkComplete: "Marcar como concluída",
      headingCutoff: "Ponto de corte / Prazo",
      headingPrereq: "Pré-requisito pendente",
      headingPrepare: "Prepare antes de sair",
      headingStepsDetailed: "Passo a passo (sem spoilers)",
      headingStepsSimple: "Roteiro pelo mapa",
      headingPitfalls: "Atenção / Como não falhar",
      headingWhereToStart: "Onde iniciar",
      wikiLinkText: "Consultar na Wiki Oficial",
      headingItems: "Itens & Recompensas",
      headingJournal: "Diário do Nascen",
      noteSavedLabel: "✓ Nota salva",
      noteCloseLabel: "Fechar",
      noteAddLabel: "+ Anotação pessoal",
      notePlaceholderHint: "Guarde lembretes rápidos desta missão (ex: onde pegou sua 1ª moeda ou itens no baú).",
      noteTextareaPlaceholder: "Anotação pessoal desta missão (ex: onde peguei o 1º Símbolo do Buscador)...",
      seqNavAria: "Navegação entre missões",
      seqPrevLabel: "← Missão anterior",
      seqNextLabel: "Próxima missão →",
      seqStartFallback: "Início da campanha",
      seqEndFallback: "Fim da campanha",

      exportFilename: function (dateStr) { return "dd2-checklist-progresso-" + dateStr + ".json"; },
      importInvalidAlert: "Arquivo JSON inválido ou incompatível.",
      importReadErrorAlert: "Não foi possível ler o arquivo JSON selecionado."
    },

    en: {
      htmlLang: "en",
      pageTitle: "Dragon's Dogma 2 — Campaign Companion (EN)",
      brandSub: "Campaign Companion · EN",
      navAria: "Primary navigation",
      tabCampaign: "Campaign",
      tabCrystals: "Portcrystals",
      hudMissables: "Missables",
      hudMissablesTitle: "Filter missable or timed quests",
      autosaveTitle: "Automatic browser save",
      btnOptions: "Options",
      optIntro: "Guide Rules",
      optAltTitles: "Show Portuguese titles (PT-BR)",
      optExport: "Export progress (JSON)",
      optImport: "Import progress (JSON)",
      optReset: "Reset progress",
      searchPlaceholder: "Search quest, NPC, vocation, or item...",
      searchClearAria: "Clear search",
      filterGroupAria: "Filter quests",
      filterAll: "All",
      filterMissable: "Missable",
      filterPending: "Pending",
      jumpCurrent: "Jump to current",
      jumpCurrentTitle: "Jump to the next pending quest",
      detailPaneAria: "Quest walkthrough",
      mobileBack: "← Back to quest list",
      crystalsEyebrow: "Teleport Network · Ferrystones",
      crystalsSubheadTitle: "Fixed Portcrystals & Best Spots to Place Yours",
      crystalsSubheadDesc: "Fixed Portcrystals already exist on the map (just get close to activate). Portable ones can be placed and picked up anytime.",
      introModalTitle: "Essential Rules Before You Begin (DD2)",
      closeAria: "Close",
      resetTitle: "Reset progress",
      resetDesc: "Choose whether to clear only the checkboxes (keeping your personal notes) or erase everything.",
      resetChecks: "Uncheck boxes (keep notes)",
      resetAll: "Erase everything (checks & notes)",
      resetCancel: "Cancel",

      savedDefault: "Saved",
      savedPrefix: "Saved",
      noteSavedPrefix: "Note saved",
      backupImportedPrefix: "Backup imported",
      checksClearedPrefix: "Checkboxes cleared",
      resetDonePrefix: "Reset",
      storageBlocked: "Storage blocked",
      saveError: "Save error",

      crystalsFound: function (done, total) {
        return done + " of " + total + " found";
      },

      tagTimed: "Missable · Timed",
      tagHighRisk: "High Risk",
      tagMissable: "Missable",
      tagMain: "Main",
      tagSafe: "Permanent",

      badgeTimed: "Missable · Timed",
      badgeHighRisk: "Missable · High Risk",
      badgeMissable: "Missable",
      badgeMain: "Main Quest",
      badgeSide: "Side Quest",

      noteIndicatorTitle: "Has personal note",
      checkboxAria: function (title) { return "Toggle " + title; },
      emptyFilter: "No quests match this filter or search.",
      emptySelect: "Select a quest from the list.",

      checkpointSafe: "Safe to proceed",
      checkpointMissing: function (pending, total) {
        return pending + " of " + total + " remaining";
      },

      questWord: "Quest",
      ofWord: "of",
      btnCompleted: "Quest completed",
      btnMarkComplete: "Mark as completed",
      headingCutoff: "Cutoff / Time Limit",
      headingPrereq: "Pending Prerequisite",
      headingPrepare: "Prepare Before Heading Out",
      headingStepsDetailed: "Step-by-Step (Spoiler-Free)",
      headingStepsSimple: "Map Walkthrough",
      headingPitfalls: "Warning / How Not to Fail",
      headingWhereToStart: "Where to Start",
      wikiLinkText: "Open Official Wiki",
      headingItems: "Key Items & Rewards",
      headingJournal: "Arisen's Journal",
      noteSavedLabel: "✓ Note saved",
      noteCloseLabel: "Close",
      noteAddLabel: "+ Personal note",
      notePlaceholderHint: "Keep quick reminders for this quest (e.g., where you found your 1st token or items in storage).",
      noteTextareaPlaceholder: "Personal note for this quest (e.g., where I grabbed my 1st Seeker's Token)...",
      seqNavAria: "Quest navigation",
      seqPrevLabel: "← Previous quest",
      seqNextLabel: "Next quest →",
      seqStartFallback: "Start of campaign",
      seqEndFallback: "End of campaign",

      exportFilename: function (dateStr) { return "dd2-checklist-progress-" + dateStr + ".json"; },
      importInvalidAlert: "Invalid or incompatible JSON file.",
      importReadErrorAlert: "Could not read the selected JSON file."
    }
  };

  // Persistent state
  var state = {
    checked: {},
    notes: {},
    showEnglish: false,
    lang: "pt",
    lastSaved: null
  };

  // Active campaign data & lookup indices
  var CAMPAIGN = window.DD2_CAMPAIGN;
  var questById = Object.create(null);
  var questIndexById = Object.create(null);
  var stageByQuestId = Object.create(null);
  var allQuests = [];
  var missableQuests = [];
  var portcrystalItems = [];

  // Ephemeral UI state
  var ui = {
    activeTab: "campaign",
    selectedQuestId: null,
    filter: "all",
    search: "",
    openNotes: {},
    mobileDetailOpen: false
  };

  var storageBlocked = false;
  var noteSaveTimer = null;
  var pulseTimer = null;

  function t(key) {
    var dict = UI_I18N[state.lang] || UI_I18N.pt;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : UI_I18N.pt[key];
  }

  function getActiveCampaign() {
    if (state.lang === "en" && window.DD2_CAMPAIGN_EN) {
      return window.DD2_CAMPAIGN_EN;
    }
    return window.DD2_CAMPAIGN;
  }

  function rebuildCampaignIndex() {
    CAMPAIGN = getActiveCampaign();
    questById = Object.create(null);
    questIndexById = Object.create(null);
    stageByQuestId = Object.create(null);
    allQuests = [];

    CAMPAIGN.stages.forEach(function (stage) {
      stage.entries.forEach(function (entry) {
        if (entry.type === "quest") {
          questById[entry.id] = entry;
          stageByQuestId[entry.id] = stage;
          questIndexById[entry.id] = allQuests.length + 1;
          allQuests.push(entry);
        }
      });
    });

    missableQuests = allQuests.filter(function (q) {
      return q.missable || q.timed;
    });

    portcrystalItems = CAMPAIGN.portcrystals.items;
  }

  function normalizeText(str) {
    if (!str) return "";
    return String(str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(isoOrDate) {
    var d = isoOrDate ? new Date(isoOrDate) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    var hh = String(d.getHours()).padStart(2, "0");
    var mm = String(d.getMinutes()).padStart(2, "0");
    var ss = String(d.getSeconds()).padStart(2, "0");
    return hh + ":" + mm + ":" + ss;
  }

  function calcPercent(done, total) {
    if (!total || total <= 0) return 0;
    return Math.min(100, Math.max(0, Math.round((done / total) * 100)));
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (parsed.checked && typeof parsed.checked === "object") state.checked = parsed.checked;
        if (parsed.notes && typeof parsed.notes === "object") state.notes = parsed.notes;
        if (typeof parsed.showEnglish === "boolean") state.showEnglish = parsed.showEnglish;
        if (parsed.lang === "pt" || parsed.lang === "en") state.lang = parsed.lang;
        if (typeof parsed.lastSaved === "string") state.lastSaved = parsed.lastSaved;
      }
    } catch (err) {
      storageBlocked = true;
      updateAutosaveIndicator(false, t("storageBlocked"));
    }
  }

  function readQueryLangOverride() {
    try {
      if (!window.location || !window.location.search) return null;
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get("lang");
      if (qLang === "en" || qLang === "pt") return qLang;
    } catch (err) {
      // Ignore environments without URLSearchParams
    }
    return null;
  }

  function isChecked(id) {
    return Boolean(state.checked[id]);
  }

  function pickInitialQuestId() {
    for (var i = 0; i < allQuests.length; i++) {
      if (!isChecked(allQuests[i].id)) return allQuests[i].id;
    }
    return allQuests[0] ? allQuests[0].id : null;
  }

  function saveState(feedbackMessage) {
    state.lastSaved = new Date().toISOString();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageBlocked = false;
      updateAutosaveIndicator(true, feedbackMessage || (t("savedPrefix") + " " + formatTime(state.lastSaved)));
    } catch (err) {
      storageBlocked = true;
      updateAutosaveIndicator(false, t("saveError"));
    }
  }

  function updateAutosaveIndicator(ok, text) {
    var statusEl = document.getElementById("autosave-status");
    if (!statusEl) return;
    statusEl.textContent = text;
    if (!ok) {
      statusEl.classList.add("is-error");
      statusEl.classList.remove("pulse");
      return;
    }
    statusEl.classList.remove("is-error");
    statusEl.classList.remove("pulse");
    void statusEl.offsetWidth;
    statusEl.classList.add("pulse");
    clearTimeout(pulseTimer);
    pulseTimer = setTimeout(function () {
      statusEl.classList.remove("pulse");
    }, 900);
  }

  function applyStaticTranslations() {
    document.documentElement.lang = t("htmlLang");
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var val = t(key);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      var val = t(key);
      if (typeof val === "string") el.setAttribute("title", val);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var val = t(key);
      if (typeof val === "string") el.setAttribute("aria-label", val);
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (!storageBlocked) {
      var statusEl = document.getElementById("autosave-status");
      if (statusEl) {
        statusEl.textContent = state.lastSaved
          ? (t("savedPrefix") + " " + formatTime(state.lastSaved))
          : t("savedDefault");
      }
    }
  }

  function setLanguage(nextLang, persist) {
    var normalized = nextLang === "en" ? "en" : "pt";
    if (normalized === "en" && !window.DD2_CAMPAIGN_EN) return;
    state.lang = normalized;
    rebuildCampaignIndex();
    applyStaticTranslations();
    renderIntroModalContent();
    refreshAllDynamicViews(false);
    if (persist !== false) {
      saveState(t("savedPrefix") + " " + formatTime());
    }
  }

  function toggleItemChecked(id, forceVal) {
    var next = typeof forceVal === "boolean" ? forceVal : !isChecked(id);
    if (next) {
      state.checked[id] = true;
    } else {
      delete state.checked[id];
    }
    saveState(t("savedPrefix") + " " + formatTime());
    refreshAllDynamicViews(false);
  }

  function setBarWidth(id, pct) {
    var el = document.getElementById(id);
    if (el) el.style.width = pct + "%";
  }

  function updateHud() {
    var totalDone = allQuests.filter(function (q) { return isChecked(q.id); }).length;
    var missDone = missableQuests.filter(function (q) { return isChecked(q.id); }).length;
    var pcDone = portcrystalItems.filter(function (p) { return isChecked(p.id); }).length;

    document.getElementById("nav-campaign-count").textContent = totalDone + "/" + allQuests.length;
    document.getElementById("nav-crystals-count").textContent = pcDone + "/" + portcrystalItems.length;
    document.getElementById("hud-missable-text").textContent = missDone + "/" + missableQuests.length;
    document.getElementById("pc-progress-text").textContent = t("crystalsFound")(pcDone, portcrystalItems.length);

    setBarWidth("bar-campaign-fill", calcPercent(totalDone, allQuests.length));
    setBarWidth("bar-crystals-fill", calcPercent(pcDone, portcrystalItems.length));
    setBarWidth("bar-missable-fill", calcPercent(missDone, missableQuests.length));
    setBarWidth("bar-pc-page-fill", calcPercent(pcDone, portcrystalItems.length));
  }

  function renderIntroModalContent() {
    var container = document.getElementById("intro-content");
    var cardsHtml = CAMPAIGN.intro.cards
      .map(function (c) {
        return (
          '<div class="intro-item">' +
          "<h4>" + escapeHtml(c.heading) + "</h4>" +
          "<p>" + escapeHtml(c.body) + "</p>" +
          "</div>"
        );
      })
      .join("");
    container.innerHTML =
      '<p class="intro-lead">' + escapeHtml(CAMPAIGN.intro.lead) + "</p>" +
      '<div class="intro-grid">' + cardsHtml + "</div>";
  }

  function matchesQuestFilter(q) {
    if (ui.filter === "missable" && !q.missable && !q.timed) return false;
    if (ui.filter === "pending" && isChecked(q.id)) return false;

    if (ui.search.trim() !== "") {
      var needle = normalizeText(ui.search.trim());
      var haystack = normalizeText(
        [
          q.titlePt,
          q.titleEn,
          q.shortGiver,
          q.giver,
          q.cutoffLabel || "",
          (q.prepare || []).join(" "),
          (q.steps || []).join(" "),
          (q.pitfalls || []).join(" "),
          (q.items || []).join(" "),
          state.notes[q.id] || ""
        ].join(" ")
      );
      if (haystack.indexOf(needle) === -1) return false;
    }
    return true;
  }

  function buildQuestRowHtml(q) {
    var checked = isChecked(q.id);
    var isSelected = ui.selectedQuestId === q.id;
    var isMissable = Boolean(q.missable || q.timed);
    var classes = ["quest-row"];
    if (q.category === "main") classes.push("is-main");
    if (isMissable) classes.push("is-missable");
    if (checked) classes.push("is-checked");
    if (isSelected) classes.push("is-selected");

    var num = String(questIndexById[q.id]).padStart(2, "0");

    var tagHtml = "";
    if (q.timed) {
      tagHtml = '<span class="quest-row-tag tag-timed"><span class="tag-glyph" aria-hidden="true">⏳</span>' + escapeHtml(t("tagTimed")) + "</span>";
    } else if (q.highRisk) {
      tagHtml = '<span class="quest-row-tag tag-highrisk"><span class="tag-glyph" aria-hidden="true">🔥</span>' + escapeHtml(t("tagHighRisk")) + "</span>";
    } else if (q.missable) {
      tagHtml = '<span class="quest-row-tag tag-missable"><span class="tag-glyph" aria-hidden="true">⚠</span>' + escapeHtml(t("tagMissable")) + "</span>";
    } else if (q.category === "main") {
      tagHtml = '<span class="quest-row-tag tag-main"><span class="tag-glyph" aria-hidden="true">♛</span>' + escapeHtml(t("tagMain")) + "</span>";
    }

    var enPart = state.showEnglish && q.titleEn
      ? ' <span class="quest-row-en">(' + escapeHtml(q.titleEn) + ")</span>"
      : "";

    var hasPersonalNote = Boolean((state.notes[q.id] || "").trim());
    var noteDot = hasPersonalNote ? '<span class="quest-note-indicator" title="' + escapeHtml(t("noteIndicatorTitle")) + '">✎</span>' : "";

    return (
      '<div class="' + classes.join(" ") + '" id="row-' + escapeHtml(q.id) + '" data-select-quest="' + escapeHtml(q.id) + '">' +
      '<input type="checkbox" class="quest-checkbox" id="chk-' + escapeHtml(q.id) + '" data-toggle-id="' + escapeHtml(q.id) + '" ' + (checked ? "checked" : "") + ' aria-label="' + escapeHtml(t("checkboxAria")(q.titlePt)) + '" />' +
      '<div class="quest-row-body">' +
      '<div class="quest-row-top">' +
      '<div class="quest-row-title-wrap">' +
      '<span class="quest-num">' + num + "</span>" +
      '<span class="quest-row-title">' + escapeHtml(q.titlePt) + enPart + "</span>" +
      noteDot +
      "</div>" +
      tagHtml +
      "</div>" +
      '<div class="quest-row-sub">' + escapeHtml(q.shortGiver || q.giver) + "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function buildCheckpointHtml(w) {
    var guards = (w.guards || []).filter(function (gid) { return Boolean(questById[gid]); });
    var pendingGuards = guards.filter(function (gid) { return !isChecked(gid); });
    var hasGuards = guards.length > 0;
    var allSafe = hasGuards && pendingGuards.length === 0;

    if (allSafe) {
      return (
        '<div class="checkpoint-inline is-safe" id="' + escapeHtml(w.id) + '">' +
        '<h4 class="checkpoint-inline-title"><span aria-hidden="true">✓</span> ' + escapeHtml(w.title) + "</h4>" +
        '<span class="checkpoint-inline-count">' + escapeHtml(t("checkpointSafe")) + "</span>" +
        "</div>"
      );
    }

    var countText = hasGuards
      ? t("checkpointMissing")(pendingGuards.length, guards.length)
      : "";

    var linksHtml = hasGuards
      ? '<div class="checkpoint-inline-links">' +
        guards.map(function (gid) {
          var q = questById[gid];
          var done = isChecked(gid);
          return (
            '<button type="button" class="guard-link ' + (done ? "is-done" : "") + '" data-jump-quest="' + escapeHtml(gid) + '">' +
            (done ? "✓ " : "↳ ") + escapeHtml(q.titlePt) +
            "</button>"
          );
        }).join("") +
        "</div>"
      : "";

    return (
      '<div class="checkpoint-inline severity-' + escapeHtml(w.severity || "critical") + '" id="' + escapeHtml(w.id) + '">' +
      '<div class="checkpoint-inline-head">' +
      '<h4 class="checkpoint-inline-title"><span class="checkpoint-glyph" aria-hidden="true">⚠</span> ' + escapeHtml(w.title) + "</h4>" +
      (countText ? '<span class="checkpoint-inline-count">' + escapeHtml(countText) + "</span>" : "") +
      "</div>" +
      '<p class="checkpoint-inline-body">' + escapeHtml(w.body) + "</p>" +
      linksHtml +
      "</div>"
    );
  }

  function renderCampaignList() {
    var container = document.getElementById("campaign-list");
    var prevScrollTop = container.scrollTop;
    var isFiltered = ui.filter !== "all" || ui.search.trim() !== "";
    var htmlParts = [];

    CAMPAIGN.stages.forEach(function (stage) {
      var stageQuests = stage.entries.filter(function (e) { return e.type === "quest"; });
      var stageDone = stageQuests.filter(function (q) { return isChecked(q.id); }).length;
      var stagePct = calcPercent(stageDone, stageQuests.length);

      var visibleEntries = stage.entries.filter(function (entry) {
        if (entry.type === "quest") return matchesQuestFilter(entry);
        return !isFiltered;
      });

      if (visibleEntries.length === 0) return;

      htmlParts.push(
        '<div class="chapter-divider" data-stage-id="' + escapeHtml(stage.id) + '">' +
        '<div class="chapter-divider-row">' +
        '<span class="chapter-title">' + escapeHtml(stage.title) + "</span>" +
        '<span class="chapter-count">' + stageDone + "/" + stageQuests.length + "</span>" +
        "</div>" +
        '<div class="chapter-mini-bar" aria-hidden="true"><div class="chapter-mini-fill" style="width:' + stagePct + '%"></div></div>' +
        "</div>"
      );

      visibleEntries.forEach(function (entry) {
        htmlParts.push(entry.type === "quest" ? buildQuestRowHtml(entry) : buildCheckpointHtml(entry));
      });
    });

    if (htmlParts.length === 0) {
      container.innerHTML = '<div class="empty-state">' + escapeHtml(t("emptyFilter")) + "</div>";
    } else {
      container.innerHTML = htmlParts.join("");
    }

    container.scrollTop = prevScrollTop;
  }

  function renderDetailPane(animateTransition) {
    var content = document.getElementById("detail-content");
    var q = questById[ui.selectedQuestId] || allQuests[0];
    if (!q) {
      content.innerHTML = '<div class="empty-state">' + escapeHtml(t("emptySelect")) + "</div>";
      return;
    }

    ui.selectedQuestId = q.id;
    var idx = questIndexById[q.id];
    var stage = stageByQuestId[q.id];
    var checked = isChecked(q.id);

    var badgeHtml = "";
    if (q.timed) {
      badgeHtml = '<span class="detail-badge badge-timed"><span aria-hidden="true">⏳</span> ' + escapeHtml(t("badgeTimed")) + "</span>";
    } else if (q.highRisk) {
      badgeHtml = '<span class="detail-badge badge-highrisk"><span aria-hidden="true">🔥</span> ' + escapeHtml(t("badgeHighRisk")) + "</span>";
    } else if (q.missable) {
      badgeHtml = '<span class="detail-badge badge-missable"><span aria-hidden="true">⚠</span> ' + escapeHtml(t("badgeMissable")) + "</span>";
    } else if (q.category === "main") {
      badgeHtml = '<span class="detail-badge badge-main"><span aria-hidden="true">♛</span> ' + escapeHtml(t("badgeMain")) + "</span>";
    } else {
      badgeHtml = '<span class="detail-badge badge-side"><span aria-hidden="true">❖</span> ' + escapeHtml(t("badgeSide")) + "</span>";
    }

    var enTitleHtml = state.showEnglish && q.titleEn
      ? '<div class="detail-title-en">' + escapeHtml(q.titleEn) + "</div>"
      : "";

    var cutoffHtml = q.cutoffLabel
      ? '<div class="alert-callout alert-cutoff">' +
        '<div class="alert-icon" aria-hidden="true">⏳</div>' +
        '<div class="alert-body">' +
        '<div class="alert-heading">' + escapeHtml(t("headingCutoff")) + "</div>" +
        '<div class="alert-text">' + escapeHtml(q.cutoffLabel) + "</div>" +
        "</div>" +
        "</div>"
      : "";

    var missingPrereqs = (q.prereqIds || []).filter(function (pid) {
      return questById[pid] && !isChecked(pid);
    });
    var prereqHtml = "";
    if (!checked && missingPrereqs.length > 0) {
      var links = missingPrereqs
        .map(function (pid) {
          return (
            '<button type="button" class="prereq-jump-btn" data-jump-quest="' + escapeHtml(pid) + '">' +
            "↳ " + escapeHtml(questById[pid].titlePt) +
            "</button>"
          );
        })
        .join("");
      prereqHtml =
        '<div class="alert-callout alert-prereq">' +
        '<div class="alert-icon" aria-hidden="true">⛓</div>' +
        '<div class="alert-body">' +
        '<div class="alert-heading">' + escapeHtml(t("headingPrereq")) + "</div>" +
        '<div class="prereq-links-row">' + links + "</div>" +
        "</div>" +
        "</div>";
    }

    var prepareHtml = "";
    if (q.prepare && q.prepare.length > 0) {
      prepareHtml =
        '<section class="codex-card card-prepare">' +
        '<div class="detail-section-label"><span class="section-glyph" aria-hidden="true">◈</span> ' + escapeHtml(t("headingPrepare")) + "</div>" +
        '<ul class="detail-prepare-list">' +
        q.prepare.map(function (p) { return "<li>" + escapeHtml(p) + "</li>"; }).join("") +
        "</ul>" +
        "</section>";
    }

    var stepsHtml = "";
    if (q.steps && q.steps.length > 0) {
      var stepsHeading = q.guideStyle === "detailed" ? t("headingStepsDetailed") : t("headingStepsSimple");
      stepsHtml =
        '<section class="codex-card card-steps">' +
        '<div class="detail-section-label"><span class="section-glyph" aria-hidden="true">✦</span> ' + escapeHtml(stepsHeading) + "</div>" +
        '<ol class="detail-steps">' +
        q.steps.map(function (s, i) {
          return (
            "<li>" +
            '<span class="step-medallion" aria-hidden="true">' + (i + 1) + "</span>" +
            '<div class="step-text">' + escapeHtml(s) + "</div>" +
            "</li>"
          );
        }).join("") +
        "</ol>" +
        "</section>";
    }

    var pitfallsHtml = "";
    if (q.pitfalls && q.pitfalls.length > 0) {
      pitfallsHtml =
        '<section class="alert-callout alert-pitfalls">' +
        '<div class="alert-icon" aria-hidden="true">⚠</div>' +
        '<div class="alert-body">' +
        '<div class="alert-heading">' + escapeHtml(t("headingPitfalls")) + "</div>" +
        '<ul class="detail-pitfalls">' +
        q.pitfalls.map(function (pt) { return "<li>" + escapeHtml(pt) + "</li>"; }).join("") +
        "</ul>" +
        "</div>" +
        "</section>";
    }

    var itemsHtml = "";
    if (q.items && q.items.length > 0) {
      itemsHtml =
        '<section class="codex-side-card">' +
        '<div class="side-card-label"><span aria-hidden="true">◈</span> ' + escapeHtml(t("headingItems")) + "</div>" +
        '<div class="detail-items">' +
        q.items.map(function (it) {
          return '<span class="item-chip"><span class="chip-gem" aria-hidden="true">✦</span>' + escapeHtml(it) + "</span>";
        }).join("") +
        "</div>" +
        "</section>";
    }

    var noteText = state.notes[q.id] || "";
    var hasNote = noteText.trim().length > 0;
    var noteOpen = Boolean(ui.openNotes[q.id] || hasNote);

    var prevQuest = idx > 1 ? allQuests[idx - 2] : null;
    var nextQuest = idx < allQuests.length ? allQuests[idx] : null;

    var animClass = animateTransition ? " detail-animate" : "";

    content.innerHTML =
      '<div class="detail-shell' + animClass + '">' +
      // HERO HEADER CARD
      '<header class="detail-hero-card ' + (checked ? "is-quest-done" : "") + '">' +
      '<div class="detail-eyebrow">' +
      '<span class="eyebrow-crumb">' + escapeHtml(t("questWord")) + " <strong>" + String(idx).padStart(2, "0") + "</strong> " + escapeHtml(t("ofWord")) + " " + allQuests.length + " · " + escapeHtml(stage ? stage.shortLabel : "") + "</span>" +
      badgeHtml +
      "</div>" +
      '<div class="detail-hero-main">' +
      '<div class="detail-hero-titles">' +
      '<h1 class="detail-title">' + escapeHtml(q.titlePt) + "</h1>" +
      enTitleHtml +
      "</div>" +
      '<button type="button" class="btn-complete-toggle ' + (checked ? "is-done" : "") + '" data-toggle-detail-id="' + escapeHtml(q.id) + '">' +
      '<span class="btn-complete-icon" aria-hidden="true">' + (checked ? "✓" : "○") + "</span>" +
      "<span>" + escapeHtml(checked ? t("btnCompleted") : t("btnMarkComplete")) + "</span>" +
      "</button>" +
      "</div>" +
      "</header>" +

      // TWO-COLUMN INTERNAL GRID (stacks cleanly on narrow containers)
      '<div class="detail-grid">' +
      '<div class="detail-col-main">' +
      cutoffHtml +
      prereqHtml +
      prepareHtml +
      stepsHtml +
      pitfallsHtml +
      "</div>" +

      '<div class="detail-col-side">' +
      // METADATA CARD: WHERE TO START + WIKI
      '<section class="codex-side-card">' +
      '<div class="side-card-label"><span aria-hidden="true">❖</span> ' + escapeHtml(t("headingWhereToStart")) + "</div>" +
      '<p class="detail-giver-text">' + escapeHtml(q.giver) + "</p>" +
      (q.summary ? '<p class="detail-summary-hint">' + escapeHtml(q.summary) + "</p>" : "") +
      '<div class="side-card-divider"></div>' +
      '<a class="wiki-link" href="' + escapeHtml(q.wikiUrl) + '" target="_blank" rel="noopener noreferrer">' +
      "<span>" + escapeHtml(t("wikiLinkText")) + "</span>" +
      '<span aria-hidden="true">↗</span>' +
      "</a>" +
      "</section>" +

      itemsHtml +

      // PERSONAL NOTES CARD
      '<section class="codex-side-card card-journal">' +
      '<div class="journal-head">' +
      '<div class="side-card-label"><span aria-hidden="true">✎</span> ' + escapeHtml(t("headingJournal")) + "</div>" +
      '<button type="button" class="note-toggle-btn ' + (hasNote ? "has-note" : "") + '" data-note-toggle="' + escapeHtml(q.id) + '">' +
      escapeHtml(hasNote ? t("noteSavedLabel") : (noteOpen ? t("noteCloseLabel") : t("noteAddLabel"))) +
      "</button>" +
      "</div>" +
      (noteOpen
        ? ""
        : '<p class="journal-placeholder">' + escapeHtml(t("notePlaceholderHint")) + "</p>") +
      '<div class="detail-note-box ' + (noteOpen ? "" : "hidden") + '" id="detail-note-box">' +
      '<textarea class="quest-note-input" data-note-input="' + escapeHtml(q.id) + '" placeholder="' + escapeHtml(t("noteTextareaPlaceholder")) + '">' +
      escapeHtml(noteText) +
      "</textarea>" +
      "</div>" +
      "</section>" +
      "</div>" +
      "</div>" +

      // SEQUENTIAL FOOTER NAV
      '<nav class="detail-nav-row" aria-label="' + escapeHtml(t("seqNavAria")) + '">' +
      '<button type="button" class="btn-seq prev" ' + (prevQuest ? 'data-select-seq="' + escapeHtml(prevQuest.id) + '"' : "disabled") + ">" +
      '<span class="seq-dir">' + escapeHtml(t("seqPrevLabel")) + "</span>" +
      '<span class="seq-name">' + escapeHtml(prevQuest ? prevQuest.titlePt : t("seqStartFallback")) + "</span>" +
      "</button>" +
      '<button type="button" class="btn-seq next" ' + (nextQuest ? 'data-select-seq="' + escapeHtml(nextQuest.id) + '"' : "disabled") + ">" +
      '<span class="seq-dir">' + escapeHtml(t("seqNextLabel")) + "</span>" +
      '<span class="seq-name">' + escapeHtml(nextQuest ? nextQuest.titlePt : t("seqEndFallback")) + "</span>" +
      "</button>" +
      "</nav>" +
      "</div>";
  }

  function renderCrystals() {
    document.getElementById("pc-title").textContent = CAMPAIGN.portcrystals.title;
    document.getElementById("pc-intro").textContent = CAMPAIGN.portcrystals.intro;

    document.getElementById("portcrystals-container").innerHTML = portcrystalItems
      .map(function (pc) {
        var checked = isChecked(pc.id);
        var cls = ["crystal-row"];
        if (pc.missable) cls.push("is-missable");
        if (checked) cls.push("is-checked");

        var tag = pc.missable
          ? '<span class="quest-row-tag tag-missable"><span class="tag-glyph" aria-hidden="true">⚠</span>' + escapeHtml(t("tagMissable")) + "</span>"
          : '<span class="quest-row-tag tag-safe"><span class="tag-glyph" aria-hidden="true">❖</span>' + escapeHtml(t("tagSafe")) + "</span>";

        return (
          '<article class="' + cls.join(" ") + '">' +
          '<input type="checkbox" class="quest-checkbox" id="chk-' + escapeHtml(pc.id) + '" data-toggle-id="' + escapeHtml(pc.id) + '" ' + (checked ? "checked" : "") + ' aria-label="' + escapeHtml(t("checkboxAria")(pc.titlePt)) + '" />' +
          '<div class="crystal-body">' +
          '<div class="crystal-row-top">' +
          '<label for="chk-' + escapeHtml(pc.id) + '" class="crystal-row-title">' + escapeHtml(pc.titlePt) + "</label>" +
          tag +
          "</div>" +
          '<p class="crystal-desc">' + escapeHtml(pc.summary) + "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var fixedContainer = document.getElementById("fixed-crystals-container");
    if (fixedContainer && CAMPAIGN.portcrystals.fixedItems) {
      fixedContainer.innerHTML = CAMPAIGN.portcrystals.fixedItems
        .map(function (fx) {
          return (
            '<div class="fixed-crystal-row">' +
            '<div class="fixed-crystal-name"><span aria-hidden="true">🔮</span> ' + escapeHtml(fx.name) + "</div>" +
            '<p class="fixed-crystal-desc">' + escapeHtml(fx.desc) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function refreshAllDynamicViews(animateDetail) {
    updateHud();
    renderCampaignList();
    renderDetailPane(Boolean(animateDetail));
    renderCrystals();
  }

  function switchTab(tabName) {
    ui.activeTab = tabName;
    closeMobileDetail();

    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      var active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.getElementById("tab-campaign").classList.toggle("hidden", tabName !== "campaign");
    document.getElementById("tab-crystals").classList.toggle("hidden", tabName !== "crystals");
  }

  function setFilterMode(mode) {
    ui.filter = mode;
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-filter") === mode);
    });
    renderCampaignList();
  }

  function openMobileDetailIfNeeded() {
    if (window.innerWidth < 920) {
      ui.mobileDetailOpen = true;
      document.body.classList.add("mobile-detail-open");
      var pane = document.getElementById("detail-pane");
      if (pane) pane.scrollTop = 0;
    }
  }

  function closeMobileDetail() {
    ui.mobileDetailOpen = false;
    document.body.classList.remove("mobile-detail-open");
  }

  function selectQuest(qid, shouldOpenMobile) {
    if (!questById[qid]) return;
    var changed = ui.selectedQuestId !== qid;
    ui.selectedQuestId = qid;

    document.querySelectorAll(".quest-row.is-selected").forEach(function (el) {
      el.classList.remove("is-selected");
    });
    var row = document.getElementById("row-" + qid);
    if (row) row.classList.add("is-selected");

    renderDetailPane(changed);
    var pane = document.getElementById("detail-pane");
    if (pane) pane.scrollTop = 0;

    if (shouldOpenMobile) {
      openMobileDetailIfNeeded();
    }
  }

  function jumpToQuest(qid, shouldOpenMobile) {
    if (!questById[qid]) return;

    if (!matchesQuestFilter(questById[qid])) {
      ui.filter = "all";
      ui.search = "";
      document.getElementById("campaign-search").value = "";
      document.getElementById("campaign-search-clear").classList.add("hidden");
      document.querySelectorAll("[data-filter]").forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-filter") === "all");
      });
    }

    switchTab("campaign");
    ui.selectedQuestId = qid;
    renderCampaignList();
    renderDetailPane(true);

    var row = document.getElementById("row-" + qid);
    if (row) {
      row.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (shouldOpenMobile) {
      openMobileDetailIfNeeded();
    }
  }

  function exportProgress() {
    var payload = {
      app: "dd2-campaign-checklist-ptbr",
      version: 1,
      exportedAt: new Date().toISOString(),
      state: state
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = t("exportFilename")(dateStr);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleImportFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || ""));
        var incoming = parsed && parsed.state ? parsed.state : parsed;
        if (!incoming || typeof incoming.checked !== "object") {
          window.alert(t("importInvalidAlert"));
          return;
        }
        state.checked = incoming.checked || {};
        state.notes = incoming.notes && typeof incoming.notes === "object" ? incoming.notes : {};
        if (typeof incoming.showEnglish === "boolean") {
          state.showEnglish = incoming.showEnglish;
          document.getElementById("toggle-en-names").checked = state.showEnglish;
        }
        if (incoming.lang === "pt" || incoming.lang === "en") {
          state.lang = incoming.lang;
        }
        setLanguage(state.lang, false);
        ui.selectedQuestId = pickInitialQuestId();
        saveState(t("backupImportedPrefix") + " " + formatTime());
        refreshAllDynamicViews(true);
      } catch (err) {
        window.alert(t("importReadErrorAlert"));
      }
    };
    reader.readAsText(file, "UTF-8");
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"), true);
      });
    });

    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    var hudMissBtn = document.getElementById("btn-hud-missables");
    if (hudMissBtn) {
      hudMissBtn.addEventListener("click", function () {
        switchTab("campaign");
        var nextFilter = ui.filter === "missable" ? "all" : "missable";
        setFilterMode(nextFilter);
      });
    }

    document.getElementById("btn-detail-back").addEventListener("click", function () {
      closeMobileDetail();
    });

    var optBtn = document.getElementById("btn-options");
    var optMenu = document.getElementById("options-menu");
    optBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var hidden = optMenu.classList.toggle("hidden");
      optBtn.setAttribute("aria-expanded", hidden ? "false" : "true");
    });

    document.addEventListener("click", function (e) {
      if (!optMenu.classList.contains("hidden") && !e.target.closest(".options-wrap")) {
        optMenu.classList.add("hidden");
        optBtn.setAttribute("aria-expanded", "false");
      }
    });

    var introModal = document.getElementById("intro-modal");
    document.getElementById("opt-intro").addEventListener("click", function () {
      optMenu.classList.add("hidden");
      optBtn.setAttribute("aria-expanded", "false");
      introModal.classList.remove("hidden");
    });
    document.getElementById("btn-intro-close").addEventListener("click", function () {
      introModal.classList.add("hidden");
    });
    introModal.addEventListener("click", function (e) {
      if (e.target === introModal) introModal.classList.add("hidden");
    });

    document.addEventListener("change", function (e) {
      var target = e.target;
      if (target && target.matches && target.matches('input[type="checkbox"][data-toggle-id]')) {
        var id = target.getAttribute("data-toggle-id");
        toggleItemChecked(id, target.checked);
      }
    });

    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;

      if (target.matches && target.matches('input[type="checkbox"][data-toggle-id]')) {
        return;
      }

      var detailToggle = target.closest("[data-toggle-detail-id]");
      if (detailToggle) {
        toggleItemChecked(detailToggle.getAttribute("data-toggle-detail-id"));
        return;
      }

      var jumpBtn = target.closest("[data-jump-quest]");
      if (jumpBtn) {
        jumpToQuest(jumpBtn.getAttribute("data-jump-quest"), false);
        return;
      }

      var seqBtn = target.closest("[data-select-seq]");
      if (seqBtn) {
        var sqid = seqBtn.getAttribute("data-select-seq");
        selectQuest(sqid, false);
        var row = document.getElementById("row-" + sqid);
        if (row) row.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      var rowEl = target.closest("[data-select-quest]");
      if (rowEl) {
        selectQuest(rowEl.getAttribute("data-select-quest"), true);
        return;
      }

      var noteBtn = target.closest("[data-note-toggle]");
      if (noteBtn) {
        var nqid = noteBtn.getAttribute("data-note-toggle");
        var hasSaved = Boolean((state.notes[nqid] || "").trim());
        var currentlyOpen = Boolean(ui.openNotes[nqid] || hasSaved);
        if (hasSaved && !ui.openNotes[nqid]) {
          // Focus existing open textarea
          ui.openNotes[nqid] = true;
          var existingTa = document.querySelector("#detail-note-box textarea");
          if (existingTa) existingTa.focus();
          return;
        }
        ui.openNotes[nqid] = !currentlyOpen;
        renderDetailPane(false);
        if (ui.openNotes[nqid]) {
          var ta = document.querySelector("#detail-note-box textarea");
          if (ta) ta.focus();
        }
      }
    });

    document.addEventListener("input", function (e) {
      var target = e.target;
      if (!target || !target.matches || !target.matches("[data-note-input]")) return;
      var qid = target.getAttribute("data-note-input");
      var val = target.value;
      if (val.trim() === "") {
        delete state.notes[qid];
      } else {
        state.notes[qid] = val;
      }
      var toggleBtn = document.querySelector('[data-note-toggle="' + qid + '"]');
      if (toggleBtn) {
        var hasNote = val.trim().length > 0;
        toggleBtn.classList.toggle("has-note", hasNote);
        toggleBtn.textContent = hasNote ? t("noteSavedLabel") : t("noteCloseLabel");
      }
      renderCampaignList();
      clearTimeout(noteSaveTimer);
      noteSaveTimer = setTimeout(function () {
        saveState(t("noteSavedPrefix") + " " + formatTime());
      }, 250);
    });

    var cSearch = document.getElementById("campaign-search");
    var cClear = document.getElementById("campaign-search-clear");
    cSearch.addEventListener("input", function () {
      ui.search = cSearch.value;
      cClear.classList.toggle("hidden", ui.search === "");
      renderCampaignList();
    });
    cClear.addEventListener("click", function () {
      cSearch.value = "";
      ui.search = "";
      cClear.classList.add("hidden");
      renderCampaignList();
      cSearch.focus();
    });

    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFilterMode(btn.getAttribute("data-filter"));
      });
    });

    document.getElementById("btn-jump-current").addEventListener("click", function () {
      var targetId = pickInitialQuestId();
      if (targetId) jumpToQuest(targetId, false);
    });

    var enToggle = document.getElementById("toggle-en-names");
    enToggle.checked = state.showEnglish;
    enToggle.addEventListener("change", function () {
      state.showEnglish = enToggle.checked;
      saveState(t("savedPrefix") + " " + formatTime());
      refreshAllDynamicViews(false);
    });

    document.getElementById("btn-export").addEventListener("click", function () {
      optMenu.classList.add("hidden");
      optBtn.setAttribute("aria-expanded", "false");
      exportProgress();
    });

    var fileInput = document.getElementById("file-import");
    document.getElementById("btn-import").addEventListener("click", function () {
      optMenu.classList.add("hidden");
      optBtn.setAttribute("aria-expanded", "false");
      fileInput.value = "";
      fileInput.click();
    });
    fileInput.addEventListener("change", function () {
      if (fileInput.files && fileInput.files[0]) {
        handleImportFile(fileInput.files[0]);
      }
    });

    var resetModal = document.getElementById("reset-modal");
    document.getElementById("btn-reset").addEventListener("click", function () {
      optMenu.classList.add("hidden");
      optBtn.setAttribute("aria-expanded", "false");
      resetModal.classList.remove("hidden");
    });
    document.getElementById("btn-reset-cancel").addEventListener("click", function () {
      resetModal.classList.add("hidden");
    });
    resetModal.addEventListener("click", function (e) {
      if (e.target === resetModal) resetModal.classList.add("hidden");
    });

    document.getElementById("btn-reset-checks").addEventListener("click", function () {
      state.checked = {};
      ui.selectedQuestId = pickInitialQuestId();
      resetModal.classList.add("hidden");
      saveState(t("checksClearedPrefix") + " " + formatTime());
      refreshAllDynamicViews(true);
    });

    document.getElementById("btn-reset-all").addEventListener("click", function () {
      state.checked = {};
      state.notes = {};
      ui.openNotes = {};
      ui.selectedQuestId = pickInitialQuestId();
      resetModal.classList.add("hidden");
      saveState(t("resetDonePrefix") + " " + formatTime());
      refreshAllDynamicViews(true);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        optMenu.classList.add("hidden");
        optBtn.setAttribute("aria-expanded", "false");
        introModal.classList.add("hidden");
        resetModal.classList.add("hidden");
        closeMobileDetail();
      }
    });
  }

  // Boot
  loadState();
  var queryLang = readQueryLangOverride();
  if (queryLang) state.lang = queryLang;
  rebuildCampaignIndex();
  ui.selectedQuestId = pickInitialQuestId();
  applyStaticTranslations();
  renderIntroModalContent();
  bindEvents();
  refreshAllDynamicViews(false);

  if (!storageBlocked && state.lastSaved) {
    updateAutosaveIndicator(true, t("savedPrefix") + " " + formatTime(state.lastSaved));
  }
})();
