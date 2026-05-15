(() => {
  const SAMPLE = [
    {
      video_url: "https://static.apero.vn/content/uploads/vid1test3final_db04ad080f.mp4",
      video_first_frame: "https://static.apero.vn/content/uploads/s2_ae0384ae31.webp",
      image_url: "",
      ani_image_url: "",
      title: "Do you still remember their last hug?",
      title_color: "#E6E0E9",
      subtitle: "AI-generated hugging videos made easy",
      subtitle_color: "#E6E0E9",
      button_cta: "Continue",
      button_cta_background_color: "#810913",
      button_cta_text_color: "#E6E0E9"
    },
    {
      video_url: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress2_720x1080.mp4",
      video_first_frame: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress2_720x1080_frame_at_0m0s.webp",
      image_url: "",
      ani_image_url: "",
      title: "What if the moments that never were… could be?",
      title_color: "#E6E0E9",
      subtitle: "Just upload your photos — we’ll handle the rest",
      subtitle_color: "#E6E0E9",
      button_cta: "Continue",
      button_cta_background_color: "#810913",
      button_cta_text_color: "#E6E0E9"
    },
    {
      video_url: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress3_720x1080.mp4",
      video_first_frame: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress3_720x1080_frame_at_0m0s.webp",
      image_url: "",
      ani_image_url: "",
      title: "One old photo can bring your whole family back together",
      title_color: "#E6E0E9",
      subtitle: "Turn still photos into motion memories",
      subtitle_color: "#E6E0E9",
      button_cta: "Continue",
      button_cta_background_color: "#810913",
      button_cta_text_color: "#E6E0E9"
    },
    {
      video_url: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress4_720x1080.mp4",
      video_first_frame: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress4_720x1080_frame_at_0m0s.webp",
      image_url: "",
      ani_image_url: "",
      title: "Sometimes, we miss a moment—and carry that regret forever",
      title_color: "#E6E0E9",
      subtitle: "",
      subtitle_color: "#E6E0E9",
      button_cta: "Continue",
      button_cta_background_color: "#810913",
      button_cta_text_color: "#E6E0E9"
    },
    {
      video_url: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress5_720x1080.mp4",
      video_first_frame: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress5_720x1080_frame_at_0m0s.webp",
      image_url: "",
      ani_image_url: "",
      title: "You can’t change the past, but you can reshape it",
      title_color: "#E6E0E9",
      subtitle: "",
      subtitle_color: "#E6E0E9",
      button_cta: "Continue",
      button_cta_background_color: "#810913",
      button_cta_text_color: "#E6E0E9"
    },
    {
      video_url: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress6_720x1080.mp4",
      video_first_frame: "https://static.apero.vn/cms-upload/iip032/Onboarding/compress6_720x1080_frame_at_0m0s.webp",
      image_url: "",
      ani_image_url: "",
      title: "Turn that quiet love into something they can feel, too",
      title_color: "#E6E0E9",
      subtitle: "",
      subtitle_color: "#E6E0E9",
      button_cta: "Start now",
      button_cta_background_color: "#810913",
      button_cta_text_color: "#E6E0E9"
    }
  ];

  const STORAGE_KEY = "onboarding-preview:v1";
  const FIELDS = [
    "video_url", "video_first_frame", "image_url", "ani_image_url",
    "title", "title_color",
    "subtitle", "subtitle_color",
    "button_cta", "button_cta_background_color", "button_cta_text_color",
  ];
  const COLOR_FIELDS = ["title_color", "subtitle_color", "button_cta_background_color", "button_cta_text_color"];

  const emptyScreen = () => ({
    video_url: "",
    video_first_frame: "",
    image_url: "",
    ani_image_url: "",
    title: "New Screen",
    title_color: "#FFFFFF",
    subtitle: "Describe this screen.",
    subtitle_color: "#E6E0E9",
    button_cta: "Continue",
    button_cta_background_color: "#5B8CFF",
    button_cta_text_color: "#FFFFFF"
  });

  // ---- state ----
  let screens = [];
  let selectedIndex = 0;

  // ---- DOM ----
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const list = $("#screen-list");
  const form = $("#editor");
  const countInfo = $("#count-info");

  const bgVideo = $("#bg-video");
  const bgImage = $("#bg-image");
  const pvTitle = $("#pv-title");
  const pvSubtitle = $("#pv-subtitle");
  const pvCta = $("#pv-cta");
  const dotsEl = $("#dots"); // optional — null if removed
  const device = $("#device");

  const dlg = $("#dlg-output");
  const jsonOutput = $("#json-output");

  // ---- persistence ----
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(screens));
    } catch (_) {}
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (Array.isArray(data) && data.length) return data;
    } catch (_) {}
    return null;
  }

  // ---- helpers ----
  function normalizeColor(v) {
    if (!v) return "#000000";
    let s = String(v).trim();
    if (!s.startsWith("#")) s = "#" + s;
    if (/^#[0-9a-fA-F]{3}$/.test(s)) {
      s = "#" + s.slice(1).split("").map((c) => c + c).join("");
    }
    return /^#[0-9a-fA-F]{6}$/.test(s) ? s.toUpperCase() : "#000000";
  }

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  function pickMedia(s) {
    if (s.video_url) return { kind: "video", src: s.video_url };
    if (s.ani_image_url) return { kind: "image", src: s.ani_image_url };
    if (s.image_url) return { kind: "image", src: s.image_url };
    if (s.video_first_frame) return { kind: "image", src: s.video_first_frame };
    return { kind: "none", src: "" };
  }

  // ---- rendering ----
  function renderList() {
    list.innerHTML = "";
    screens.forEach((s, i) => {
      const li = document.createElement("li");
      li.className = i === selectedIndex ? "active" : "";
      li.dataset.index = i;
      li.innerHTML = `
        <span class="idx">${i + 1}</span>
        <div style="flex:1; min-width:0;">
          <div class="title">${escapeHtml(s.title || "(untitled)")}</div>
          <div class="sub">${escapeHtml((s.subtitle || "").slice(0, 50))}</div>
        </div>
      `;
      li.addEventListener("click", () => select(i));
      list.appendChild(li);
    });
    countInfo.textContent = `${screens.length} screen${screens.length === 1 ? "" : "s"}`;
  }

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function renderForm() {
    const s = screens[selectedIndex];
    if (!s) {
      form.reset();
      return;
    }
    FIELDS.forEach((f) => {
      const el = form.elements[f];
      if (el) el.value = s[f] ?? "";
    });
    COLOR_FIELDS.forEach((f) => {
      const picker = form.elements[f + "_picker"];
      if (picker) picker.value = normalizeColor(s[f]);
    });
  }

  function renderPreview() {
    const s = screens[selectedIndex];
    if (!s) {
      pvTitle.textContent = "";
      pvSubtitle.textContent = "";
      pvCta.textContent = "";
      bgImage.src = "";
      bgVideo.src = "";
      bgVideo.style.display = "none";
      bgImage.style.display = "none";
      if (dotsEl) dotsEl.innerHTML = "";
      return;
    }

    pvTitle.textContent = s.title || "";
    pvTitle.style.color = s.title_color || "#fff";
    pvSubtitle.textContent = s.subtitle || "";
    pvSubtitle.style.color = s.subtitle_color || "#fff";

    pvCta.textContent = s.button_cta || "Continue";
    pvCta.style.background = s.button_cta_background_color || "#5B8CFF";
    pvCta.style.color = s.button_cta_text_color || "#FFFFFF";

    const media = pickMedia(s);
    if (media.kind === "video") {
      bgImage.style.display = "none";
      bgVideo.style.display = "block";
      if (bgVideo.src !== media.src) {
        bgVideo.src = media.src;
      }
      // poster fallback in case load fails
      if (s.video_first_frame) bgVideo.poster = s.video_first_frame;
      bgVideo.load();
      bgVideo.play().catch(() => {});
    } else if (media.kind === "image") {
      bgVideo.pause();
      bgVideo.removeAttribute("src");
      bgVideo.load();
      bgVideo.style.display = "none";
      bgImage.style.display = "block";
      if (bgImage.src !== media.src) bgImage.src = media.src;
    } else {
      bgVideo.style.display = "none";
      bgImage.style.display = "none";
    }

    // dots (optional)
    if (dotsEl) {
      dotsEl.innerHTML = "";
      screens.forEach((_, i) => {
        const d = document.createElement("span");
        d.className = "dot" + (i === selectedIndex ? " active" : "");
        dotsEl.appendChild(d);
      });
    }
  }

  function renderAll() {
    if (selectedIndex >= screens.length) selectedIndex = Math.max(0, screens.length - 1);
    renderList();
    renderForm();
    renderPreview();
    save();
  }

  // ---- actions ----
  function select(i) {
    selectedIndex = i;
    renderList();
    renderForm();
    renderPreview();
  }

  function addScreen() {
    const fresh = emptyScreen();
    // inherit colors from current
    const cur = screens[selectedIndex];
    if (cur) {
      ["title_color", "subtitle_color", "button_cta_background_color", "button_cta_text_color"].forEach((k) => {
        if (cur[k]) fresh[k] = cur[k];
      });
    }
    screens.push(fresh);
    selectedIndex = screens.length - 1;
    renderAll();
  }

  function duplicateScreen() {
    if (!screens[selectedIndex]) return;
    const copy = JSON.parse(JSON.stringify(screens[selectedIndex]));
    screens.splice(selectedIndex + 1, 0, copy);
    selectedIndex++;
    renderAll();
  }

  function deleteScreen() {
    if (!screens[selectedIndex]) return;
    if (!confirm("Delete this screen?")) return;
    screens.splice(selectedIndex, 1);
    renderAll();
  }

  function moveScreen(dir) {
    const j = selectedIndex + dir;
    if (j < 0 || j >= screens.length) return;
    const tmp = screens[selectedIndex];
    screens[selectedIndex] = screens[j];
    screens[j] = tmp;
    selectedIndex = j;
    renderAll();
  }

  function clearAll() {
    if (!confirm("Clear all screens?")) return;
    screens = [];
    selectedIndex = 0;
    renderAll();
  }

  function loadSample() {
    screens = JSON.parse(JSON.stringify(SAMPLE));
    selectedIndex = 0;
    renderAll();
    showToast("Loaded sample (6 screens)");
  }

  function importJson(text) {
    try {
      const parsed = JSON.parse(text);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      // sanitize: ensure all known fields present
      screens = arr.map((it) => {
        const out = emptyScreen();
        FIELDS.forEach((f) => {
          if (it && Object.prototype.hasOwnProperty.call(it, f)) out[f] = it[f] ?? "";
        });
        return out;
      });
      selectedIndex = 0;
      renderAll();
      showToast(`Imported ${screens.length} screen${screens.length === 1 ? "" : "s"}`);
    } catch (e) {
      alert("Invalid JSON: " + e.message);
    }
  }

  function exportJson() {
    const text = JSON.stringify(screens, null, 2);
    jsonOutput.value = text;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else alert(text);
  }

  async function copyJson() {
    const text = JSON.stringify(screens, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied JSON to clipboard");
    } catch {
      jsonOutput.value = text;
      dlg.showModal();
    }
  }

  function downloadJson() {
    const text = JSON.stringify(screens, null, 2);
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "onboarding.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ---- form binding ----
  function onFieldInput(e) {
    const el = e.target;
    const name = el.name;
    if (!name) return;
    const s = screens[selectedIndex];
    if (!s) return;

    // color picker → text
    if (name.endsWith("_picker")) {
      const target = name.replace("_picker", "");
      s[target] = el.value.toUpperCase();
      const textEl = form.elements[target];
      if (textEl) textEl.value = s[target];
      renderPreview();
      renderList();
      save();
      return;
    }

    // text → state
    if (FIELDS.includes(name)) {
      s[name] = el.value;

      // mirror text color → color picker if valid hex
      if (COLOR_FIELDS.includes(name)) {
        const picker = form.elements[name + "_picker"];
        if (picker) {
          const norm = normalizeColor(el.value);
          if (/^#[0-9A-F]{6}$/.test(norm)) picker.value = norm;
        }
      }

      // re-render list when title/subtitle change
      if (name === "title" || name === "subtitle") renderList();
      renderPreview();
      save();
    }
  }

  // ---- size segment ----
  function setSize(size) {
    device.className = "device iphone size-" + size;
    $$(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.size === size));
  }

  // ---- events ----
  function bindEvents() {
    $("#btn-add").addEventListener("click", addScreen);
    $("#btn-duplicate").addEventListener("click", duplicateScreen);
    $("#btn-delete").addEventListener("click", deleteScreen);
    $("#btn-up").addEventListener("click", () => moveScreen(-1));
    $("#btn-down").addEventListener("click", () => moveScreen(1));
    $("#btn-clear").addEventListener("click", clearAll);
    $("#btn-load-sample").addEventListener("click", loadSample);
    $("#btn-export").addEventListener("click", exportJson);
    $("#btn-copy").addEventListener("click", copyJson);

    $("#btn-import").addEventListener("click", () => $("#file-import").click());
    $("#file-import").addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => importJson(r.result);
      r.readAsText(f);
      e.target.value = "";
    });

    form.addEventListener("input", onFieldInput);

    $$(".seg-btn").forEach((b) => b.addEventListener("click", () => setSize(b.dataset.size)));

    $("#dlg-copy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(jsonOutput.value);
        showToast("Copied");
      } catch {}
    });
    $("#dlg-download").addEventListener("click", downloadJson);

    // keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea")) return;
      if (e.key === "ArrowUp") { e.preventDefault(); select(Math.max(0, selectedIndex - 1)); }
      if (e.key === "ArrowDown") { e.preventDefault(); select(Math.min(screens.length - 1, selectedIndex + 1)); }
    });

    // graceful video error → fall back to first frame
    bgVideo.addEventListener("error", () => {
      const s = screens[selectedIndex];
      if (!s) return;
      const fallback = s.video_first_frame || s.image_url || s.ani_image_url;
      if (fallback) {
        bgVideo.style.display = "none";
        bgImage.style.display = "block";
        bgImage.src = fallback;
      }
    });
  }

  // ---- init ----
  function init() {
    const saved = load();
    screens = saved && saved.length ? saved : JSON.parse(JSON.stringify(SAMPLE));
    selectedIndex = 0;
    bindEvents();
    renderAll();
  }

  init();
})();
