/* =========================================================
   Lab Maya Asam Basa — Engine Simulasi Kimia & UI
   ========================================================= */

(() => {
  "use strict";

  // ==================== DATA LARUTAN ====================
  const SOLUTIONS = [
    { id: "hcl", name: "Asam Klorida 0,1 M", formula: "HCl(aq)", pH: 1.0, baseColor: "#e0f2fe", meniscus: "#f0f9ff" },
    { id: "lemon", name: "Air Jeruk Nipis", formula: "C₆H₈O₇ (Asam Sitrat)", pH: 2.4, baseColor: "#fef9c3", meniscus: "#fefce8" },
    { id: "vinegar", name: "Asam Cuka 0,1 M", formula: "CH₃COOH(aq)", pH: 2.9, baseColor: "#f1f5f9", meniscus: "#f8fafc" },
    { id: "soda", name: "Air Soda (Karbonat)", formula: "H₂CO₃(aq)", pH: 4.5, baseColor: "#e2e8f0", meniscus: "#f1f5f9" },
    { id: "rain", name: "Air Hujan Alami", formula: "H₂O + CO₂", pH: 5.6, baseColor: "#e0f2fe", meniscus: "#f0f9ff" },
    { id: "water", name: "Aquades (Air Murni)", formula: "H₂O(l)", pH: 7.0, baseColor: "#d9f0ff", meniscus: "#eef8ff" },
    { id: "nacl", name: "Larutan Garam Dapur", formula: "NaCl(aq)", pH: 7.0, baseColor: "#e2f1f8", meniscus: "#f1f9fc" },
    { id: "bakingsoda", name: "Larutan Soda Kue", formula: "NaHCO₃(aq)", pH: 8.3, baseColor: "#f1f5f9", meniscus: "#ffffff" },
    { id: "soap", name: "Air Sabun", formula: "R–COONa(aq)", pH: 9.8, baseColor: "#e0e7ff", meniscus: "#eef2ff" },
    { id: "ammonia", name: "Larutan Amonia 0,1 M", formula: "NH₃(aq)", pH: 11.1, baseColor: "#e2e8f0", meniscus: "#f8fafc" },
    { id: "naoh", name: "Natrium Hidroksida 0,1 M", formula: "NaOH(aq)", pH: 13.0, baseColor: "#e0f2fe", meniscus: "#f0f9ff" }
  ];

  // ==================== DATA KUIS ====================
  const QUIZ_QUESTIONS = [
    {
      q: "Suatu larutan diuji dengan kertas lakmus merah dan biru. Ternyata lakmus merah berubah menjadi biru, sedangkan lakmus biru tetap biru. Sifat larutan tersebut adalah...",
      options: ["Asam kuat", "Asam lemah", "Netral", "Basa"],
      answer: 3,
      explain: "Larutan basa mengubah kertas lakmus merah menjadi biru, sedangkan kertas lakmus biru tetap biru."
    },
    {
      q: "Indikator Fenolftalein (PP) memiliki trayek pH 8,3 – 10,0 (tak berwarna → merah muda). Jika PP diteteskan ke dalam larutan HCl 0,1 M (pH = 1), warna yang tampak adalah...",
      options: ["Merah tua", "Merah muda (pink)", "Tak berwarna", "Kuning cerah"],
      answer: 2,
      explain: "Pada pH < 8,3 (termasuk asam dan netral), indikator Fenolftalein tetap tidak berwarna."
    },
    {
      q: "Sebanyak 25 mL larutan HCl dititrasi dengan larutan NaOH 0,10 M. Titik akhir titrasi tercapai saat volume NaOH yang terpakai tepat 25 mL. Berapakah molaritas larutan HCl tersebut?",
      options: ["0,05 M", "0,10 M", "0,20 M", "0,25 M"],
      answer: 1,
      explain: "Menggunakan rumus Mₐ × Vₐ = Mᵦ × Vᵦ → Mₐ × 25 = 0,10 × 25 → Mₐ = 0,10 M."
    },
    {
      q: "Jika suatu larutan memiliki nilai pH = 3 pada suhu 25°C, maka konsentrasi ion [H⁺] dan nilai pOH larutan tersebut berturut-turut adalah...",
      options: ["10⁻³ M dan pOH = 11", "10⁻¹¹ M dan pOH = 3", "10⁻³ M dan pOH = 7", "10⁻⁷ M dan pOH = 7"],
      answer: 0,
      explain: "pH = -log[H⁺] = 3 sehingga [H⁺] = 10⁻³ M. Karena pH + pOH = 14, maka pOH = 14 - 3 = 11."
    },
    {
      q: "Pada titrasi asam lemah (CH₃COOH) dengan basa kuat (NaOH), pH pada titik ekuivalen berada pada kisaran...",
      options: ["pH < 7 (bersifat asam)", "pH = 7 (tepat netral)", "pH > 7 (bersifat basa)", "pH = 1"],
      answer: 2,
      explain: "Garam CH₃COONa yang terbentuk di titik ekuivalen mengalami hidrolisis anion (CH₃COO⁻), menghasilkan ion OH⁻ sehingga pH > 7 (sekitar 8,7)."
    }
  ];

  // ==================== STATE TAB 1 ====================
  let currentSol = SOLUTIONS[5]; // Aquades default
  let isMysteryMode = false;
  let mysterySol = null;
  let activeIndicator = null;
  let activeIndicatorText = "—";
  let litmusRedResult = "—";
  let litmusBlueResult = "—";
  let phMeterOn = false;
  let observationLogs = [];

  // ==================== HELPER KIMIA ====================
  function getNature(pH) {
    if (pH < 6.8) return pH <= 3 ? "Asam Kuat" : "Asam Lemah";
    if (pH > 7.2) return pH >= 11 ? "Basa Kuat" : "Basa Lemah";
    return "Netral";
  }

  function getSimpleNature(pH) {
    if (pH < 6.8) return "Asam";
    if (pH > 7.2) return "Basa";
    return "Netral";
  }

  function formatSci(val) {
    if (val === 0) return "0";
    const exp = Math.floor(Math.log10(val));
    const mant = val / Math.pow(10, exp);
    return `${mant.toFixed(2)} × 10^(${exp}) M`;
  }

  function getIndicatorColor(ind, pH) {
    switch (ind) {
      case "pp":
        if (pH < 8.3) return { fill: "#e8f4fc", meniscus: "#f5faff", label: "Tak Berwarna (PP)", drop: "#f1f5f9" };
        if (pH < 9.3) return { fill: "#fbcfe8", meniscus: "#fce7f3", label: "Merah Muda Pucat (PP)", drop: "#f472b6" };
        return { fill: "#ec4899", meniscus: "#f472b6", label: "Merah Muda / Magenta (PP)", drop: "#ec4899" };

      case "mm":
        if (pH < 4.4) return { fill: "#ef4444", meniscus: "#f87171", label: "Merah (Metil Merah)", drop: "#ef4444" };
        if (pH <= 6.2) return { fill: "#f97316", meniscus: "#fb923c", label: "Jingga (Metil Merah)", drop: "#f97316" };
        return { fill: "#facc15", meniscus: "#fde047", label: "Kuning (Metil Merah)", drop: "#eab308" };

      case "btb":
        if (pH < 6.0) return { fill: "#facc15", meniscus: "#fde047", label: "Kuning (BTB)", drop: "#eab308" };
        if (pH <= 7.6) return { fill: "#22c55e", meniscus: "#4ade80", label: "Hijau (BTB)", drop: "#22c55e" };
        return { fill: "#2563eb", meniscus: "#60a5fa", label: "Biru (BTB)", drop: "#2563eb" };

      case "cabbage":
        if (pH <= 2.5) return { fill: "#dc2626", meniscus: "#ef4444", label: "Merah Tua (Kubis Ungu)", drop: "#7c3aed" };
        if (pH <= 4.5) return { fill: "#e11d48", meniscus: "#f43f5e", label: "Merah Keunguan (Kubis Ungu)", drop: "#7c3aed" };
        if (pH <= 6.5) return { fill: "#8b5cf6", meniscus: "#a78bfa", label: "Ungu (Kubis Ungu)", drop: "#7c3aed" };
        if (pH <= 7.5) return { fill: "#6366f1", meniscus: "#818cf8", label: "Ungu Kebiruan (Kubis Ungu)", drop: "#7c3aed" };
        if (pH <= 9.5) return { fill: "#0d9488", meniscus: "#2dd4bf", label: "Biru Kehijauan (Kubis Ungu)", drop: "#7c3aed" };
        if (pH <= 11.5) return { fill: "#16a34a", meniscus: "#4ade80", label: "Hijau (Kubis Ungu)", drop: "#7c3aed" };
        return { fill: "#eab308", meniscus: "#facc15", label: "Kuning Kehijauan (Kubis Ungu)", drop: "#7c3aed" };

      default:
        return { fill: currentSol.baseColor, meniscus: currentSol.meniscus, label: "Belum diteteskan", drop: "#38bdf8" };
    }
  }

  // ==================== TOAST ====================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ==================== NAVIGASI TAB ====================
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const target = document.getElementById(`tab-${btn.dataset.tab}`);
      if (target) target.classList.add("active");

      if (btn.dataset.tab === "titrasi") {
        drawTitrationChart();
      }
    });
  });

  // ==================== TAB 1: RENDER RAK LARUTAN ====================
  const solutionListEl = document.getElementById("solution-list");

  function renderSolutionList() {
    solutionListEl.innerHTML = "";
    SOLUTIONS.forEach((sol) => {
      const btn = document.createElement("button");
      btn.className = "solution-btn" + (!isMysteryMode && currentSol.id === sol.id ? " active" : "");
      btn.innerHTML = `
        <div>
          <span class="sol-name">${sol.name}</span>
          <span class="sol-formula">${sol.formula}</span>
        </div>
        <span class="sol-dot" style="background:${sol.baseColor}"></span>
      `;
      btn.addEventListener("click", () => selectSolution(sol, false));
      solutionListEl.appendChild(btn);
    });
  }

  function resetBeakerTools() {
    activeIndicator = null;
    activeIndicatorText = "—";
    litmusRedResult = "—";
    litmusBlueResult = "—";

    document.getElementById("litmus-red-strip").classList.remove("dipped");
    document.getElementById("litmus-blue-strip").classList.remove("dipped");
    document.getElementById("litmus-red-tip").style.backgroundColor = "#f87171";
    document.getElementById("litmus-blue-tip").style.backgroundColor = "#60a5fa";
    document.getElementById("litmus-result-box").textContent = "Belum ada hasil uji lakmus.";
    document.getElementById("indicator-result-box").textContent = "Belum ada indikator diteteskan.";
    document.getElementById("pill-indicator").textContent = "Indikator: Belum diteteskan";
    document.getElementById("pill-litmus").textContent = "Lakmus: Belum dicelupkan";

    document.getElementById("beaker-liquid").setAttribute("fill", currentSol.baseColor);
    document.getElementById("beaker-meniscus").setAttribute("fill", currentSol.meniscus);

    if (phMeterOn) {
      updatePhMeterDisplay();
    } else {
      resetPhDisplay();
    }
  }

  function selectSolution(sol, mystery = false) {
    isMysteryMode = mystery;
    currentSol = sol;

    const nameEl = document.getElementById("current-solution-name");
    const formulaEl = document.getElementById("current-solution-formula");

    if (mystery) {
      nameEl.textContent = "Sampel Misteri X";
      formulaEl.textContent = "Rumus: ??? • Volume: 100 mL";
      document.getElementById("mystery-guess-area").classList.remove("hidden");
      document.getElementById("mystery-feedback").textContent = "";
    } else {
      nameEl.textContent = sol.name;
      formulaEl.textContent = `${sol.formula} • Volume: 100 mL`;
      document.getElementById("mystery-guess-area").classList.add("hidden");
    }

    renderSolutionList();
    resetBeakerTools();
    showToast(mystery ? "Sampel Misteri X dituang ke gelas kimia!" : `${sol.name} dituang ke gelas kimia.`);
  }

  // Tombol Bilas Gelas
  document.getElementById("btn-rinse").addEventListener("click", () => {
    phMeterOn = false;
    document.getElementById("ph-probe").classList.remove("dipped");
    document.getElementById("ph-led").classList.remove("on");
    document.getElementById("btn-toggle-phmeter").textContent = "Celupkan Probe pH";
    resetBeakerTools();
    showToast("Gelas kimia dibilas bersih.");
  });

  // Tombol Larutan Misteri
  document.getElementById("btn-new-mystery").addEventListener("click", () => {
    const pick = SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)];
    mysterySol = pick;
    selectSolution(pick, true);
  });

  document.querySelectorAll("[data-guess]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isMysteryMode || !mysterySol) return;
      const guess = btn.dataset.guess;
      const actual = getSimpleNature(mysterySol.pH);
      const fb = document.getElementById("mystery-feedback");
      if (guess === actual) {
        fb.className = "feedback-inline feedback-ok";
        fb.textContent = `✅ Benar! Sampel X adalah ${mysterySol.name} (pH ${mysterySol.pH.toFixed(1)}, bersifat ${actual}).`;
      } else {
        fb.className = "feedback-inline feedback-err";
        fb.textContent = `❌ Kurang tepat. Coba uji lagi dengan kertas lakmus, indikator, atau pH meter!`;
      }
    });
  });

  // ==================== KERTAS LAKMUS ====================
  document.getElementById("btn-litmus-red").addEventListener("click", () => {
    const strip = document.getElementById("litmus-red-strip");
    const tip = document.getElementById("litmus-red-tip");
    strip.classList.add("dipped");

    const pH = currentSol.pH;
    if (pH > 7.2) {
      tip.style.backgroundColor = "#3b82f6";
      litmusRedResult = "Berubah Biru";
    } else {
      tip.style.backgroundColor = "#ef4444";
      litmusRedResult = "Tetap Merah";
    }
    updateLitmusUI();
  });

  document.getElementById("btn-litmus-blue").addEventListener("click", () => {
    const strip = document.getElementById("litmus-blue-strip");
    const tip = document.getElementById("litmus-blue-tip");
    strip.classList.add("dipped");

    const pH = currentSol.pH;
    if (pH < 6.8) {
      tip.style.backgroundColor = "#ef4444";
      litmusBlueResult = "Berubah Merah";
    } else {
      tip.style.backgroundColor = "#3b82f6";
      litmusBlueResult = "Tetap Biru";
    }
    updateLitmusUI();
  });

  function updateLitmusUI() {
    const box = document.getElementById("litmus-result-box");
    box.innerHTML = `<strong>Lakmus Merah:</strong> ${litmusRedResult}<br><strong>Lakmus Biru:</strong> ${litmusBlueResult}`;
    document.getElementById("pill-litmus").textContent = `Lakmus: M (${litmusRedResult}), B (${litmusBlueResult})`;
  }

  // ==================== INDIKATOR CAIR ====================
  document.querySelectorAll("[data-indicator]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ind = btn.dataset.indicator;
      activeIndicator = ind;
      const res = getIndicatorColor(ind, currentSol.pH);
      activeIndicatorText = res.label;

      // Animasi pipet tetes
      const dropper = document.getElementById("dropper-el");
      document.getElementById("dropper-liquid").style.background = res.drop;
      document.getElementById("drop-falling").style.background = res.drop;

      dropper.classList.add("active");
      dropper.classList.remove("dripping");
      void dropper.offsetWidth; // reflow untuk restart animasi
      dropper.classList.add("dripping");

      setTimeout(() => {
        document.getElementById("beaker-liquid").setAttribute("fill", res.fill);
        document.getElementById("beaker-meniscus").setAttribute("fill", res.meniscus);
        document.getElementById("indicator-result-box").innerHTML = `<strong>Warna Teramati:</strong> ${res.label}`;
        document.getElementById("pill-indicator").textContent = `Indikator: ${res.label}`;
      }, 360);

      setTimeout(() => {
        dropper.classList.remove("active", "dripping");
      }, 1050);
    });
  });

  // ==================== pH METER DIGITAL ====================
  function resetPhDisplay() {
    document.getElementById("ph-digital-value").textContent = "--.--";
    document.getElementById("ph-pointer").classList.add("hidden");
    const badge = document.getElementById("ph-nature-badge");
    badge.className = "nature-badge";
    badge.textContent = "Belum Diukur";
    document.getElementById("val-h-conc").textContent = "—";
    document.getElementById("val-oh-conc").textContent = "—";
    document.getElementById("val-poh").textContent = "—";
    document.getElementById("val-conclusion").textContent = "Uji dengan alat dulu";
  }

  function updatePhMeterDisplay() {
    const pH = currentSol.pH;
    const pOH = 14 - pH;
    const hConc = Math.pow(10, -pH);
    const ohConc = Math.pow(10, -pOH);
    const nature = getNature(pH);
    const simple = getSimpleNature(pH);

    document.getElementById("ph-digital-value").textContent = pH.toFixed(2);
    const pointer = document.getElementById("ph-pointer");
    pointer.classList.remove("hidden");
    pointer.style.left = `${(pH / 14) * 100}%`;

    const badge = document.getElementById("ph-nature-badge");
    badge.textContent = `${nature} (pH ${pH.toFixed(1)})`;
    badge.className = "nature-badge " + (simple === "Asam" ? "acid" : simple === "Basa" ? "base" : "neutral");

    document.getElementById("val-h-conc").textContent = formatSci(hConc);
    document.getElementById("val-oh-conc").textContent = formatSci(ohConc);
    document.getElementById("val-poh").textContent = pOH.toFixed(2);
    document.getElementById("val-conclusion").textContent = nature;
  }

  document.getElementById("btn-toggle-phmeter").addEventListener("click", () => {
    phMeterOn = !phMeterOn;
    const probe = document.getElementById("ph-probe");
    const led = document.getElementById("ph-led");
    const btn = document.getElementById("btn-toggle-phmeter");

    if (phMeterOn) {
      probe.classList.add("dipped");
      led.classList.add("on");
      btn.textContent = "Angkat Probe pH";
      setTimeout(updatePhMeterDisplay, 320);
    } else {
      probe.classList.remove("dipped");
      led.classList.remove("on");
      btn.textContent = "Celupkan Probe pH";
      resetPhDisplay();
    }
  });

  // ==================== TAB 3: DATA PENGAMATAN ====================
  function loadLogs() {
    try {
      const saved = localStorage.getItem("lab_maya_asam_basa_logs");
      if (saved) observationLogs = JSON.parse(saved);
    } catch {
      observationLogs = [];
    }
    renderLogs();
  }

  function saveLogs() {
    try {
      localStorage.setItem("lab_maya_asam_basa_logs", JSON.stringify(observationLogs));
    } catch {
      // ignore storage quota errors
    }
  }

  function renderLogs() {
    const tbody = document.getElementById("log-table-body");
    document.getElementById("log-count").textContent = observationLogs.length;

    if (observationLogs.length === 0) {
      tbody.innerHTML = `
        <tr class="empty-row">
          <td colspan="7">Belum ada data pengamatan. Lakukan pengujian di tab <strong>Uji Indikator &amp; pH</strong> lalu klik <strong>Catat Pengamatan</strong>.</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = observationLogs
      .map(
        (row, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${row.name}</strong></td>
        <td>${row.litmusRed}</td>
        <td>${row.litmusBlue}</td>
        <td>${row.indicator}</td>
        <td class="mono">${row.pH}</td>
        <td>${row.nature}</td>
      </tr>
    `
      )
      .join("");
  }

  document.getElementById("btn-record-log").addEventListener("click", () => {
    const displayName = isMysteryMode ? "Sampel Misteri X" : currentSol.name;
    const measuredPh = phMeterOn ? currentSol.pH.toFixed(2) : "Belum diukur";
    const nature = phMeterOn ? getNature(currentSol.pH) : getSimpleNature(currentSol.pH) + " (perkiraan)";

    observationLogs.push({
      name: displayName,
      litmusRed: litmusRedResult,
      litmusBlue: litmusBlueResult,
      indicator: activeIndicatorText,
      pH: measuredPh,
      nature
    });

    saveLogs();
    renderLogs();
    showToast(`Data "${displayName}" dicatat ke tabel pengamatan!`);
  });

  document.getElementById("btn-clear-log").addEventListener("click", () => {
    observationLogs = [];
    saveLogs();
    renderLogs();
    showToast("Semua data pengamatan dihapus.");
  });

  document.getElementById("btn-print-report").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    if (observationLogs.length === 0) {
      showToast("Tabel pengamatan masih kosong.");
      return;
    }
    const headers = ["No", "Nama Larutan", "Lakmus Merah", "Lakmus Biru", "Indikator Cair", "pH Terukur", "Sifat Larutan"];
    const rows = observationLogs.map((r, i) => [i + 1, r.name, r.litmusRed, r.litmusBlue, r.indicator, r.pH, r.nature]);
    const csv = [headers, ...rows]
      .map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan-praktikum-asam-basa.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("File CSV laporan berhasil diunduh.");
  });

  // ==================== TAB 2: SIMULASI TITRASI ====================
  const TIT_VA = 25.0; // mL analit
  const TIT_MB = 0.1; // M NaOH
  const KA_CH3COOH = 1.8e-5;
  const KW = 1e-14;

  let titState = {
    analyte: "hcl",
    indicator: "pp",
    unknownMa: 0.1,
    volAdded: 0,
    points: [],
    autoTimer: null
  };

  function pickRandomMa() {
    // Nilai realistis antara 0.070 M sampai 0.140 M (kelipatan 0.005 M)
    const steps = Math.floor(Math.random() * 15); // 0..14
    return Number((0.07 + steps * 0.005).toFixed(3));
  }

  function calculateTitrationPH(analyte, Ma, Va, Mb, Vb) {
    const totalVol = Va + Vb;
    const molesAcid = Ma * Va;
    const molesBase = Mb * Vb;

    if (analyte === "hcl") {
      // Asam Kuat + Basa Kuat (solusi eksak kesetimbangan muatan)
      const diff = (molesAcid - molesBase) / totalVol; // Ca_eff - Cb_eff
      if (Math.abs(diff) < 1e-12) return 7.0;
      if (diff > 0) {
        const h = 0.5 * (diff + Math.sqrt(diff * diff + 4 * KW));
        return -Math.log10(h);
      } else {
        const excessOh = -diff;
        const oh = 0.5 * (excessOh + Math.sqrt(excessOh * excessOh + 4 * KW));
        return 14 + Math.log10(oh);
      }
    } else {
      // Asam Lemah (CH3COOH) + Basa Kuat (NaOH)
      if (Vb === 0) {
        const h = 0.5 * (-KA_CH3COOH + Math.sqrt(KA_CH3COOH * KA_CH3COOH + 4 * KA_CH3COOH * Ma));
        return -Math.log10(h);
      }
      if (molesBase < molesAcid - 1e-7) {
        // Daerah buffer (Henderson-Hasselbalch)
        const ha = (molesAcid - molesBase) / totalVol;
        const aMinus = molesBase / totalVol;
        const pKa = -Math.log10(KA_CH3COOH);
        return pKa + Math.log10(aMinus / ha);
      }
      if (Math.abs(molesBase - molesAcid) <= 1e-7) {
        // Titik ekuivalen: hidrolisis garam CH3COO-
        const cSalt = molesAcid / totalVol;
        const kb = KW / KA_CH3COOH;
        const oh = Math.sqrt(kb * cSalt);
        return 14 + Math.log10(oh);
      }
      // Kelebihan basa kuat
      const excessOh = (molesBase - molesAcid) / totalVol;
      return 14 + Math.log10(excessOh);
    }
  }

  function resetTitration() {
    stopAutoDrip();
    titState.analyte = document.getElementById("titration-analyte").value;
    titState.indicator = document.getElementById("titration-indicator").value;
    titState.unknownMa = pickRandomMa();
    titState.volAdded = 0;
    const pH0 = calculateTitrationPH(titState.analyte, titState.unknownMa, TIT_VA, TIT_MB, 0);
    titState.points = [{ v: 0, pH: pH0 }];

    document.getElementById("input-molarity").value = "";
    document.getElementById("molarity-feedback").textContent = "";

    const analyteName = titState.analyte === "hcl" ? "HCl" : "CH₃COOH";
    const indName = titState.indicator === "pp" ? "Fenolftalein" : "Bromtimol Biru";
    document.getElementById("titration-setup-desc").textContent =
      `Analit: 25,0 mL ${analyteName} (Molaritas: ?) + Indikator ${indName}`;

    updateTitrationUI();
  }

  function addTitran(deltaVol) {
    if (titState.volAdded >= 50) {
      stopAutoDrip();
      showToast("Buret sudah kosong (50,0 mL). Silakan reset titrasi.");
      return;
    }

    // Tambah secara bertahap kecil bila lonjakan besar agar kurva mulus
    const steps = deltaVol >= 1 ? Math.ceil(deltaVol / 0.25) : 1;
    const stepSize = deltaVol / steps;

    for (let i = 0; i < steps; i++) {
      titState.volAdded = Math.min(50, Number((titState.volAdded + stepSize).toFixed(3)));
      const pH = calculateTitrationPH(
        titState.analyte,
        titState.unknownMa,
        TIT_VA,
        TIT_MB,
        titState.volAdded
      );
      titState.points.push({ v: titState.volAdded, pH });
    }

    animateTitrationDrop();
    updateTitrationUI();
  }

  function animateTitrationDrop() {
    const drop = document.getElementById("titration-drop");
    drop.setAttribute("opacity", "1");
    drop.setAttribute("cy", "222");
    setTimeout(() => drop.setAttribute("cy", "268"), 60);
    setTimeout(() => drop.setAttribute("opacity", "0"), 190);
  }

  function updateTitrationUI() {
    const last = titState.points[titState.points.length - 1];
    const pH = last.pH;
    const indColor = getIndicatorColor(titState.indicator, pH);

    document.getElementById("tit-vol").textContent = `${titState.volAdded.toFixed(2)} mL`;
    document.getElementById("tit-ph").textContent = pH.toFixed(2);
    document.getElementById("tit-color-label").textContent = indColor.label.split(" (")[0];

    // Warna cairan di Erlenmeyer
    document.getElementById("flask-liquid").setAttribute("fill", indColor.fill);

    // Tinggi cairan di Buret (0 mL -> y=34, h=150; 50 mL -> y=184, h=0)
    const fracUsed = titState.volAdded / 50;
    const newY = 34 + fracUsed * 150;
    const newH = Math.max(0, 150 - fracUsed * 150);
    const buretLiq = document.getElementById("buret-liquid");
    buretLiq.setAttribute("y", newY.toFixed(1));
    buretLiq.setAttribute("height", newH.toFixed(1));

    // Status chip
    const chip = document.getElementById("tit-status-chip");
    const eqVol = (titState.unknownMa * TIT_VA) / TIT_MB;
    if (Math.abs(titState.volAdded - eqVol) <= 0.35) {
      chip.textContent = "Dekat Titik Ekuivalen!";
      chip.style.background = "#fce7f3";
      chip.style.color = "#be185d";
    } else if (titState.volAdded > eqVol + 0.35) {
      chip.textContent = "Lewat Titik Ekuivalen";
      chip.style.background = "#dbeafe";
      chip.style.color = "#1d4ed8";
    } else {
      chip.textContent = "Berlangsung";
      chip.style.background = "#eff6ff";
      chip.style.color = "#2563eb";
    }

    drawTitrationChart();
  }

  function stopAutoDrip() {
    if (titState.autoTimer) {
      clearInterval(titState.autoTimer);
      titState.autoTimer = null;
      document.getElementById("btn-auto-drip").textContent = "▶ Buka Keran (Auto)";
      document.getElementById("buret-valve").setAttribute("fill", "#0ea5e9");
    }
  }

  document.getElementById("btn-auto-drip").addEventListener("click", () => {
    if (titState.autoTimer) {
      stopAutoDrip();
    } else {
      document.getElementById("btn-auto-drip").textContent = "⏸ Tutup Keran";
      document.getElementById("buret-valve").setAttribute("fill", "#22c55e");
      titState.autoTimer = setInterval(() => addTitran(0.2), 180);
    }
  });

  document.querySelectorAll("[data-add-vol]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopAutoDrip();
      addTitran(parseFloat(btn.dataset.addVol));
    });
  });

  document.getElementById("btn-titration-reset").addEventListener("click", () => {
    resetTitration();
    showToast("Titrasi direset dengan sampel konsentrasi baru.");
  });

  document.getElementById("titration-analyte").addEventListener("change", resetTitration);
  document.getElementById("titration-indicator").addEventListener("change", () => {
    titState.indicator = document.getElementById("titration-indicator").value;
    const analyteName = titState.analyte === "hcl" ? "HCl" : "CH₃COOH";
    const indName = titState.indicator === "pp" ? "Fenolftalein" : "Bromtimol Biru";
    document.getElementById("titration-setup-desc").textContent =
      `Analit: 25,0 mL ${analyteName} (Molaritas: ?) + Indikator ${indName}`;
    updateTitrationUI();
  });

  document.getElementById("btn-check-molarity").addEventListener("click", () => {
    const val = parseFloat(document.getElementById("input-molarity").value);
    const fb = document.getElementById("molarity-feedback");
    if (isNaN(val)) {
      fb.className = "feedback-inline feedback-err";
      fb.textContent = "Masukkan angka molaritas terlebih dahulu.";
      return;
    }
    const diff = Math.abs(val - titState.unknownMa);
    const eqVol = ((titState.unknownMa * TIT_VA) / TIT_MB).toFixed(2);
    if (diff <= 0.008) {
      fb.className = "feedback-inline feedback-ok";
      fb.textContent = `✅ Tepat sekali! Molaritas sebenarnya adalah ${titState.unknownMa.toFixed(3)} M (Titik ekuivalen pada ${eqVol} mL NaOH).`;
    } else {
      fb.className = "feedback-inline feedback-err";
      fb.textContent = `❌ Belum tepat (selisih terlalu besar). Periksa volume NaOH tepat saat warna indikator berubah permanen, lalu hitung Mₐ = (0,10 × Vᵦ) / 25.`;
    }
  });

  // ==================== CANVAS KURVA TITRASI ====================
  function drawTitrationChart() {
    const canvas = document.getElementById("titration-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const pad = { top: 22, right: 24, bottom: 44, left: 48 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);

    const xOf = (v) => pad.left + (v / 50) * plotW;
    const yOf = (pH) => pad.top + (1 - pH / 14) * plotH;

    // Pita trayek indikator
    const band = titState.indicator === "pp" ? [8.3, 10.0] : [6.0, 7.6];
    ctx.fillStyle = "rgba(34, 197, 94, 0.14)";
    ctx.fillRect(pad.left, yOf(band[1]), plotW, yOf(band[0]) - yOf(band[1]));

    // Grid horizontal (pH 0..14)
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.font = "11px Inter, sans-serif";
    ctx.fillStyle = "#64748b";

    for (let p = 0; p <= 14; p += 2) {
      const y = yOf(p);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(String(p), pad.left - 8, y);
    }

    // Grid vertikal (Volume 0..50 mL)
    for (let v = 0; v <= 50; v += 10) {
      const x = xOf(v);
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, h - pad.bottom);
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(`${v}`, x, h - pad.bottom + 8);
    }

    // Garis pH 7 putus-putus
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(pad.left, yOf(7));
    ctx.lineTo(w - pad.right, yOf(7));
    ctx.stroke();
    ctx.restore();

    // Sumbu utama
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top);
    ctx.lineTo(pad.left, h - pad.bottom);
    ctx.lineTo(w - pad.right, h - pad.bottom);
    ctx.stroke();

    // Label sumbu
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Volume NaOH 0,10 M (mL)", pad.left + plotW / 2, h - 14);

    ctx.save();
    ctx.translate(16, pad.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("pH Larutan", 0, 0);
    ctx.restore();

    // Gambar kurva titrasi
    if (titState.points.length > 0) {
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      titState.points.forEach((pt, idx) => {
        const x = xOf(pt.v);
        const y = yOf(pt.pH);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Titik terkini
      const last = titState.points[titState.points.length - 1];
      ctx.fillStyle = "#ec4899";
      ctx.beginPath();
      ctx.arc(xOf(last.v), yOf(last.pH), 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // ==================== TAB 4: KUIS EVALUASI ====================
  function renderQuiz() {
    const container = document.getElementById("quiz-container");
    container.innerHTML = QUIZ_QUESTIONS.map(
      (item, qIdx) => `
      <div class="quiz-item" data-q="${qIdx}">
        <div class="quiz-q">${qIdx + 1}. ${item.q}</div>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, oIdx) => `
            <label class="quiz-opt">
              <input type="radio" name="q-${qIdx}" value="${oIdx}" />
              <span>${opt}</span>
            </label>
          `
            )
            .join("")}
        </div>
        <div class="quiz-explain hidden" id="explain-${qIdx}"></div>
      </div>
    `
    ).join("");
    document.getElementById("quiz-score-chip").textContent = `Skor: 0 / ${QUIZ_QUESTIONS.length}`;
  }

  document.getElementById("btn-submit-quiz").addEventListener("click", () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((item, qIdx) => {
      const selected = document.querySelector(`input[name="q-${qIdx}"]:checked`);
      const options = document.querySelectorAll(`.quiz-item[data-q="${qIdx}"] .quiz-opt`);
      options.forEach((el) => el.classList.remove("correct", "wrong"));

      const explainEl = document.getElementById(`explain-${qIdx}`);
      explainEl.classList.remove("hidden");

      if (selected) {
        const val = parseInt(selected.value, 10);
        if (val === item.answer) {
          score++;
          options[val].classList.add("correct");
          explainEl.textContent = `✅ Benar! ${item.explain}`;
        } else {
          options[val].classList.add("wrong");
          options[item.answer].classList.add("correct");
          explainEl.textContent = `❌ Kurang tepat. ${item.explain}`;
        }
      } else {
        options[item.answer].classList.add("correct");
        explainEl.textContent = `ℹ️ Belum dijawab. ${item.explain}`;
      }
    });

    document.getElementById("quiz-score-chip").textContent = `Skor: ${score} / ${QUIZ_QUESTIONS.length}`;
    showToast(`Kuis diperiksa! Skor kamu: ${score} dari ${QUIZ_QUESTIONS.length}.`);
  });

  document.getElementById("btn-reset-quiz").addEventListener("click", () => {
    renderQuiz();
    showToast("Kuis diulang.");
  });

  // ==================== INISIALISASI ====================
  renderSolutionList();
  selectSolution(SOLUTIONS[5], false);
  loadLogs();
  resetTitration();
  renderQuiz();
})();
