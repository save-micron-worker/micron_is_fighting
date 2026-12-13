(function () {
  "use strict";

  const state = {
    view: "country",
    search: "",
    region: "all",
    category: "all",
    status: "all",
    sortBy: "ongoing-then-days",
    expandedIds: new Set(["united-states", "taiwan"])
  };

  const TAIWAN_STRIKE_START_MS = Date.parse("2026-12-07T10:00:00+08:00");

  const els = {
    liveClock: document.getElementById("hs-live-clock"),
    liveBreakdown: document.getElementById("hs-live-breakdown"),
    methodology: document.getElementById("hs-methodology"),
    kpiOngoing: document.getElementById("hs-kpi-ongoing"),
    kpiCountries: document.getElementById("hs-kpi-countries"),
    kpiLongest: document.getElementById("hs-kpi-longest"),
    kpiRegions: document.getElementById("hs-kpi-regions"),
    regionBars: document.getElementById("hs-region-bars"),
    catBreakdown: document.getElementById("hs-cat-breakdown"),
    searchInput: document.getElementById("hs-search"),
    filterRegion: document.getElementById("hs-filter-region"),
    filterCategory: document.getElementById("hs-filter-category"),
    filterStatus: document.getElementById("hs-filter-status"),
    sortBy: document.getElementById("hs-sort"),
    resetBtn: document.getElementById("hs-reset"),
    resultsMeta: document.getElementById("hs-results-meta"),
    countryView: document.getElementById("hs-country-view"),
    regionView: document.getElementById("hs-region-view"),
    tbody: document.getElementById("hs-tbody"),
    watchlist: document.getElementById("hs-watchlist"),
    excluded: document.getElementById("hs-excluded"),
    viewTabs: document.querySelectorAll(".hs-view-tab")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function formatTaiwanElapsed() {
    const diffSec = Math.max(0, Math.floor((Date.now() - TAIWAN_STRIKE_START_MS) / 1000));
    const totalHours = Math.floor(diffSec / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    const days = Math.floor(totalHours / 24);
    const remHours = totalHours % 24;
    const dayNumber = days + 1;
    const clockStr = `${totalHours}:${pad2(mins)}:${pad2(secs)}`;
    const breakdownStr = `第 ${dayNumber} 天（已連續 ${days} 天 ${remHours} 小時 ${pad2(mins)} 分 ${pad2(secs)} 秒）`;
    return { clockStr, breakdownStr, dayNumber };
  }

  function updateLiveTimers() {
    if (typeof window.updateTaiwanHungerClock === "function") {
      window.updateTaiwanHungerClock();
      return;
    }
    const { clockStr, breakdownStr, dayNumber } = formatTaiwanElapsed();
    if (els.liveClock) els.liveClock.textContent = clockStr;
    if (els.liveBreakdown) els.liveBreakdown.textContent = breakdownStr;
    const inlineClock = document.getElementById("hs-tw-inline-clock");
    if (inlineClock) {
      inlineClock.textContent = `第 ${dayNumber} 天 · ${clockStr}`;
    }
  }

  function statusClass(item) {
    if (item.isOngoing) return "hs-pill-ongoing";
    if (item.status.includes("待查")) return "hs-pill-intermittent";
    return "hs-pill-concluded";
  }

  function initStatic() {
    els.methodology.textContent = HS_META.methodologySummary;

    const ongoingCount = HS_COUNTRIES.filter((c) => c.isOngoing).length;
    const regions = [...new Set(HS_COUNTRIES.map((c) => c.region))];
    const categories = [...new Set(HS_COUNTRIES.map((c) => c.category))];
    const longest = Math.max(...HS_COUNTRIES.map((c) => c.continuousDays));

    els.kpiOngoing.textContent = `${ongoingCount} 國進行中`;
    els.kpiCountries.textContent = `${HS_COUNTRIES.length} 國`;
    els.kpiLongest.textContent = `約 ${longest} 天`;
    els.kpiRegions.textContent = `${regions.length} 區`;

    regions.forEach((r) => {
      const opt = document.createElement("option");
      opt.value = r;
      opt.textContent = r;
      els.filterRegion.appendChild(opt);
    });

    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      els.filterCategory.appendChild(opt);
    });

    els.watchlist.innerHTML = HS_WATCHLIST.map(
      (item) => `
      <li>
        <strong>${escapeHtml(item.area)}<span class="hs-tag-inline">${escapeHtml(item.reason)}</span></strong>
        ${escapeHtml(item.details)}
      </li>`
    ).join("");

    els.excluded.innerHTML = HS_EXCLUDED.map(
      (item) => `
      <li>
        <strong>${escapeHtml(item.label)}</strong>
        ${escapeHtml(item.reason)}
      </li>`
    ).join("");
  }

  function getRegionalAggregation(list) {
    const map = new Map();
    list.forEach((item) => {
      if (!map.has(item.region)) {
        map.set(item.region, {
          region: item.region,
          countries: [],
          ongoingCount: 0,
          maxOngoingDays: 0,
          maxDays: 0
        });
      }
      const entry = map.get(item.region);
      entry.countries.push(item);
      if (item.isOngoing) {
        entry.ongoingCount += 1;
        if (item.continuousDays > entry.maxOngoingDays) entry.maxOngoingDays = item.continuousDays;
      }
      if (item.continuousDays > entry.maxDays) entry.maxDays = item.continuousDays;
    });

    // Rank regions by: 1) has ongoing strikes first (most ongoing / longest ongoing), 2) longest continuous days
    return [...map.values()].sort(
      (a, b) =>
        (b.ongoingCount > 0 ? 1 : 0) - (a.ongoingCount > 0 ? 1 : 0) ||
        b.maxOngoingDays - a.maxOngoingDays ||
        b.maxDays - a.maxDays ||
        b.countries.length - a.countries.length
    );
  }

  function renderOverview() {
    const regions = getRegionalAggregation(HS_COUNTRIES);
    const maxCountries = Math.max(...regions.map((r) => r.countries.length), 1);

    els.regionBars.innerHTML = regions
      .map((r) => {
        const pct = Math.max(14, Math.round((r.countries.length / maxCountries) * 100));
        const active = state.region === r.region ? "is-active" : "";
        const ongoingTag = r.ongoingCount > 0 ? ` · ${r.ongoingCount}進行中` : "";
        return `
        <div class="hs-bar-row ${active}" data-region="${escapeHtml(r.region)}" role="button" tabindex="0">
          <div class="hs-bar-name">${escapeHtml(r.region)}</div>
          <div class="hs-bar-track">
            <div class="hs-bar-fill ${r.ongoingCount > 0 ? "is-ongoing-bar" : ""}" style="width: ${pct}%"></div>
          </div>
          <div class="hs-bar-val">${r.countries.length}國${ongoingTag}</div>
        </div>`;
      })
      .join("");

    els.regionBars.querySelectorAll(".hs-bar-row").forEach((row) => {
      const toggle = () => {
        const clicked = row.dataset.region;
        state.region = state.region === clicked ? "all" : clicked;
        els.filterRegion.value = state.region;
        render();
      };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    const catColors = {
      "監獄與人權": "#dc2626",
      "勞工與政治": "#0f4c81",
      "教育與公民改革": "#0d9488",
      "居住正義與公民": "#2563eb",
      "移民拘留": "#d97706",
      "移民與政策": "#7c3aed"
    };

    const catMap = new Map();
    HS_COUNTRIES.forEach((c) => {
      catMap.set(c.category, (catMap.get(c.category) || 0) + 1);
    });

    els.catBreakdown.innerHTML = [...catMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(
        ([cat, count]) => `
        <div class="hs-breakdown-item">
          <div class="hs-breakdown-left">
            <span class="hs-swatch" style="background: ${catColors[cat] || "#475569"}"></span>
            <span>${escapeHtml(cat)}</span>
          </div>
          <span class="hs-breakdown-num">${count} 國</span>
        </div>`
      )
      .join("");
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    const list = HS_COUNTRIES.filter((item) => {
      if (state.region !== "all" && item.region !== state.region) return false;
      if (state.category !== "all" && item.category !== state.category) return false;
      if (state.status === "進行中" && !item.isOngoing) return false;
      if (state.status === "已結束" && item.isOngoing) return false;
      if (q) {
        const text = [
          item.country,
          item.countryEn,
          item.region,
          item.category,
          item.primaryDrivers,
          item.summary,
          item.sources.join(" "),
          item.incidents.map((i) => `${i.title} ${i.location} ${i.details}`).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sortBy === "duration-only") {
        return b.continuousDays - a.continuousDays || (b.isOngoing ? 1 : 0) - (a.isOngoing ? 1 : 0);
      }
      if (state.sortBy === "participants") {
        return b.estParticipants - a.estParticipants || b.continuousDays - a.continuousDays;
      }
      if (state.sortBy === "count") {
        return b.documentedCount - a.documentedCount || b.continuousDays - a.continuousDays;
      }
      // Default: 1st Continuing (Ongoing) -> 2nd Longest continuous duration (days)
      return (
        (b.isOngoing ? 1 : 0) - (a.isOngoing ? 1 : 0) ||
        b.continuousDays - a.continuousDays ||
        b.estParticipants - a.estParticipants
      );
    });

    return list;
  }

  function renderCountryTable(items) {
    if (!items.length) {
      els.tbody.innerHTML = `
        <tr>
          <td colspan="7" class="hs-empty">
            查無符合篩選條件的 2026 不間斷絕食紀錄，請嘗試重設篩選或更換關鍵字。
          </td>
        </tr>`;
      return;
    }

    const maxDays = Math.max(...HS_COUNTRIES.map((c) => c.continuousDays), 1);
    const showTierDividers = state.sortBy === "ongoing-then-days";
    let renderedOngoingHeader = false;
    let renderedConcludedHeader = false;

    const rows = [];

    items.forEach((item, idx) => {
      if (showTierDividers) {
        if (item.isOngoing && !renderedOngoingHeader) {
          renderedOngoingHeader = true;
          rows.push(`
            <tr class="hs-tier-row hs-tier-ongoing">
              <td colspan="7">第一順位：目前持續不間斷進行中（截至 2026/12/13，依連續絕食天數由長至短排序）</td>
            </tr>`);
        } else if (!item.isOngoing && !renderedConcludedHeader) {
          renderedConcludedHeader = true;
          rows.push(`
            <tr class="hs-tier-row hs-tier-concluded">
              <td colspan="7">第二順位：2026 年已結束之連續不間斷絕食（依最長連續絕食天數由長至短排序）</td>
            </tr>`);
        }
      }

      const rank = idx + 1;
      const topClass = rank <= 3 ? `top-${rank}` : "";
      const isExpanded = state.expandedIds.has(item.id);
      const twClass = item.isTaiwan ? "is-taiwan" : "";
      const barPct = Math.max(
        10,
        Math.round((Math.log10(item.continuousDays + 1) / Math.log10(maxDays + 1)) * 100)
      );

      rows.push(`
        <tr class="hs-data-row ${isExpanded ? "expanded" : ""} ${twClass}" data-id="${escapeHtml(item.id)}">
          <td><span class="hs-rank ${topClass}">#${rank}</span></td>
          <td>
            <div class="hs-country-cell">
              <span class="hs-country-name">
                ${escapeHtml(item.country)}
                ${item.isTaiwan ? '<span class="hs-tw-badge">美光絕食進行中</span>' : ""}
              </span>
              <span class="hs-country-sub">${escapeHtml(item.countryEn)} · ${escapeHtml(item.region)}</span>
            </div>
          </td>
          <td>
            <div class="hs-metric-wrap">
              <div class="hs-metric-val ${item.isOngoing ? "is-live" : ""}">
                ${item.isTaiwan ? `<span class="hs-inline-clock" id="hs-tw-inline-clock">${escapeHtml(item.durationDisplay)}</span>` : escapeHtml(item.durationDisplay)}
              </div>
              <div class="hs-metric-track" title="${escapeHtml(item.durationNote)}">
                <div class="hs-metric-fill ${item.isOngoing ? "is-tw" : ""}" style="width: ${barPct}%"></div>
              </div>
            </div>
          </td>
          <td><span class="hs-pill ${statusClass(item)}">${escapeHtml(item.status)}</span></td>
          <td><span class="hs-pill hs-pill-cat">${escapeHtml(item.category)}</span></td>
          <td class="hs-duration">${escapeHtml(item.estParticipantsLabel)}</td>
          <td>
            <button type="button" class="hs-expand-btn" aria-expanded="${isExpanded}">
              ${isExpanded ? "收合詳情" : "查看檔案"}
            </button>
          </td>
        </tr>`);

      if (isExpanded) {
        const incidentsHtml = item.incidents
          .map(
            (inc) => `
            <div class="hs-inc-card">
              <div class="hs-inc-title">${escapeHtml(inc.title)}</div>
              <div class="hs-inc-date">${escapeHtml(inc.date)} ｜ ${escapeHtml(inc.location)}</div>
              <p class="hs-inc-desc">${escapeHtml(inc.details)}</p>
            </div>`
          )
          .join("");

        rows.push(`
          <tr class="hs-detail-row">
            <td colspan="7">
              <div class="hs-dossier">
                <p class="hs-dossier-summary">${escapeHtml(item.summary)}</p>
                <div class="hs-dossier-meta">
                  <span><strong>連續天數說明：</strong>${escapeHtml(item.durationNote)}</span>
                  <span><strong>行動場次：</strong>${escapeHtml(item.countDisplay)}</span>
                  <span><strong>核心訴求：</strong>${escapeHtml(item.primaryDrivers)}</span>
                </div>
                <div class="hs-inc-grid">${incidentsHtml}</div>
                <div class="hs-sources"><strong>引用來源與監督組織：</strong>${escapeHtml(item.sources.join(" · "))}</div>
              </div>
            </td>
          </tr>`);
      }
    });

    els.tbody.innerHTML = rows.join("");

    els.tbody.querySelectorAll("tr.hs-data-row").forEach((row) => {
      row.addEventListener("click", () => {
        const id = row.dataset.id;
        if (state.expandedIds.has(id)) {
          state.expandedIds.delete(id);
        } else {
          state.expandedIds.add(id);
        }
        render();
      });
    });
  }

  function renderRegionCards(items) {
    const regions = getRegionalAggregation(items);
    if (!regions.length) {
      els.regionView.innerHTML = `<div class="hs-empty">查無符合篩選條件的地區。</div>`;
      return;
    }

    els.regionView.innerHTML = regions
      .map((r, idx) => {
        const topClass = idx < 3 ? `top-${idx + 1}` : "";
        const chips = r.countries
          .map(
            (c) =>
              `<span class="hs-chip ${c.isOngoing ? "is-tw" : ""}">${escapeHtml(c.country)}（${escapeHtml(c.durationDisplay)}）</span>`
          )
          .join("");

        const statText =
          r.ongoingCount > 0
            ? `${r.ongoingCount} 國進行中（最長 ${r.maxOngoingDays}+ 天）`
            : `2026 最長 ${r.maxDays} 天（已結束）`;

        return `
          <article class="hs-reg-card">
            <div class="hs-reg-head">
              <div>
                <span class="hs-rank ${topClass}" style="margin-bottom: 6px;">#${idx + 1}</span>
                <h3>${escapeHtml(r.region)}</h3>
              </div>
              <div class="hs-reg-stat ${r.ongoingCount > 0 ? "is-live" : ""}">${escapeHtml(statText)}</div>
            </div>
            <div class="hs-reg-sub">
              涵蓋 <strong>${r.countries.length}</strong> 個 2026 不間斷絕食國家／地區 · 區內年度最長連續紀錄 <strong>${r.maxDays} 天</strong>
            </div>
            <div class="hs-chips">${chips}</div>
            <div style="margin-top: auto; padding-top: 8px;">
              <button type="button" class="hs-expand-btn hs-drill-btn" data-region="${escapeHtml(r.region)}">
                檢視該區各國名單 &rarr;
              </button>
            </div>
          </article>`;
      })
      .join("");

    els.regionView.querySelectorAll(".hs-drill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.region = btn.dataset.region;
        els.filterRegion.value = state.region;
        state.view = "country";
        els.viewTabs.forEach((t) => {
          const active = t.dataset.view === "country";
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        render();
      });
    });
  }

  function render() {
    renderOverview();
    const filtered = getFiltered();
    const ongoingInView = filtered.filter((c) => c.isOngoing).length;
    els.resultsMeta.textContent = `顯示 ${filtered.length} / ${HS_COUNTRIES.length} 個國家與地區（含 ${ongoingInView} 國目前不間斷進行中）`;

    if (state.view === "country") {
      els.countryView.hidden = false;
      els.regionView.hidden = true;
      renderCountryTable(filtered);
      updateLiveTimers();
    } else {
      els.countryView.hidden = true;
      els.regionView.hidden = false;
      renderRegionCards(filtered);
    }
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      render();
    });
    els.filterRegion.addEventListener("change", (e) => {
      state.region = e.target.value;
      render();
    });
    els.filterCategory.addEventListener("change", (e) => {
      state.category = e.target.value;
      render();
    });
    els.filterStatus.addEventListener("change", (e) => {
      state.status = e.target.value;
      render();
    });
    els.sortBy.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      render();
    });
    els.resetBtn.addEventListener("click", () => {
      state.search = "";
      state.region = "all";
      state.category = "all";
      state.status = "all";
      state.sortBy = "ongoing-then-days";
      els.searchInput.value = "";
      els.filterRegion.value = "all";
      els.filterCategory.value = "all";
      els.filterStatus.value = "all";
      els.sortBy.value = "ongoing-then-days";
      render();
    });

    els.viewTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.view = tab.dataset.view;
        els.viewTabs.forEach((t) => {
          const active = t.dataset.view === state.view;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        render();
      });
    });
  }

  initStatic();
  bindEvents();
  render();
  updateLiveTimers();
  if (typeof window.updateTaiwanHungerClock !== "function") {
    setInterval(updateLiveTimers, 1000);
  }
})();
