(function () {
  "use strict";

  const state = {
    view: "country",
    search: "",
    region: "all",
    category: "all",
    status: "all",
    sortBy: "count",
    expandedIds: new Set(["taiwan", "iran", "united-states"])
  };

  const els = {
    methodology: document.getElementById("hs-methodology"),
    kpiCountries: document.getElementById("hs-kpi-countries"),
    kpiActions: document.getElementById("hs-kpi-actions"),
    kpiRegions: document.getElementById("hs-kpi-regions"),
    kpiOngoing: document.getElementById("hs-kpi-ongoing"),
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

  function statusClass(status) {
    if (status === "進行中") return "hs-pill-ongoing";
    if (status === "間歇發生") return "hs-pill-intermittent";
    return "hs-pill-concluded";
  }

  function initStatic() {
    els.methodology.textContent = HS_META.methodologySummary;

    const totalActions = HS_COUNTRIES.reduce((s, c) => s + c.documentedCount, 0);
    const regions = [...new Set(HS_COUNTRIES.map((c) => c.region))];
    const categories = [...new Set(HS_COUNTRIES.map((c) => c.category))];
    const ongoingCountries = HS_COUNTRIES.filter((c) => c.status === "進行中").length;

    els.kpiCountries.textContent = `${HS_COUNTRIES.length} 國`;
    els.kpiActions.textContent = `${totalActions}+`;
    els.kpiRegions.textContent = `${regions.length} 區`;
    els.kpiOngoing.textContent = `${ongoingCountries} 國進行中`;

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
          totalCount: 0,
          countries: [],
          ongoingCount: 0
        });
      }
      const entry = map.get(item.region);
      entry.totalCount += item.documentedCount;
      entry.countries.push(item);
      if (item.status === "進行中") entry.ongoingCount += 1;
    });
    return [...map.values()].sort((a, b) => b.totalCount - a.totalCount);
  }

  function renderOverview() {
    const regions = getRegionalAggregation(HS_COUNTRIES);
    const maxCount = Math.max(...regions.map((r) => r.totalCount), 1);

    els.regionBars.innerHTML = regions
      .map((r) => {
        const pct = Math.max(5, Math.round((r.totalCount / maxCount) * 100));
        const active = state.region === r.region ? "is-active" : "";
        return `
        <div class="hs-bar-row ${active}" data-region="${escapeHtml(r.region)}" role="button" tabindex="0">
          <div class="hs-bar-name">${escapeHtml(r.region)}</div>
          <div class="hs-bar-track">
            <div class="hs-bar-fill" style="width: ${pct}%"></div>
          </div>
          <div class="hs-bar-val">${r.totalCount}+（${r.countries.length}國）</div>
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
      if (state.status !== "all" && item.status !== state.status) return false;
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
      if (state.sortBy === "duration") {
        return b.peakDurationDays - a.peakDurationDays || b.documentedCount - a.documentedCount;
      }
      if (state.sortBy === "participants") {
        return b.estParticipants - a.estParticipants || b.documentedCount - a.documentedCount;
      }
      if (state.sortBy === "status") {
        const order = { "進行中": 0, "間歇發生": 1, "已結束": 2 };
        return (order[a.status] ?? 9) - (order[b.status] ?? 9) || b.documentedCount - a.documentedCount;
      }
      // Default: Documented count descending (Taiwan placed naturally at rank by count, with ongoing prioritized on tie)
      const statusTie = { "進行中": 0, "間歇發生": 1, "已結束": 2 };
      return (
        b.documentedCount - a.documentedCount ||
        (statusTie[a.status] ?? 9) - (statusTie[b.status] ?? 9) ||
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
            查無符合篩選條件的 2026 絕食紀錄，請嘗試清除篩選或更換關鍵字。
          </td>
        </tr>`;
      return;
    }

    const maxCount = Math.max(...HS_COUNTRIES.map((c) => c.documentedCount), 1);

    els.tbody.innerHTML = items
      .map((item, idx) => {
        const rank = idx + 1;
        const topClass = rank <= 3 ? `top-${rank}` : "";
        const isExpanded = state.expandedIds.has(item.id);
        const twClass = item.isTaiwan ? "is-taiwan" : "";
        const barPct = Math.max(
          9,
          Math.round((Math.log10(item.documentedCount + 1) / Math.log10(maxCount + 1)) * 100)
        );

        const mainRow = `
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
                <div class="hs-metric-val">${escapeHtml(item.countDisplay)}</div>
                <div class="hs-metric-track" title="${escapeHtml(item.countUnit)}">
                  <div class="hs-metric-fill ${item.isTaiwan ? "is-tw" : ""}" style="width: ${barPct}%"></div>
                </div>
              </div>
            </td>
            <td><span class="hs-pill hs-pill-cat">${escapeHtml(item.category)}</span></td>
            <td class="hs-duration">${escapeHtml(item.peakDurationLabel)}</td>
            <td><span class="hs-pill ${statusClass(item.status)}">${escapeHtml(item.status)}</span></td>
            <td>
              <button type="button" class="hs-expand-btn" aria-expanded="${isExpanded}">
                ${isExpanded ? "收合詳情" : "查看檔案"}
              </button>
            </td>
          </tr>`;

        if (!isExpanded) return mainRow;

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

        const detailRow = `
          <tr class="hs-detail-row">
            <td colspan="7">
              <div class="hs-dossier">
                <p class="hs-dossier-summary">${escapeHtml(item.summary)}</p>
                <div class="hs-dossier-meta">
                  <span><strong>統計口徑：</strong>${escapeHtml(item.countUnit)}</span>
                  <span><strong>估計規模：</strong>${escapeHtml(item.estParticipantsLabel)}</span>
                  <span><strong>核心訴求：</strong>${escapeHtml(item.primaryDrivers)}</span>
                </div>
                <div class="hs-inc-grid">${incidentsHtml}</div>
                <div class="hs-sources"><strong>引用來源與監督組織：</strong>${escapeHtml(item.sources.join(" · "))}</div>
              </div>
            </td>
          </tr>`;

        return mainRow + detailRow;
      })
      .join("");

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
              `<span class="hs-chip ${c.isTaiwan ? "is-tw" : ""}">${escapeHtml(c.country)}（${escapeHtml(c.countDisplay)}）</span>`
          )
          .join("");

        return `
          <article class="hs-reg-card">
            <div class="hs-reg-head">
              <div>
                <span class="hs-rank ${topClass}" style="margin-bottom: 6px;">#${idx + 1}</span>
                <h3>${escapeHtml(r.region)}</h3>
              </div>
              <div class="hs-reg-stat">${r.totalCount}+ 場次／設施</div>
            </div>
            <div class="hs-reg-sub">
              涵蓋 <strong>${r.countries.length}</strong> 個上榜國家／地區 · 其中 <strong>${r.ongoingCount}</strong> 國有進行中絕食行動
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
    const filteredActions = filtered.reduce((s, c) => s + c.documentedCount, 0);
    els.resultsMeta.textContent = `顯示 ${filtered.length} / ${HS_COUNTRIES.length} 個國家與地區（合計 ${filteredActions}+ 筆公開紀錄）`;

    if (state.view === "country") {
      els.countryView.hidden = false;
      els.regionView.hidden = true;
      renderCountryTable(filtered);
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
      state.sortBy = "count";
      els.searchInput.value = "";
      els.filterRegion.value = "all";
      els.filterCategory.value = "all";
      els.filterStatus.value = "all";
      els.sortBy.value = "count";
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
})();
