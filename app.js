(function () {
  "use strict";

  var STORAGE_KEY = "dd2_campaign_checklist_v1";

  var ICONS = {
    checkCircleFilled:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>' +
      "</svg>",
    circleOutline:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      "</svg>",
    warning:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>' +
      '<line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>' +
      "</svg>",
    hourglass:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 22h14"/><path d="M5 2h14"/>' +
      '<path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/>' +
      '<path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>' +
      "</svg>",
    arrowBack:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>' +
      "</svg>",
    arrowForward:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>' +
      "</svg>",
    externalLink:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>' +
      "</svg>",
    diamond:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20"/>' +
      "</svg>",
    bed:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>' +
      "</svg>",
    coin:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v10"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 2s2.5.5 2.5 2a2.5 2.5 0 0 1-5 0"/>' +
      "</svg>",
    scroll:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>' +
      "</svg>",
    eye:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>' +
      "</svg>",
    info:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>' +
      "</svg>"
  };

  var UI_I18N = {
    pt: {
      htmlLang: "pt-BR",
      pageTitle: "Dragon's Dogma 2 — Guia de Campanha",
      brandSub: "Guia de Campanha",
      navAria: "Navegação principal",
      tabCampaign: "Campanha",
      tabCrystals: "Cristais",
      autosaveTitle: "Salvamento automático no navegador",
      btnOptions: "Opções",
      sidebarProgressLabel: "Progresso da Campanha",
      searchPlaceholder: "Buscar missão, NPC ou região...",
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
      crystalsCollectedLabel: "Coletados",
      crystalsListTitle: "7 Portacristais Portáteis",
      crystalsFixedTitle: "Portacristais Fixos",
      crystalsFixedDesc: "Já existem no mapa — aproxime-se para ativar.",
      crystalsBestTitle: "Melhores Lugares para Posicionar",
      crystalsBestDesc: "Priorize pontos distantes sem viagem de carroça.",

      optionsEyebrow: "Configurações & Guia",
      optionsTitle: "Opções e Regras do Guia",
      optionsBack: "Voltar ao guia",
      optionsRulesTitle: "Regras Essenciais (Sem Spoilers)",
      optionsPrefsTitle: "Preferências e Backup",
      optAltTitles: "Mostrar nomes em inglês (EN)",
      optAltTitlesDesc: "Exibe o título original em inglês abaixo do nome em português.",
      optExport: "Exportar progresso (JSON)",
      optImport: "Importar progresso (JSON)",
      optReset: "Resetar progresso",
      resetTitle: "Resetar progresso",
      resetSubDesc: "Reinicie suas marcações para uma nova campanha (New Game+).",
      resetDesc: "Escolha se deseja apenas desmarcar as caixas (mantendo seus dados salvos) ou apagar tudo.",
      resetChecks: "Desmarcar caixas (manter dados)",
      resetAll: "Apagar tudo",
      resetCancel: "Cancelar",

      savedDefault: "Salvo",
      savedPrefix: "Salvo",
      backupImportedPrefix: "Backup importado",
      checksClearedPrefix: "Caixas desmarcadas",
      resetDonePrefix: "Resetado",
      storageBlocked: "Armazenamento bloqueado",
      saveError: "Erro ao salvar",

      crystalsFound: function (pct, done, total) {
        return pct + "% · " + done + " de " + total;
      },

      tagTimed: "Prazo Real",
      tagMissable: "Perdível",
      tagSafe: "Permanente",

      checkboxAria: function (title) { return "Marcar " + title; },
      emptyFilter: "Nenhuma missão encontrada com esse filtro ou busca.",
      emptySelect: "Selecione uma missão na lista ao lado.",

      checkpointSafe: "Seguro avançar",
      checkpointMissing: function (pending, total) {
        return "Faltam " + pending + " de " + total + " missões perdíveis pendentes antes deste marco.";
      },

      questWord: "Missão",
      ofWord: "de",
      headingCutoff: "Prazo / Ponto de Corte",
      headingPrereq: "Pré-requisito pendente",
      headingPrepare: "Prepare antes de ir",
      headingStepsDetailed: "Passo a passo",
      headingStepsSimple: "Roteiro pelo mapa",
      headingPitfalls: "Atenção / Como não falhar",
      headingDetails: "Detalhes da Missão",
      metaRegionLabel: "Região / Ato",
      metaContactLabel: "Contato / Onde iniciar",
      metaRewardsLabel: "Itens & Recompensas",
      metaRewardsEmpty: "Progresso de história e recompensas padrão da missão.",
      wikiLinkText: "Consultar na Wiki",

      btnCompleted: "Missão concluída",
      btnMarkComplete: "Marcar concluída",
      seqNavAria: "Navegação entre missões",
      seqPrevLabel: "Missão anterior",
      seqNextLabel: "Próxima missão",

      exportFilename: function (dateStr) { return "dd2-checklist-progresso-" + dateStr + ".json"; },
      importInvalidAlert: "Arquivo JSON inválido ou incompatível.",
      importReadErrorAlert: "Não foi possível ler o arquivo JSON selecionado."
    },

    en: {
      htmlLang: "en",
      pageTitle: "Dragon's Dogma 2 — Campaign Guide",
      brandSub: "Campaign Guide",
      navAria: "Primary navigation",
      tabCampaign: "Campaign",
      tabCrystals: "Portcrystals",
      autosaveTitle: "Automatic browser save",
      btnOptions: "Options",
      sidebarProgressLabel: "Campaign Progress",
      searchPlaceholder: "Search quest, NPC, or region...",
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
      crystalsCollectedLabel: "Collected",
      crystalsListTitle: "7 Portable Portcrystals",
      crystalsFixedTitle: "Fixed Portcrystals",
      crystalsFixedDesc: "Already on the map — just get close to activate.",
      crystalsBestTitle: "Best Placement Spots",
      crystalsBestDesc: "Prioritize distant locations without oxcart routes.",

      optionsEyebrow: "Settings & Guide",
      optionsTitle: "Options & Guide Rules",
      optionsBack: "Back to guide",
      optionsRulesTitle: "Essential Rules (Spoiler-Free)",
      optionsPrefsTitle: "Preferences & Backup",
      optAltTitles: "Show Portuguese titles (PT-BR)",
      optAltTitlesDesc: "Displays the Portuguese title alongside the English quest title.",
      optExport: "Export progress (JSON)",
      optImport: "Import progress (JSON)",
      optReset: "Reset progress",
      resetTitle: "Reset progress",
      resetSubDesc: "Clear your checkmarks for a new run (New Game+).",
      resetDesc: "Choose whether to clear only the checkboxes (keeping saved data) or erase everything.",
      resetChecks: "Uncheck boxes (keep data)",
      resetAll: "Erase everything",
      resetCancel: "Cancel",

      savedDefault: "Saved",
      savedPrefix: "Saved",
      backupImportedPrefix: "Backup imported",
      checksClearedPrefix: "Checkboxes cleared",
      resetDonePrefix: "Reset",
      storageBlocked: "Storage blocked",
      saveError: "Save error",

      crystalsFound: function (pct, done, total) {
        return pct + "% · " + done + " of " + total;
      },

      tagTimed: "Timed",
      tagMissable: "Missable",
      tagSafe: "Permanent",

      checkboxAria: function (title) { return "Toggle " + title; },
      emptyFilter: "No quests match this filter or search.",
      emptySelect: "Select a quest from the list.",

      checkpointSafe: "Safe to proceed",
      checkpointMissing: function (pending, total) {
        return pending + " of " + total + " missable quests pending before this cutoff.";
      },

      questWord: "Quest",
      ofWord: "of",
      headingCutoff: "Deadline / Cutoff",
      headingPrereq: "Pending Prerequisite",
      headingPrepare: "Prepare Before Going",
      headingStepsDetailed: "Step-by-Step",
      headingStepsSimple: "Map Walkthrough",
      headingPitfalls: "Warning / How Not to Fail",
      headingDetails: "Quest Details",
      metaRegionLabel: "Region / Act",
      metaContactLabel: "Contact / Where to Start",
      metaRewardsLabel: "Key Items & Rewards",
      metaRewardsEmpty: "Story progression and standard quest rewards.",
      wikiLinkText: "Open Wiki",

      btnCompleted: "Quest completed",
      btnMarkComplete: "Mark completed",
      seqNavAria: "Quest navigation",
      seqPrevLabel: "Previous quest",
      seqNextLabel: "Next quest",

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
  var portcrystalItems = [];

  // Ephemeral UI state
  var ui = {
    activeTab: "campaign",
    lastMainTab: "campaign",
    selectedQuestId: null,
    filter: "all",
    search: "",
    mobileDetailOpen: false
  };

  var storageBlocked = false;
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

  function readQueryParams() {
    var result = { lang: null, tab: null };
    try {
      if (!window.location || !window.location.search) return result;
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get("lang");
      if (qLang === "en" || qLang === "pt") result.lang = qLang;
      var qTab = params.get("tab");
      if (qTab === "campaign" || qTab === "crystals" || qTab === "options") result.tab = qTab;
    } catch (err) {
      // Ignore environments without URLSearchParams
    }
    return result;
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
    var textEl = document.getElementById("autosave-text");
    if (!statusEl || !textEl) return;
    textEl.textContent = text;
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
      var textEl = document.getElementById("autosave-text");
      if (textEl) {
        textEl.textContent = state.lastSaved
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
    renderRulesContent();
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
    var totalPct = calcPercent(totalDone, allQuests.length);
    var pcDone = portcrystalItems.filter(function (p) { return isChecked(p.id); }).length;
    var pcPct = calcPercent(pcDone, portcrystalItems.length);

    document.getElementById("nav-campaign-count").textContent = totalDone + "/" + allQuests.length;
    document.getElementById("nav-crystals-count").textContent = pcDone + "/" + portcrystalItems.length;

    document.getElementById("sidebar-progress-text").textContent = totalPct + "% · " + totalDone + "/" + allQuests.length;
    setBarWidth("bar-campaign-fill", totalPct);
    var sbProg = document.getElementById("sidebar-progressbar");
    if (sbProg) sbProg.setAttribute("aria-valuenow", String(totalPct));

    document.getElementById("pc-progress-text").textContent = t("crystalsFound")(pcPct, pcDone, portcrystalItems.length);
    setBarWidth("bar-pc-page-fill", pcPct);
    var pcProg = document.getElementById("pc-progressbar");
    if (pcProg) pcProg.setAttribute("aria-valuenow", String(pcPct));
  }

  function getRuleAppearance(idx) {
    if (idx === 0) return { cls: "", icon: ICONS.coin };
    if (idx === 1) return { cls: "is-amber", icon: ICONS.hourglass };
    if (idx === 2) return { cls: "", icon: ICONS.bed };
    if (idx === 3) return { cls: "", icon: ICONS.scroll };
    if (idx === 4) return { cls: "is-crimson", icon: ICONS.eye };
    return { cls: "", icon: ICONS.info };
  }

  function renderRulesContent() {
    var container = document.getElementById("intro-content");
    if (!container) return;
    container.innerHTML = CAMPAIGN.intro.cards
      .map(function (c, idx) {
        var meta = getRuleAppearance(idx);
        return (
          '<article class="rule-card ' + meta.cls + '">' +
          '<span class="rule-icon">' + meta.icon + "</span>" +
          '<div class="rule-copy">' +
          '<span class="rule-title">' + escapeHtml(c.heading) + "</span>" +
          '<p class="rule-desc">' + escapeHtml(c.body) + "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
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
          (q.items || []).join(" ")
        ].join(" ")
      );
      if (haystack.indexOf(needle) === -1) return false;
    }
    return true;
  }

  function buildQuestRowHtml(q) {
    var checked = isChecked(q.id);
    var isSelected = ui.selectedQuestId === q.id;
    var classes = ["quest-row"];
    if (checked) classes.push("is-checked");
    if (isSelected) classes.push("is-selected");

    var num = String(questIndexById[q.id]).padStart(2, "0");

    // Maximum 1 discreet state pill when critical (Timed or Missable)
    var tagHtml = "";
    if (q.timed) {
      tagHtml = '<span class="badge-pill badge-timed">' + escapeHtml(t("tagTimed")) + "</span>";
    } else if (q.missable || q.highRisk) {
      tagHtml = '<span class="badge-pill badge-missable">' + escapeHtml(t("tagMissable")) + "</span>";
    }

    var enPart = state.showEnglish && q.titleEn
      ? '<span class="quest-row-en">' + escapeHtml(q.titleEn) + "</span>"
      : "";

    return (
      '<div class="' + classes.join(" ") + '" id="row-' + escapeHtml(q.id) + '" data-select-quest="' + escapeHtml(q.id) + '">' +
      '<div class="quest-row-top">' +
      '<div class="quest-row-left">' +
      '<button type="button" class="quest-check-btn" id="chk-' + escapeHtml(q.id) + '" data-toggle-id="' + escapeHtml(q.id) + '" aria-pressed="' + (checked ? "true" : "false") + '" aria-label="' + escapeHtml(t("checkboxAria")(q.titlePt)) + '">' +
      (checked ? ICONS.checkCircleFilled : ICONS.circleOutline) +
      "</button>" +
      '<div class="quest-row-title-block">' +
      '<span class="quest-row-title">' + num + " · " + escapeHtml(q.titlePt) + "</span>" +
      enPart +
      "</div>" +
      "</div>" +
      tagHtml +
      "</div>" +
      '<div class="quest-row-sub">' + escapeHtml(q.shortGiver || q.giver) + "</div>" +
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
        '<article class="checkpoint-inline is-safe" id="' + escapeHtml(w.id) + '">' +
        '<div class="checkpoint-inline-head">' +
        '<h4 class="checkpoint-inline-title">' + escapeHtml(w.title) + "</h4>" +
        '<span class="checkpoint-safe-icon">' + ICONS.checkCircleFilled + "</span>" +
        "</div>" +
        '<p class="checkpoint-inline-body">' + escapeHtml(t("checkpointSafe")) + "</p>" +
        "</article>"
      );
    }

    var countText = hasGuards
      ? t("checkpointMissing")(pendingGuards.length, guards.length)
      : w.body;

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
      '<article class="checkpoint-inline" id="' + escapeHtml(w.id) + '">' +
      '<div class="checkpoint-inline-head">' +
      '<h4 class="checkpoint-inline-title">' + escapeHtml(w.title) + "</h4>" +
      '<span class="checkpoint-warn-icon">' + ICONS.warning + "</span>" +
      "</div>" +
      '<p class="checkpoint-inline-body">' + escapeHtml(countText) + "</p>" +
      linksHtml +
      "</article>"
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

      var visibleEntries = stage.entries.filter(function (entry) {
        if (entry.type === "quest") return matchesQuestFilter(entry);
        return !isFiltered;
      });

      if (visibleEntries.length === 0) return;

      htmlParts.push(
        '<div class="chapter-divider" data-stage-id="' + escapeHtml(stage.id) + '">' +
        '<span class="chapter-title">' + escapeHtml(stage.shortLabel || stage.title) + "</span>" +
        '<span class="chapter-count">' + stageDone + "/" + stageQuests.length + "</span>" +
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

    var stateBadgeHtml = "";
    if (q.timed) {
      stateBadgeHtml = '<span class="badge-pill badge-timed">' + escapeHtml(t("tagTimed")) + "</span>";
    } else if (q.missable || q.highRisk) {
      stateBadgeHtml = '<span class="badge-pill badge-missable">' + escapeHtml(t("tagMissable")) + "</span>";
    }

    var subtitleParts = [];
    if (state.showEnglish && q.titleEn) subtitleParts.push(q.titleEn);
    if (q.shortGiver) subtitleParts.push(q.shortGiver);
    var subtitleHtml = subtitleParts.length > 0
      ? '<p class="detail-subtitle">' + escapeHtml(subtitleParts.join(" · ")) + "</p>"
      : "";

    var cutoffHtml = q.cutoffLabel
      ? '<div class="detail-callout">' +
        '<span class="callout-icon">' + ICONS.hourglass + "</span>" +
        '<div class="callout-body">' +
        '<span class="callout-title">' + escapeHtml(t("headingCutoff")) + "</span>" +
        '<p class="callout-text">' + escapeHtml(q.cutoffLabel) + "</p>" +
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
        '<div class="detail-callout is-prereq">' +
        '<span class="callout-icon">' + ICONS.info + "</span>" +
        '<div class="callout-body">' +
        '<span class="callout-title">' + escapeHtml(t("headingPrereq")) + "</span>" +
        '<div class="prereq-links-row">' + links + "</div>" +
        "</div>" +
        "</div>";
    }

    var prepareHtml = "";
    if (q.prepare && q.prepare.length > 0) {
      prepareHtml =
        '<div class="prepare-strip">' +
        '<span class="prepare-label">' + escapeHtml(t("headingPrepare")) + "</span>" +
        '<div class="prepare-items">' +
        q.prepare.map(function (p) {
          return (
            '<span class="prepare-item">' +
            '<span class="prepare-dot" aria-hidden="true">' + ICONS.diamond + "</span>" +
            "<span>" + escapeHtml(p) + "</span>" +
            "</span>"
          );
        }).join("") +
        "</div>" +
        "</div>";
    }

    var stepsHtml = "";
    if (q.steps && q.steps.length > 0) {
      var stepsHeading = q.guideStyle === "detailed" ? t("headingStepsDetailed") : t("headingStepsSimple");
      stepsHtml =
        '<section class="steps-section">' +
        '<h2 class="section-heading">' + escapeHtml(stepsHeading) + "</h2>" +
        '<ol class="detail-steps">' +
        q.steps.map(function (s, i) {
          return (
            "<li>" +
            '<span class="step-badge" aria-hidden="true">' + (i + 1) + "</span>" +
            '<p class="step-text">' + escapeHtml(s) + "</p>" +
            "</li>"
          );
        }).join("") +
        "</ol>" +
        "</section>";
    }

    var pitfallsHtml = "";
    if (q.pitfalls && q.pitfalls.length > 0) {
      pitfallsHtml =
        '<div class="detail-callout is-pitfall">' +
        '<span class="callout-icon">' + ICONS.warning + "</span>" +
        '<div class="callout-body">' +
        '<span class="callout-title">' + escapeHtml(t("headingPitfalls")) + "</span>" +
        '<ul class="callout-list">' +
        q.pitfalls.map(function (pt) { return "<li>" + escapeHtml(pt) + "</li>"; }).join("") +
        "</ul>" +
        "</div>" +
        "</div>";
    }

    var rewardsHtml = "";
    if (q.items && q.items.length > 0) {
      rewardsHtml =
        '<div class="meta-rewards-list">' +
        q.items.map(function (it) {
          return '<span class="meta-reward-highlight">✦ ' + escapeHtml(it) + "</span>";
        }).join("") +
        "</div>";
    } else {
      rewardsHtml = '<span class="meta-sub">' + escapeHtml(q.summary || t("metaRewardsEmpty")) + "</span>";
    }

    var prevQuest = idx > 1 ? allQuests[idx - 2] : null;
    var nextQuest = idx < allQuests.length ? allQuests[idx] : null;
    var animClass = animateTransition ? " detail-animate" : "";

    content.innerHTML =
      '<div class="detail-shell' + animClass + '">' +
      // Clean Header
      '<header class="detail-hero">' +
      '<div class="detail-eyebrow-row">' +
      '<span class="detail-eyebrow">' + escapeHtml((stage ? stage.shortLabel + " · " : "") + t("questWord") + " " + String(idx).padStart(2, "0") + " " + t("ofWord") + " " + allQuests.length) + "</span>" +
      stateBadgeHtml +
      "</div>" +
      '<h1 class="detail-title">' + escapeHtml(q.titlePt) + "</h1>" +
      subtitleHtml +
      "</header>" +

      cutoffHtml +
      prereqHtml +
      prepareHtml +
      stepsHtml +
      pitfallsHtml +

      // Quest Details & Rewards (replaces Personal Notes)
      '<section class="details-section">' +
      '<h2 class="section-heading">' + escapeHtml(t("headingDetails")) + "</h2>" +
      '<div class="details-grid">' +
      '<div class="detail-meta-card">' +
      '<span class="meta-label">' + escapeHtml(t("metaRegionLabel")) + "</span>" +
      '<span class="meta-value">' + escapeHtml(stage ? stage.shortLabel : "") + "</span>" +
      '<span class="meta-sub">' + escapeHtml(q.shortGiver || "") + "</span>" +
      '<a class="wiki-inline-link" href="' + escapeHtml(q.wikiUrl) + '" target="_blank" rel="noopener noreferrer">' +
      "<span>" + escapeHtml(t("wikiLinkText")) + "</span>" +
      ICONS.externalLink +
      "</a>" +
      "</div>" +

      '<div class="detail-meta-card">' +
      '<span class="meta-label">' + escapeHtml(t("metaContactLabel")) + "</span>" +
      '<span class="meta-value">' + escapeHtml(q.giver) + "</span>" +
      (q.summary ? '<span class="meta-sub">' + escapeHtml(q.summary) + "</span>" : "") +
      "</div>" +

      '<div class="detail-meta-card">' +
      '<span class="meta-label">' + escapeHtml(t("metaRewardsLabel")) + "</span>" +
      rewardsHtml +
      "</div>" +
      "</div>" +
      "</section>" +

      // Bottom Quest Actions Bar
      '<nav class="detail-actions-bar" aria-label="' + escapeHtml(t("seqNavAria")) + '">' +
      '<button type="button" class="btn-seq prev" ' + (prevQuest ? 'data-select-seq="' + escapeHtml(prevQuest.id) + '"' : "disabled") + ">" +
      ICONS.arrowBack +
      "<span>" + escapeHtml(t("seqPrevLabel")) + "</span>" +
      "</button>" +

      '<button type="button" class="btn-complete-primary ' + (checked ? "is-done" : "") + '" data-toggle-detail-id="' + escapeHtml(q.id) + '">' +
      ICONS.checkCircleFilled +
      "<span>" + escapeHtml(checked ? t("btnCompleted") : t("btnMarkComplete")) + "</span>" +
      "</button>" +

      '<button type="button" class="btn-seq next" ' + (nextQuest ? 'data-select-seq="' + escapeHtml(nextQuest.id) + '"' : "disabled") + ">" +
      "<span>" + escapeHtml(t("seqNextLabel")) + "</span>" +
      ICONS.arrowForward +
      "</button>" +
      "</nav>" +
      "</div>";
  }

  function renderCrystals() {
    document.getElementById("pc-title").textContent = CAMPAIGN.portcrystals.title;
    document.getElementById("pc-intro").textContent = CAMPAIGN.portcrystals.intro;

    document.getElementById("portcrystals-container").innerHTML = portcrystalItems
      .map(function (pc, idx) {
        var checked = isChecked(pc.id);
        var cls = ["crystal-card"];
        if (checked) cls.push("is-checked");
        if (idx === portcrystalItems.length - 1 && portcrystalItems.length % 2 === 1) {
          cls.push("is-span-full");
        }

        var tag = pc.missable
          ? '<span class="badge-pill badge-missable">' + escapeHtml(t("tagMissable")) + "</span>"
          : "";

        return (
          '<button type="button" class="' + cls.join(" ") + '" id="chk-' + escapeHtml(pc.id) + '" data-toggle-id="' + escapeHtml(pc.id) + '" aria-pressed="' + (checked ? "true" : "false") + '" aria-label="' + escapeHtml(t("checkboxAria")(pc.titlePt)) + '">' +
          '<div class="crystal-card-left">' +
          '<span class="crystal-check-icon">' + (checked ? ICONS.checkCircleFilled : ICONS.circleOutline) + "</span>" +
          '<div class="crystal-card-copy">' +
          '<span class="crystal-card-title">' + escapeHtml(pc.titlePt) + "</span>" +
          '<span class="crystal-card-desc">' + escapeHtml(pc.summary) + "</span>" +
          "</div>" +
          "</div>" +
          tag +
          "</button>"
        );
      })
      .join("");

    var fixedAll = CAMPAIGN.portcrystals.fixedItems || [];
    var fixedLocations = fixedAll.slice(0, 7);
    var placementPriorities = fixedAll.slice(7);

    var fixedEl = document.getElementById("fixed-crystals-list");
    if (fixedEl) {
      fixedEl.innerHTML =
        '<ul class="crystals-compact-list">' +
        fixedLocations
          .map(function (fx, idx) {
            var accentCls = idx === fixedLocations.length - 1 ? " is-accent" : "";
            return (
              '<li class="crystals-compact-item' + accentCls + '">' +
              '<strong class="crystals-item-key">' + escapeHtml(fx.name) + "</strong>" +
              '<span class="crystals-item-val"> — ' + escapeHtml(fx.desc) + "</span>" +
              "</li>"
            );
          })
          .join("") +
        "</ul>";
    }

    var placeEl = document.getElementById("placement-priorities-list");
    if (placeEl) {
      placeEl.innerHTML =
        '<ul class="crystals-compact-list">' +
        placementPriorities
          .map(function (fx) {
            return (
              '<li class="crystals-compact-item">' +
              '<strong class="crystals-item-key">' + escapeHtml(fx.name) + "</strong>" +
              '<span class="crystals-item-val"> — ' + escapeHtml(fx.desc) + "</span>" +
              "</li>"
            );
          })
          .join("") +
        "</ul>";
    }
  }

  function refreshAllDynamicViews(animateDetail) {
    updateHud();
    renderCampaignList();
    renderDetailPane(Boolean(animateDetail));
    renderCrystals();
  }

  function switchTab(tabName) {
    if (tabName === "campaign" || tabName === "crystals") {
      ui.lastMainTab = tabName;
    }
    ui.activeTab = tabName;
    closeMobileDetail();

    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      var active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    var optBtn = document.getElementById("btn-options");
    if (optBtn) {
      var isOpt = tabName === "options";
      optBtn.classList.toggle("active", isOpt);
      optBtn.setAttribute("aria-expanded", isOpt ? "true" : "false");
    }

    document.getElementById("tab-campaign").classList.toggle("hidden", tabName !== "campaign");
    document.getElementById("tab-crystals").classList.toggle("hidden", tabName !== "crystals");
    document.getElementById("tab-options").classList.toggle("hidden", tabName !== "options");
  }

  function setFilterMode(mode) {
    ui.filter = mode;
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      var active = b.getAttribute("data-filter") === mode;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderCampaignList();
  }

  function openMobileDetailIfNeeded() {
    if (window.innerWidth < 960) {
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
      setFilterMode("all");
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

  function setupDialogFallback(dialog) {
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    var pressedOutside = false;
    function isOutside(e) {
      var r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    }
    dialog.addEventListener("pointerdown", function (e) {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", function (e) {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    });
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

    document.getElementById("btn-options").addEventListener("click", function () {
      if (ui.activeTab === "options") {
        switchTab(ui.lastMainTab || "campaign");
      } else {
        switchTab("options");
      }
    });

    document.getElementById("btn-options-back").addEventListener("click", function () {
      switchTab(ui.lastMainTab || "campaign");
    });

    document.getElementById("btn-detail-back").addEventListener("click", function () {
      closeMobileDetail();
    });

    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;

      var toggleBtn = target.closest("[data-toggle-id]");
      if (toggleBtn) {
        e.stopPropagation();
        toggleItemChecked(toggleBtn.getAttribute("data-toggle-id"));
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
      }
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
      exportProgress();
    });

    var fileInput = document.getElementById("file-import");
    document.getElementById("btn-import").addEventListener("click", function () {
      fileInput.value = "";
      fileInput.click();
    });
    fileInput.addEventListener("change", function () {
      if (fileInput.files && fileInput.files[0]) {
        handleImportFile(fileInput.files[0]);
      }
    });

    var resetModal = document.getElementById("reset-modal");
    setupDialogFallback(resetModal);

    document.getElementById("btn-reset").addEventListener("click", function () {
      if (typeof resetModal.showModal === "function") {
        resetModal.showModal();
      } else {
        resetModal.setAttribute("open", "");
      }
    });

    function closeResetModal() {
      if (typeof resetModal.close === "function" && resetModal.open) {
        resetModal.close();
      } else {
        resetModal.removeAttribute("open");
      }
    }

    document.getElementById("btn-reset-cancel").addEventListener("click", closeResetModal);

    document.getElementById("btn-reset-checks").addEventListener("click", function () {
      state.checked = {};
      ui.selectedQuestId = pickInitialQuestId();
      closeResetModal();
      saveState(t("checksClearedPrefix") + " " + formatTime());
      refreshAllDynamicViews(true);
    });

    document.getElementById("btn-reset-all").addEventListener("click", function () {
      state.checked = {};
      state.notes = {};
      ui.selectedQuestId = pickInitialQuestId();
      closeResetModal();
      saveState(t("resetDonePrefix") + " " + formatTime());
      refreshAllDynamicViews(true);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && ui.mobileDetailOpen) {
        closeMobileDetail();
      }
    });
  }

  // Boot
  loadState();
  var qp = readQueryParams();
  if (qp.lang) state.lang = qp.lang;
  rebuildCampaignIndex();
  ui.selectedQuestId = pickInitialQuestId();
  applyStaticTranslations();
  renderRulesContent();
  bindEvents();
  refreshAllDynamicViews(false);

  if (qp.tab) {
    switchTab(qp.tab);
  }

  if (!storageBlocked && state.lastSaved) {
    updateAutosaveIndicator(true, t("savedPrefix") + " " + formatTime(state.lastSaved));
  }
})();
