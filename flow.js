(function () {
  "use strict";

  const STORAGE_KEY = "micron_flow_draft_v1";
  const isEditMode = new URLSearchParams(window.location.search).get("edit") === "1";

  const state = {
    tree: loadInitialTree(),
    viewMode: "tree", // 'tree' | 'svg'
    collapsedIds: new Set(),
    selectedId: "root",
    search: "",
    modalMode: null, // 'add' | 'edit'
    modalTargetId: null
  };

  const els = {
    metaSubtitle: document.getElementById("flow-subtitle"),
    metaUpdated: document.getElementById("flow-updated"),
    editBar: document.getElementById("flow-edit-bar"),
    tabTree: document.getElementById("flow-tab-tree"),
    tabSvg: document.getElementById("flow-tab-svg"),
    exportSvgBtn: document.getElementById("flow-export-svg"),
    searchInput: document.getElementById("flow-search"),
    expandAllBtn: document.getElementById("flow-expand-all"),
    collapseDeepBtn: document.getElementById("flow-collapse-deep"),
    copyDataBtn: document.getElementById("flow-copy-data"),
    downloadDataBtn: document.getElementById("flow-download-data"),
    resetDraftBtn: document.getElementById("flow-reset-draft"),
    toast: document.getElementById("flow-toast"),
    breadcrumb: document.getElementById("flow-breadcrumb"),
    canvas: document.getElementById("flow-canvas"),
    svgWrap: document.getElementById("flow-svg-wrap"),
    stats: document.getElementById("flow-stats"),
    // Modal
    modalBackdrop: document.getElementById("flow-modal-backdrop"),
    modalTitle: document.getElementById("flow-modal-title"),
    modalForm: document.getElementById("flow-modal-form"),
    inputBranch: document.getElementById("flow-input-branch"),
    inputTitle: document.getElementById("flow-input-title"),
    inputTag: document.getElementById("flow-input-tag"),
    inputTone: document.getElementById("flow-input-tone"),
    inputNote: document.getElementById("flow-input-note"),
    modalCancel: document.getElementById("flow-modal-cancel")
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialTree() {
    if (isEditMode) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.id && parsed.title) return parsed;
        }
      } catch (_) {}
    }
    return deepClone(FLOW_DATA);
  }

  function saveDraft() {
    if (!isEditMode) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tree));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  function findNodeAndParent(node, targetId, parent = null) {
    if (node.id === targetId) return { node, parent };
    const children = node.children || [];
    for (let i = 0; i < children.length; i++) {
      const found = findNodeAndParent(children[i], targetId, node);
      if (found) return found;
    }
    return null;
  }

  function getPathToNode(node, targetId, acc = []) {
    const next = [...acc, node];
    if (node.id === targetId) return next;
    const children = node.children || [];
    for (let i = 0; i < children.length; i++) {
      const res = getPathToNode(children[i], targetId, next);
      if (res) return res;
    }
    return null;
  }

  function countStats(node, depth = 0) {
    let nodes = 1;
    let leaves = (!node.children || node.children.length === 0) ? 1 : 0;
    let maxDepth = depth;
    (node.children || []).forEach((c) => {
      const sub = countStats(c, depth + 1);
      nodes += sub.nodes;
      leaves += sub.leaves;
      if (sub.maxDepth > maxDepth) maxDepth = sub.maxDepth;
    });
    return { nodes, leaves, maxDepth };
  }

  function nodeMatchesQuery(node, q) {
    if (!q) return true;
    const hay = `${node.branch || ""} ${node.title || ""} ${node.tag || ""} ${node.note || ""}`.toLowerCase();
    if (hay.includes(q)) return true;
    return (node.children || []).some((c) => nodeMatchesQuery(c, q));
  }

  function nodeDirectMatch(node, q) {
    if (!q) return false;
    const hay = `${node.branch || ""} ${node.title || ""} ${node.tag || ""} ${node.note || ""}`.toLowerCase();
    return hay.includes(q);
  }

  function generateFlowDataFileContent() {
    const today = new Date();
    const dateStr = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, "0")}/${String(
      today.getDate()
    ).padStart(2, "0")}`;
    const metaOut = Object.assign({}, FLOW_META, { lastUpdated: dateStr });
    return (
      `// 協商走向推演 Flow 資料檔（樹狀結構，可無限往下新增 children 分支）\n` +
      `// 維護方式 1：直接打開 flow.html?edit=1 在畫面上點擊「＋ 新增分支」，再按「複製或下載 flow-data.js」覆蓋本檔。\n` +
      `// 維護方式 2：直接在下方對應節點的 children: [ ... ] 內新增一個物件即可。\n\n` +
      `const FLOW_META = ${JSON.stringify(metaOut, null, 2)};\n\n` +
      `const FLOW_DATA = ${JSON.stringify(state.tree, null, 2)};\n`
    );
  }

  function renderBreadcrumb(activePath) {
    if (!activePath || !activePath.length) {
      els.breadcrumb.innerHTML = "";
      return;
    }
    els.breadcrumb.innerHTML =
      `<span class="fl-bc-label">目前路徑：</span>` +
      activePath
        .map((n, idx) => {
          const text = n.branch ? `${n.branch}｜${n.title}` : n.title;
          const shortText = text.length > 26 ? text.slice(0, 26) + "…" : text;
          const sep = idx < activePath.length - 1 ? `<span class="fl-bc-sep">&rsaquo;</span>` : "";
          return `<button type="button" class="fl-bc-item ${idx === activePath.length - 1 ? "is-current" : ""}" data-id="${escapeHtml(
            n.id
          )}" title="${escapeHtml(text)}">${escapeHtml(shortText)}</button>${sep}`;
        })
        .join("");

    els.breadcrumb.querySelectorAll(".fl-bc-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedId = btn.dataset.id;
        state.collapsedIds.delete(btn.dataset.id);
        render();
        const card = els.canvas.querySelector(`.fl-card[data-id="${CSS.escape(btn.dataset.id)}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function renderNodeHtml(node, depth, activeIds, q, siblingIndex, siblingCount) {
    if (q && !nodeMatchesQuery(node, q)) return "";

    const children = node.children || [];
    const hasChildren = children.length > 0;
    const isCollapsed = !q && state.collapsedIds.has(node.id);
    const isSelected = state.selectedId === node.id;
    const isOnPath = activeIds.has(node.id);
    const isMatch = nodeDirectMatch(node, q);
    const tone = node.tone || "blue";

    const editControls = isEditMode
      ? `
        <div class="fl-edit-actions">
          <button type="button" class="fl-btn fl-btn-add" data-action="add" data-id="${escapeHtml(node.id)}">＋ 新增下一層</button>
          <button type="button" class="fl-btn" data-action="edit" data-id="${escapeHtml(node.id)}">編輯</button>
          ${
            depth > 0 && siblingIndex > 0
              ? `<button type="button" class="fl-btn" data-action="up" data-id="${escapeHtml(node.id)}" title="上移">↑</button>`
              : ""
          }
          ${
            depth > 0 && siblingIndex < siblingCount - 1
              ? `<button type="button" class="fl-btn" data-action="down" data-id="${escapeHtml(node.id)}" title="下移">↓</button>`
              : ""
          }
          ${
            depth > 0
              ? `<button type="button" class="fl-btn fl-btn-del" data-action="delete" data-id="${escapeHtml(node.id)}">刪除</button>`
              : ""
          }
        </div>`
      : "";

    const toggleBtn = hasChildren
      ? `<button type="button" class="fl-toggle-btn" data-action="toggle" data-id="${escapeHtml(node.id)}" aria-expanded="${!isCollapsed}">
           ${isCollapsed ? `展開 ${children.length} 個分支 ▾` : `收合 (${children.length}) ▴`}
         </button>`
      : `<span class="fl-leaf-hint">延伸端點${isEditMode ? "（可按＋繼續延伸）" : ""}</span>`;

    const childrenHtml =
      hasChildren && !isCollapsed
        ? `<div class="fl-children">
            ${children
              .map((child, idx) => renderNodeHtml(child, depth + 1, activeIds, q, idx, children.length))
              .join("")}
           </div>`
        : "";

    return `
      <div class="fl-branch ${depth === 0 ? "is-root" : ""}">
        <article class="fl-card tone-${escapeHtml(tone)} ${isOnPath ? "is-on-path" : ""} ${
      isSelected ? "is-selected" : ""
    } ${isMatch ? "is-match" : ""}" data-id="${escapeHtml(node.id)}">
          <div class="fl-card-top">
            <div class="fl-badges">
              ${node.branch ? `<span class="fl-branch-pill">${escapeHtml(node.branch)}</span>` : ""}
              ${node.tag ? `<span class="fl-tag-pill">${escapeHtml(node.tag)}</span>` : ""}
            </div>
            <div class="fl-top-right">${toggleBtn}</div>
          </div>
          <h3 class="fl-card-title">${escapeHtml(node.title)}</h3>
          ${node.note ? `<p class="fl-card-note">${escapeHtml(node.note)}</p>` : ""}
          ${editControls}
        </article>
        ${childrenHtml}
      </div>`;
  }

  function openModal(mode, targetId) {
    state.modalMode = mode;
    state.modalTargetId = targetId;
    const found = findNodeAndParent(state.tree, targetId);
    if (!found) return;

    if (mode === "add") {
      els.modalTitle.textContent = `在「${found.node.branch || found.node.title}」底下新增下一層分支`;
      els.inputBranch.value = "";
      els.inputTitle.value = "";
      els.inputTag.value = "";
      els.inputTone.value = "blue";
      els.inputNote.value = "";
    } else {
      els.modalTitle.textContent = `編輯節點`;
      els.inputBranch.value = found.node.branch || "";
      els.inputTitle.value = found.node.title || "";
      els.inputTag.value = found.node.tag || "";
      els.inputTone.value = found.node.tone || "blue";
      els.inputNote.value = found.node.note || "";
    }

    els.modalBackdrop.hidden = false;
    els.inputBranch.focus();
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    state.modalMode = null;
    state.modalTargetId = null;
  }

  function handleAction(action, id) {
    const found = findNodeAndParent(state.tree, id);
    if (!found) return;

    if (action === "toggle") {
      if (state.collapsedIds.has(id)) {
        state.collapsedIds.delete(id);
      } else {
        state.collapsedIds.add(id);
      }
      state.selectedId = id;
      render();
      return;
    }

    if (action === "add") {
      openModal("add", id);
      return;
    }

    if (action === "edit") {
      openModal("edit", id);
      return;
    }

    if (action === "up" || action === "down") {
      if (!found.parent) return;
      const list = found.parent.children;
      const idx = list.findIndex((c) => c.id === id);
      const swapIdx = action === "up" ? idx - 1 : idx + 1;
      if (idx >= 0 && swapIdx >= 0 && swapIdx < list.length) {
        const tmp = list[idx];
        list[idx] = list[swapIdx];
        list[swapIdx] = tmp;
        saveDraft();
        render();
      }
      return;
    }

    if (action === "delete") {
      if (!found.parent) return;
      const childCount = (found.node.children || []).length;
      const confirmMsg =
        childCount > 0
          ? `確定刪除「${found.node.title}」及其底下 ${childCount} 個子分支？`
          : `確定刪除「${found.node.title}」？`;
      if (!window.confirm(confirmMsg)) return;
      found.parent.children = found.parent.children.filter((c) => c.id !== id);
      state.selectedId = found.parent.id;
      saveDraft();
      render();
      showToast("已刪除分支（記得複製或下載 flow-data.js 更新至 GitHub）");
    }
  }

  function buildStandaloneSvg(rootTree) {
    const COL_W = 285;
    const BOX_W = 245;
    const BOX_H = 84;
    const ROW_GAP = 18;
    const TOP_OFFSET = 96;

    const palette = {
      blue: { stroke: "#0f4c81", bg: "#ffffff", accent: "#0f4c81" },
      red: { stroke: "#dc2626", bg: "#fffafb", accent: "#b91c1c" },
      green: { stroke: "#16a34a", bg: "#f8fffb", accent: "#15803d" },
      amber: { stroke: "#d97706", bg: "#fffdf7", accent: "#b45309" },
      gray: { stroke: "#64748b", bg: "#ffffff", accent: "#475569" }
    };

    let leafIdx = 0;
    const positioned = [];
    const edges = [];

    function layout(node, depth) {
      const kids = node.children || [];
      let y;
      if (!kids.length) {
        y = TOP_OFFSET + leafIdx * (BOX_H + ROW_GAP);
        leafIdx += 1;
      } else {
        const childYs = kids.map((c) => layout(c, depth + 1));
        y = (childYs[0] + childYs[childYs.length - 1]) / 2;
      }
      const x = 32 + depth * COL_W;
      const item = { node, x, y, depth };
      positioned.push(item);
      kids.forEach((c) => {
        const target = positioned.find((p) => p.node.id === c.id);
        if (target) edges.push({ from: item, to: target });
      });
      return y;
    }

    layout(rootTree, 0);
    const width = Math.max(900, Math.max(...positioned.map((p) => p.x)) + BOX_W + 40);
    const height = Math.max(360, Math.max(...positioned.map((p) => p.y)) + BOX_H + 46);

    function splitLines(text, maxChars) {
      const s = String(text || "");
      if (s.length <= maxChars) return [s, ""];
      const line1 = s.slice(0, maxChars);
      const rest = s.slice(maxChars);
      const line2 = rest.length > maxChars ? rest.slice(0, maxChars - 1) + "…" : rest;
      return [line1, line2];
    }

    const edgesSvg = edges
      .map(({ from, to }) => {
        const x1 = from.x + BOX_W;
        const y1 = from.y + BOX_H / 2;
        const x2 = to.x - 4;
        const y2 = to.y + BOX_H / 2;
        const mx = (x1 + x2) / 2;
        return `<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="#94a3b8" stroke-width="2" marker-end="url(#fl-arrow)"/>`;
      })
      .join("\n    ");

    const nodesSvg = positioned
      .map(({ node, x, y }) => {
        const pal = palette[node.tone] || palette.blue;
        const branch = node.branch || "";
        const tag = node.tag || "";
        const [line1, line2] = splitLines(node.title, 16);
        const subLine = line2 || (node.note ? (node.note.length > 20 ? node.note.slice(0, 19) + "…" : node.note) : "");
        const isSel = node.id === state.selectedId;
        const sw = isSel ? 2.6 : 1.6;
        const branchW = Math.min(110, Math.max(42, branch.length * 10 + 18));

        return `  <g transform="translate(${x}, ${y})" data-svg-id="${escapeHtml(node.id)}" style="cursor:pointer;">
    <rect width="${BOX_W}" height="${BOX_H}" rx="10" fill="${pal.bg}" stroke="${pal.stroke}" stroke-width="${sw}"/>
    <rect width="6" height="${BOX_H}" rx="3" fill="${pal.stroke}"/>
    ${
      branch
        ? `<rect x="14" y="10" width="${branchW}" height="19" rx="5" fill="${pal.stroke}"/>
    <text x="${14 + branchW / 2}" y="23.5" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff" class="fl-svg-font">${escapeHtml(branch)}</text>`
        : ""
    }
    ${
      tag
        ? `<text x="${branch ? 22 + branchW : 14}" y="23.5" font-size="11" font-weight="700" fill="${pal.accent}" class="fl-svg-font">${escapeHtml(tag.length > 10 ? tag.slice(0, 10) + "…" : tag)}</text>`
        : ""
    }
    <text x="14" y="48" font-size="12.5" font-weight="800" fill="#0f172a" class="fl-svg-font">${escapeHtml(line1)}</text>
    <text x="14" y="68" font-size="11.5" fill="${line2 ? "#0f172a" : "#64748b"}" font-weight="${line2 ? "700" : "400"}" class="fl-svg-font">${escapeHtml(subLine)}</text>
  </g>`;
      })
      .join("\n");

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <marker id="fl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
    </marker>
    <style>.fl-svg-font { font-family: "Noto Sans TC", "Microsoft JhengHei", -apple-system, BlinkMacSystemFont, sans-serif; }</style>
  </defs>
  <rect width="${width}" height="${height}" rx="12" fill="#f8fafc"/>
  <rect width="${width}" height="72" fill="#ffffff"/>
  <rect width="${width}" height="4" fill="#0f4c81"/>
  <line x1="0" y1="72" x2="${width}" y2="72" stroke="#e2e8f0" stroke-width="1"/>
  <text x="32" y="34" font-size="19" font-weight="800" fill="#0f172a" class="fl-svg-font">${escapeHtml(FLOW_META.title)}</text>
  <text x="32" y="56" font-size="12" fill="#64748b" class="fl-svg-font">更新：${escapeHtml(FLOW_META.lastUpdated)} ｜ 來源：save-micron-worker / micron_is_fighting</text>
  <g>
    ${edgesSvg}
  </g>
${nodesSvg}
</svg>`;
  }

  function render() {
    const q = state.search.trim().toLowerCase();
    const activePath = getPathToNode(state.tree, state.selectedId) || [state.tree];
    const activeIds = new Set(activePath.map((n) => n.id));
    renderBreadcrumb(activePath);

    const stats = countStats(state.tree);
    els.stats.textContent = `目前共 ${stats.nodes} 個節點 · ${stats.maxDepth + 1} 層推演 · ${stats.leaves} 個延伸端點`;

    if (state.viewMode === "svg") {
      els.canvas.hidden = true;
      els.svgWrap.hidden = false;
      els.svgWrap.innerHTML = buildStandaloneSvg(state.tree);
      els.svgWrap.querySelectorAll("[data-svg-id]").forEach((g) => {
        g.addEventListener("click", () => {
          state.selectedId = g.getAttribute("data-svg-id");
          render();
        });
      });
      return;
    }

    els.canvas.hidden = false;
    els.svgWrap.hidden = true;
    const html = renderNodeHtml(state.tree, 0, activeIds, q, 0, 1);
    els.canvas.innerHTML =
      html || `<div class="fl-empty">查無符合「${escapeHtml(state.search)}」的節點，請更換關鍵字。</div>`;

    els.canvas.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        handleAction(btn.dataset.action, btn.dataset.id);
      });
    });

    els.canvas.querySelectorAll(".fl-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.id;
        state.selectedId = id;
        render();
      });
    });
  }

  function init() {
    els.metaSubtitle.textContent = FLOW_META.subtitle;
    els.metaUpdated.textContent = `資料更新：${FLOW_META.lastUpdated}`;

    if (isEditMode) {
      els.editBar.hidden = false;
    }

    els.tabTree.addEventListener("click", () => {
      state.viewMode = "tree";
      els.tabTree.classList.add("active");
      els.tabSvg.classList.remove("active");
      els.tabTree.setAttribute("aria-selected", "true");
      els.tabSvg.setAttribute("aria-selected", "false");
      render();
    });

    els.tabSvg.addEventListener("click", () => {
      state.viewMode = "svg";
      els.tabSvg.classList.add("active");
      els.tabTree.classList.remove("active");
      els.tabSvg.setAttribute("aria-selected", "true");
      els.tabTree.setAttribute("aria-selected", "false");
      render();
    });

    els.exportSvgBtn.addEventListener("click", () => {
      const svgContent = '<?xml version="1.0" encoding="UTF-8"?>\n' + buildStandaloneSvg(state.tree);
      const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "micron-negotiation-flow-2026.svg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("已匯出最新 SVG 向量圖檔！");
    });

    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      render();
    });

    els.expandAllBtn.addEventListener("click", () => {
      state.collapsedIds.clear();
      render();
    });

    els.collapseDeepBtn.addEventListener("click", () => {
      state.collapsedIds.clear();
      (state.tree.children || []).forEach((c) => {
        if (c.children && c.children.length) state.collapsedIds.add(c.id);
      });
      state.selectedId = state.tree.id;
      render();
    });

    els.modalCancel.addEventListener("click", closeModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });

    els.modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = els.inputTitle.value.trim();
      if (!title) return;
      const found = findNodeAndParent(state.tree, state.modalTargetId);
      if (!found) return;

      if (state.modalMode === "add") {
        const newNode = {
          id: "node-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
          branch: els.inputBranch.value.trim(),
          title,
          tag: els.inputTag.value.trim(),
          tone: els.inputTone.value,
          note: els.inputNote.value.trim(),
          children: []
        };
        if (!found.node.children) found.node.children = [];
        found.node.children.push(newNode);
        state.collapsedIds.delete(found.node.id);
        state.selectedId = newNode.id;
        showToast("已新增分支！完成後請按「複製或下載 flow-data.js」更新至 GitHub");
      } else if (state.modalMode === "edit") {
        found.node.branch = els.inputBranch.value.trim();
        found.node.title = title;
        found.node.tag = els.inputTag.value.trim();
        found.node.tone = els.inputTone.value;
        found.node.note = els.inputNote.value.trim();
        showToast("已更新節點內容！");
      }

      saveDraft();
      closeModal();
      render();
    });

    if (els.copyDataBtn) {
      els.copyDataBtn.addEventListener("click", () => {
        const content = generateFlowDataFileContent();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(content)
            .then(() => showToast("已複製完整 flow-data.js 內容！可直接貼上覆蓋 GitHub 檔案"))
            .catch(() => fallbackCopy(content));
        } else {
          fallbackCopy(content);
        }
      });
    }

    if (els.downloadDataBtn) {
      els.downloadDataBtn.addEventListener("click", () => {
        const content = generateFlowDataFileContent();
        const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "flow-data.js";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("已下載最新 flow-data.js！");
      });
    }

    if (els.resetDraftBtn) {
      els.resetDraftBtn.addEventListener("click", () => {
        if (!window.confirm("確定清除本機編輯草稿，還原成網站目前正式版本？")) return;
        localStorage.removeItem(STORAGE_KEY);
        state.tree = deepClone(FLOW_DATA);
        state.selectedId = state.tree.id;
        render();
        showToast("已還原為正式版本");
      });
    }

    render();
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("已複製完整 flow-data.js 內容！");
    } catch (_) {
      showToast("複製失敗，請改用「下載 flow-data.js」按鈕");
    }
    ta.remove();
  }

  init();
})();
