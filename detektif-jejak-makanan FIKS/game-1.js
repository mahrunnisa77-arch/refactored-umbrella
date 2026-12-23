(function (global) {
  "use strict";

  const Engine = global.EngineGame;
  const Logger = global.LoggerAsesmen;

  const STATES = {
    INTRO: "STATE_INTRO",
    FOOD_SELECT: "STATE_FOOD_SELECT",
    GROUP_SELECT: "STATE_GROUP_SELECT",
    REASON_SELECT: "STATE_REASON_SELECT",
    FEEDBACK: "STATE_FEEDBACK",
    SUMMARY: "STATE_SUMMARY"
  };

  // Menggunakan file ilustrasi yang dilampirkan serta gambar Dora/sapi/harimau yang telah dibuat
  const IMAGE_SOURCES = {
    dora: {
      primary: "image_generation_content/13505845787093138476",
      local: "assets/img/dora.png"
    },
    animal_sapi: {
      primary: "image_generation_content/1517175381219465147",
      local: "assets/img/hewan/sapi.png"
    },
    animal_kambing: {
      primary: "kambing.jpeg",
      local: "assets/img/hewan/kambing.jpeg"
    },
    animal_kelinci: {
      primary: "kelinci.jpeg",
      local: "assets/img/hewan/kelinci.jpeg"
    },
    animal_harimau: {
      primary: "image_generation_content/5911643418406604488",
      local: "assets/img/hewan/harimau.png"
    },
    animal_buaya: {
      primary: "buaya.png",
      local: "assets/img/hewan/buaya.png"
    },
    animal_ayam: {
      primary: "ayam.jpg",
      local: "assets/img/hewan/ayam.jpg"
    },
    animal_bebek: {
      primary: "bebek.png",
      local: "assets/img/hewan/bebek.png"
    },
    animal_bebek: {
      primary: "bebek.png",
      local: "assets/img/hewan/bebek.png"
	},
    food_rumput: {
      primary: "image_generation_content/16365541689692362180",
      local: "assets/img/makanan/rumput.jpg"
    },
    food_rumput_daun: {
      primary: "image_generation_content/16365541689692362180",
      local: "assets/img/makanan/rumput_daun.jpg"
    },
    food_wortel_sayur: {
      primary: "image_generation_content/16365541689692362180",
      local: "assets/img/makanan/wortel_sayur.jpg"
    },
    food_daging: {
      primary: "daging.jpg",
      local: "assets/img/makanan/daging.jpg"
    },
    food_ikan: {
      primary: "ikan.jpg",
      local: "assets/img/makanan/ikan.jpg"
    },
    food_cacing: {
      primary: "cacing.jpg",
      local: "assets/img/makanan/cacing.jpg"
    },
    food_padi: {
      primary: "biji-bijian dan padi.jpg",
      local: "assets/img/makanan/biji-bijian dan padi.jpg"
    }
  };

  const GROUP_OPTIONS = [
    {
      id: "herbivora",
      label: "Herbivora",
      sublabel: "Pemakan Tumbuhan",
      bgColor: "#15803d"
    },
    {
      id: "karnivora",
      label: "Karnivora",
      sublabel: "Pemakan Daging",
      bgColor: "#b91c1c"
    },
    {
      id: "omnivora",
      label: "Omnivora",
      sublabel: "Tumbuhan & Hewan",
      bgColor: "#1d4ed8"
    }
  ];

  const FALLBACK_MISSIONS = [
    {
      id: "sapi",
      namaHewan: "Sapi",
      familiarityOrder: 1,
      hewanImgKey: "animal_sapi",
      makananUtama: { id: "rumput", label: "Rumput", imgKey: "food_rumput" },
      distraktorMakanan: [
        { id: "daging", label: "Daging", imgKey: "food_daging" },
        { id: "ikan", label: "Ikan", imgKey: "food_ikan" }
      ],
      kelompokKunci: "herbivora",
      opsiAlasan: [
        { id: "tumbuhan_saja", teks: "Makan rumput / tumbuhan", cocokKelompok: "herbivora" },
        { id: "daging_ikan", teks: "Makan daging atau ikan", cocokKelompok: "karnivora" },
        { id: "tumbuhan_hewan", teks: "Makan tumbuhan & hewan kecil", cocokKelompok: "omnivora" }
      ],
      narasiSoalMakanan: "Ini sapi. Mana makanan utama sapi?",
      narasiSoalKelompok: "Sapi makan rumput. Pilih gerbang kelompok yang tepat untuk sapi.",
      narasiSoalAlasan: "Pilih alasan yang sesuai dengan makanan dan kelompok sapi.",
      narasiBenar: "Sapi makan rumput. Hewan pemakan tumbuhan disebut herbivora.",
      narasiSalahMakanan: "Coba perhatikan lagi, apa makanan utama sapi?",
      narasiSalahKelompok: "Coba ingat lagi, sapi makan tumbuhan. Kelompok mana yang tepat?"
    }
  ];

  function sameOrderById(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if ((a[i] && a[i].id) !== (b[i] && b[i].id)) return false;
    }
    return true;
  }

  function controlledShuffle(list, previousOrder) {
    const base = Array.isArray(list) ? list.slice() : [];
    if (base.length <= 1) return base;

    let candidate = base.slice();
    for (let guard = 0; guard < 8; guard++) {
      for (let i = candidate.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = candidate[i];
        candidate[i] = candidate[j];
        candidate[j] = tmp;
      }
      if (!sameOrderById(candidate, previousOrder)) {
        return candidate;
      }
    }

    return candidate.slice(1).concat(candidate.slice(0, 1));
  }

  function buildGroupHintTier2(kelompokKunci) {
    if (kelompokKunci === "herbivora") {
      return "Petunjuk: makanan utamanya tumbuhan saja. Perhatikan gerbang Herbivora.";
    }
    if (kelompokKunci === "karnivora") {
      return "Petunjuk: makanan utamanya daging atau ikan. Perhatikan gerbang Karnivora.";
    }
    return "Petunjuk: makan tumbuhan sekaligus hewan kecil. Perhatikan gerbang Omnivora.";
  }

  const Game1 = {
    state: STATES.INTRO,
    missions: [],
    missionIndex: 0,
    shuffledFoodOptions: [],
    shuffledReasonOptions: [],
    _lastFoodOrder: null,
    _lastReasonOrder: null,
    selectedFood: null,
    selectedGroup: null,
    selectedReason: null,
    foodHintLevel: 0,
    groupHintLevel: 0,
    isCorrectChoice: false,
    feedbackMode: "neutral",
    conceptExplanation: "",
    activeNarrationText: "",
    activeAudioSrc: null,
    transitionTimer: 0,
    pulseTimer: 0,

    init() {
      Engine.initCanvas("gameCanvas", 1024, 640);
      const rawMissions =
        Array.isArray(global.MisiHewanData) && global.MisiHewanData.length > 0
          ? global.MisiHewanData
          : FALLBACK_MISSIONS;

      this.missions = rawMissions
        .slice()
        .sort((a, b) => (a.familiarityOrder || 99) - (b.familiarityOrder || 99));

      this._preloadAssets();
      this._bindUIControls();
      this.enterState(STATES.INTRO);
      Engine.startLoop((dt) => this.update(dt), (ctx) => this.render(ctx));
    },

    _registerImageKey(key, localPath) {
      const mapping = IMAGE_SOURCES[key];
      if (mapping) {
        Engine.loadImage(key, mapping.primary, mapping.local || localPath);
      } else {
        Engine.loadImage(key, localPath);
      }
    },

    _preloadAssets() {
      this._registerImageKey("dora", "assets/img/dora.png");

      this.missions.forEach((m) => {
        this._registerImageKey(m.hewanImgKey, `assets/img/hewan/${m.id}.png`);
        if (m.makananUtama && m.makananUtama.imgKey) {
          this._registerImageKey(
            m.makananUtama.imgKey,
            `assets/img/makanan/${m.makananUtama.id}.png`
          );
        }
        (m.distraktorMakanan || []).forEach((d) => {
          if (d.imgKey) {
            this._registerImageKey(d.imgKey, `assets/img/makanan/${d.id}.png`);
          }
        });
      });
    },

    _bindUIControls() {
      const slowBtn = document.getElementById("btn-slow-mode");
      const switchBtn = document.getElementById("btn-switch-mode");
      const replayBtn = document.getElementById("btn-replay-audio");
      const openSummaryBtn = document.getElementById("btn-open-summary");
      const closeSummaryBtn = document.getElementById("btn-close-summary");
      const exportJsonBtn = document.getElementById("btn-export-json");

      if (slowBtn) {
        slowBtn.addEventListener("click", () => {
          const next = !Engine.slowMode;
          Engine.setSlowMode(next);
          slowBtn.setAttribute("aria-pressed", String(next));
          slowBtn.textContent = next ? "Kecepatan: Lambat" : "Kecepatan: Normal";
          if (this.activeNarrationText) {
            Engine.playAudio(this.activeAudioSrc, this.activeNarrationText);
          }
        });
      }

      if (switchBtn) {
        switchBtn.addEventListener("click", () => {
          const next = !Engine.singleSwitchMode;
          Engine.setSingleSwitchMode(next);
          switchBtn.setAttribute("aria-pressed", String(next));
          switchBtn.textContent = next
            ? "Satu Tombol (Scan): Aktif"
            : "Satu Tombol (Scan): Mati";
        });
      }

      if (replayBtn) {
        replayBtn.addEventListener("click", () => {
          if (this.activeNarrationText) {
            Engine.playAudio(this.activeAudioSrc, this.activeNarrationText);
          }
        });
      }

      if (openSummaryBtn) {
        openSummaryBtn.addEventListener("click", () => {
          this.openTeacherSummaryPanel(true);
        });
      }

      if (closeSummaryBtn) {
        closeSummaryBtn.addEventListener("click", () => {
          this.openTeacherSummaryPanel(false);
        });
      }

      if (exportJsonBtn) {
        exportJsonBtn.addEventListener("click", () => {
          this._downloadLocalEvidenceJSON();
        });
      }
    },

    getCurrentMission() {
      return this.missions[this.missionIndex] || this.missions[0];
    },

    _prepareMissionOptions(mission) {
      const foodPool = [mission.makananUtama].concat(mission.distraktorMakanan || []);
      this.shuffledFoodOptions = controlledShuffle(foodPool, this._lastFoodOrder);
      this._lastFoodOrder = this.shuffledFoodOptions.slice();

      this.shuffledReasonOptions = controlledShuffle(
        mission.opsiAlasan || [],
        this._lastReasonOrder
      );
      this._lastReasonOrder = this.shuffledReasonOptions.slice();

      this.selectedFood = null;
      this.selectedGroup = null;
      this.selectedReason = null;
      this.foodHintLevel = 0;
      this.groupHintLevel = 0;
      this.conceptExplanation = "";

      if (Logger) {
        Logger.beginMissionLog(this.missionIndex, mission);
      }
    },

    _setNarration(audioSrc, text) {
      this.activeAudioSrc = audioSrc || null;
      this.activeNarrationText = text || "";
      Engine.playAudio(this.activeAudioSrc, this.activeNarrationText);
    },

    enterState(nextState, opts) {
      this.state = nextState;
      Engine.clearHitboxes();

      const mission = this.getCurrentMission();
      const options = opts || {};
      this.transitionTimer = Engine.getTransitionDelay(0.45);

      if (nextState === STATES.INTRO) {
        this._setNarration(
          "assets/audio/narasi/intro.mp3",
          "Halo, aku Dora. Ayo bantu mencari makanan dan kelompok hewan di kebun binatang."
        );

        Engine.registerHitbox({
          id: "start_mission",
          x: 312,
          y: 455,
          w: 400,
          h: 92,
          label: "MULAI MISI BARU",
          sublabel: "Tekan SPASI atau Sentuh",
          bgColor: "#15803d",
          onSelect: () => {
            if (Logger) {
              Logger.resetSession();
            }
            this.missionIndex = 0;
            this._prepareMissionOptions(this.getCurrentMission());
            this.enterState(STATES.FOOD_SELECT);
          }
        });
      } else if (nextState === STATES.FOOD_SELECT) {
        if (options.resetMission) {
          this._prepareMissionOptions(mission);
        }

        const promptText =
          this.foodHintLevel >= 2
            ? `Petunjuk: perhatikan makanan utama ${mission.namaHewan}, yaitu ${mission.makananUtama.label}.`
            : this.foodHintLevel === 1
            ? `${mission.narasiSalahMakanan} Coba lihat gambar yang disorot.`
            : mission.narasiSoalMakanan;

        this._setNarration(`assets/audio/narasi/${mission.id}_makanan.mp3`, promptText);

        const count = this.shuffledFoodOptions.length;
        const cardW = 276;
        const cardH = 212;
        const gap = 28;
        const totalW = count * cardW + Math.max(0, count - 1) * gap;
        const startX = (Engine.width - totalW) / 2;
        const cardY = 382;

        this.shuffledFoodOptions.forEach((food, idx) => {
          const cx = startX + idx * (cardW + gap);
          const isTargetHint =
            this.foodHintLevel >= 1 && food.id === mission.makananUtama.id;

          Engine.registerHitbox({
            id: `food_${food.id}`,
            foodData: food,
            x: cx,
            y: cardY,
            w: cardW,
            h: cardH,
            label: food.label,
            sublabel: isTargetHint ? "Petunjuk" : food.label,
            bgColor: "#ffffff",
            highlightBorder: isTargetHint,
            hideLabel: true,
            onSelect: () => this._handleFoodSelection(mission, food)
          });
        });
      } else if (nextState === STATES.GROUP_SELECT) {
        const promptText =
          this.groupHintLevel >= 2
            ? buildGroupHintTier2(mission.kelompokKunci)
            : this.groupHintLevel === 1
            ? `${mission.narasiSalahKelompok} Lihat makanan ${mission.namaHewan} di atas.`
            : mission.narasiSoalKelompok;

        this._setNarration(`assets/audio/narasi/${mission.id}_kelompok.mp3`, promptText);

        const cardW = 276;
        const cardH = 186;
        const gap = 28;
        const totalW = GROUP_OPTIONS.length * cardW + (GROUP_OPTIONS.length - 1) * gap;
        const startX = (Engine.width - totalW) / 2;
        const cardY = 400;

        GROUP_OPTIONS.forEach((grp, idx) => {
          const cx = startX + idx * (cardW + gap);
          const isTargetHint =
            this.groupHintLevel >= 2 && grp.id === mission.kelompokKunci;

          Engine.registerHitbox({
            id: `group_${grp.id}`,
            groupData: grp,
            x: cx,
            y: cardY,
            w: cardW,
            h: cardH,
            label: grp.label,
            sublabel: isTargetHint ? `${grp.sublabel} (Petunjuk)` : grp.sublabel,
            bgColor: grp.bgColor,
            highlightBorder: isTargetHint,
            onSelect: () => this._handleGroupSelection(mission, grp)
          });
        });
      } else if (nextState === STATES.REASON_SELECT) {
        this._setNarration(
          `assets/audio/narasi/${mission.id}_alasan.mp3`,
          mission.narasiSoalAlasan
        );

        const cardW = 860;
        const cardH = 74;
        const gap = 14;
        const startX = (Engine.width - cardW) / 2;
        const startY = 335;

        this.shuffledReasonOptions.forEach((reason, idx) => {
          const cy = startY + idx * (cardH + gap);
          Engine.registerHitbox({
            id: `reason_${reason.id}`,
            reasonData: reason,
            x: startX,
            y: cy,
            w: cardW,
            h: cardH,
            label: reason.teks,
            sublabel: "",
            bgColor: "#334155",
            onSelect: () => this._handleReasonSelection(mission, reason)
          });
        });
      } else if (nextState === STATES.FEEDBACK) {
        const narasiText = options.narasi || mission.narasiBenar;
        this._setNarration(options.audioSrc || null, narasiText);

        let btnLabel = "LANJUT";
        let btnSublabel = "Berikutnya";
        let btnColor = "#15803d";

        if (this.feedbackMode === "food_retry") {
          btnLabel = "PILIH MAKANAN LAGI";
          btnSublabel = `Petunjuk Tingkat ${this.foodHintLevel}`;
          btnColor = "#b45309";
        } else if (this.feedbackMode === "group_retry") {
          btnLabel = "PILIH KELOMPOK LAGI";
          btnSublabel = `Petunjuk Tingkat ${this.groupHintLevel}`;
          btnColor = "#b45309";
        } else {
          const isLast = this.missionIndex >= this.missions.length - 1;
          btnLabel = isLast ? "LIHAT REKAP GURU" : "HEWAN BERIKUTNYA";
          btnSublabel = isLast ? "Ringkasan Bukti Belajar" : "Misi Berikutnya";
          btnColor = "#15803d";
        }

        Engine.registerHitbox({
          id: "feedback_next",
          x: 312,
          y: 492,
          w: 400,
          h: 88,
          label: btnLabel,
          sublabel: btnSublabel,
          bgColor: btnColor,
          onSelect: () => {
            if (this.feedbackMode === "food_retry") {
              this.enterState(STATES.FOOD_SELECT);
            } else if (this.feedbackMode === "group_retry") {
              this.enterState(STATES.GROUP_SELECT);
            } else {
              const isLast = this.missionIndex >= this.missions.length - 1;
              if (!isLast) {
                this.missionIndex += 1;
                this._prepareMissionOptions(this.getCurrentMission());
                this.enterState(STATES.FOOD_SELECT);
              } else {
                this.enterState(STATES.SUMMARY);
              }
            }
          }
        });
      } else if (nextState === STATES.SUMMARY) {
        this._setNarration(
          null,
          "Semua misi selesai. Guru dapat meninjau bukti belajar dan mengisi rubrik alasan."
        );
        this.openTeacherSummaryPanel(true);

        Engine.registerHitbox({
          id: "summary_open_panel",
          x: 152,
          y: 475,
          w: 340,
          h: 88,
          label: "BUKA PANEL RUBRIK",
          sublabel: "Nilai Alasan (0–2)",
          bgColor: "#1d4ed8",
          onSelect: () => this.openTeacherSummaryPanel(true)
        });

        Engine.registerHitbox({
          id: "summary_restart",
          x: 532,
          y: 475,
          w: 340,
          h: 88,
          label: "SESI BARU",
          sublabel: "Kembali ke Layar Awal",
          bgColor: "#15803d",
          onSelect: () => {
            this.openTeacherSummaryPanel(false);
            this.missionIndex = 0;
            this.enterState(STATES.INTRO);
          }
        });
      }
    },

    _handleFoodSelection(mission, food) {
      if (this.transitionTimer > 0) return;

      this.selectedFood = food;
      const isCorrect = food.id === mission.makananUtama.id;
      const hintUsed = this.foodHintLevel > 0;

      if (Logger) {
        Logger.recordFoodAttempt(this.missionIndex, mission, food, isCorrect, hintUsed);
      }

      if (isCorrect) {
        this.enterState(STATES.GROUP_SELECT);
      } else {
        this.foodHintLevel = Math.min(2, this.foodHintLevel + 1);
        this.isCorrectChoice = false;
        this.feedbackMode = "food_retry";
        this.conceptExplanation =
          this.foodHintLevel >= 2
            ? `Coba lihat gambar makanan ${mission.namaHewan}: ${mission.makananUtama.label}.`
            : "Tidak apa-apa, tidak ada pengurangan nyawa atau skor.";

        const hintText =
          this.foodHintLevel >= 2
            ? `${mission.narasiSalahMakanan} Makanan utama ${mission.namaHewan} adalah ${mission.makananUtama.label}.`
            : mission.narasiSalahMakanan;

        this.enterState(STATES.FEEDBACK, {
          narasi: hintText,
          audioSrc: `assets/audio/narasi/${mission.id}_salah_makanan.mp3`
        });
      }
    },

    _handleGroupSelection(mission, group) {
      if (this.transitionTimer > 0) return;

      this.selectedGroup = group;
      const isCorrect = group.id === mission.kelompokKunci;
      const hintUsed = this.groupHintLevel > 0;

      if (Logger) {
        Logger.recordGroupAttempt(this.missionIndex, mission, group, isCorrect, hintUsed);
      }

      if (isCorrect) {
        this.enterState(STATES.REASON_SELECT);
      } else {
        this.groupHintLevel = Math.min(2, this.groupHintLevel + 1);
        this.isCorrectChoice = false;
        this.feedbackMode = "group_retry";
        this.conceptExplanation =
          this.groupHintLevel >= 2
            ? buildGroupHintTier2(mission.kelompokKunci)
            : `${mission.namaHewan} makan ${this.selectedFood ? this.selectedFood.label : "makanan utamanya"}.`;

        const hintText =
          this.groupHintLevel >= 2
            ? `${mission.narasiSalahKelompok} ${buildGroupHintTier2(mission.kelompokKunci)}`
            : mission.narasiSalahKelompok;

        this.enterState(STATES.FEEDBACK, {
          narasi: hintText,
          audioSrc: `assets/audio/narasi/${mission.id}_salah_kelompok.mp3`
        });
      }
    },

    _handleReasonSelection(mission, reason) {
      if (this.transitionTimer > 0) return;

      this.selectedReason = reason;
      if (Logger) {
        Logger.recordReasonCard(this.missionIndex, mission, reason);
      }

      this.isCorrectChoice = true;
      this.feedbackMode = "mission_complete";
      this.conceptExplanation = `Penjelasan konsep: ${mission.narasiBenar}`;

      this.enterState(STATES.FEEDBACK, {
        narasi: mission.narasiBenar,
        audioSrc: `assets/audio/narasi/${mission.id}_benar.mp3`
      });
    },

    openTeacherSummaryPanel(show) {
      const panel = document.getElementById("teacher-summary-panel");
      if (!panel) return;
      panel.hidden = !show;
      if (show) {
        this.renderTeacherSummaryDOM();
      }
    },

    renderTeacherSummaryDOM() {
      if (!Logger) return;
      const summary = Logger.getSessionSummary();
      const metricsEl = document.getElementById("summary-metrics");
      const tableWrap = document.getElementById("summary-table-container");
      if (!metricsEl || !tableWrap) return;

      metricsEl.innerHTML = `
        <div class="metric-card">
          <h3>Indikator 1 — Makanan Utama</h3>
          <p>Percobaan 1 Tepat: ${summary.indikator1.firstTryCorrect} / ${summary.totalMissions}</p>
        </div>
        <div class="metric-card">
          <h3>Indikator 2 — Kelompok Hewan</h3>
          <p>Percobaan 1 Tepat: ${summary.indikator2.firstTryCorrect} / ${summary.totalMissions}</p>
        </div>
        <div class="metric-card">
          <h3>Rubrik Alasan Guru (Terpisah)</h3>
          <p>Dinilai: ${summary.rubrikAlasan.scoredCount} / ${summary.totalMissions} • Total Poin: ${summary.rubrikAlasan.totalPoints} / ${summary.rubrikAlasan.maxPossiblePoints}</p>
        </div>
      `;

      if (summary.records.length === 0) {
        tableWrap.innerHTML =
          "<p>Belum ada bukti misi yang tercatat. Mulai misi terlebih dahulu.</p>";
        return;
      }

      const rowsHtml = summary.records
        .map((r) => {
          const ind1 = r.indikator1_makanan;
          const ind2 = r.indikator2_kelompok;
          const ind1History = ind1.attempts
            .map((a) => `#${a.attemptNo} ${a.foodLabel} (${a.isCorrect ? "Benar" : "Salah"})`)
            .join(" → ");
          const ind2History = ind2.attempts
            .map((a) => `#${a.attemptNo} ${a.groupLabel} (${a.isCorrect ? "Benar" : "Salah"})`)
            .join(" → ");

          const currentScore =
            typeof r.alasan.rubricScore === "number" ? String(r.alasan.rubricScore) : "";

          return `
            <tr>
              <td><strong>${r.namaHewan}</strong><br/><small>Kunci: ${r.kelompokKunci}</small></td>
              <td>
                <strong>Pilihan 1:</strong> ${ind1.firstChoiceLabel || "-"}
                (${ind1.firstChoiceCorrect ? "Tepat" : "Perlu Perbaikan"})<br/>
                <small>Riwayat: ${ind1History || "-"}</small>
              </td>
              <td>
                <strong>Pilihan 1:</strong> ${ind2.firstGroupLabel || "-"}
                (${ind2.firstGroupCorrect ? "Tepat" : "Perlu Perbaikan"})<br/>
                <small>Riwayat: ${ind2History || "-"}</small>
              </td>
              <td>
                <div><strong>Kartu dipilih:</strong> ${r.alasan.selectedReasonCardText || "-"}</div>
                <label>
                  <small>Skor Rubrik Guru (0–2):</small>
                  <select class="rubric-select" data-mindex="${r.missionIndex}" data-mid="${r.missionId}">
                    <option value="" ${currentScore === "" ? "selected" : ""}>-- Belum dinilai --</option>
                    <option value="0" ${currentScore === "0" ? "selected" : ""}>0 - Tidak ada / tidak sesuai makanan</option>
                    <option value="1" ${currentScore === "1" ? "selected" : ""}>1 - Makanan benar, belum hubungkan kelompok</option>
                    <option value="2" ${currentScore === "2" ? "selected" : ""}>2 - Makanan &amp; kelompok terhubung benar</option>
                  </select>
                </label>
                <div style="margin-top:6px;">
                  <input
                    type="text"
                    class="teacher-note-input"
                    placeholder="Catatan alasan lisan/observasi guru..."
                    value="${(r.alasan.teacherNote || "").replace(/"/g, "&quot;")}"
                    data-mindex="${r.missionIndex}"
                    data-mid="${r.missionId}"
                  />
                </div>
              </td>
            </tr>
          `;
        })
        .join("");

      tableWrap.innerHTML = `
        <table class="evidence-table">
          <thead>
            <tr>
              <th>Hewan &amp; Kunci</th>
              <th>Indikator 1: Makanan Utama</th>
              <th>Indikator 2: Kelompok Hewan</th>
              <th>Bukti Alasan &amp; Rubrik Guru (0–2)</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;

      tableWrap.querySelectorAll(".rubric-select").forEach((sel) => {
        sel.addEventListener("change", (e) => {
          const mIndex = Number(e.target.getAttribute("data-mindex"));
          const mId = e.target.getAttribute("data-mid");
          const val = e.target.value === "" ? null : Number(e.target.value);
          Logger.setTeacherRubricEvaluation(mIndex, mId, val);
          this.renderTeacherSummaryDOM();
        });
      });

      tableWrap.querySelectorAll(".teacher-note-input").forEach((inp) => {
        inp.addEventListener("change", (e) => {
          const mIndex = Number(e.target.getAttribute("data-mindex"));
          const mId = e.target.getAttribute("data-mid");
          Logger.setTeacherRubricEvaluation(mIndex, mId, undefined, e.target.value);
        });
      });
    },

    _downloadLocalEvidenceJSON() {
      if (!Logger) return;
      const blob = new Blob([Logger.exportLocalJSON()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bukti-belajar-${Logger.sessionId}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    update(dt) {
      this.pulseTimer += dt * 3;
      if (this.transitionTimer > 0) {
        this.transitionTimer = Math.max(0, this.transitionTimer - dt);
      }
    },

    render(ctx) {
      ctx.clearRect(0, 0, Engine.width, Engine.height);

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, Engine.width, Engine.height);

      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 3;
      Engine.roundRect(24, 24, Engine.width - 48, Engine.height - 48, 20);
      ctx.stroke();

      if (this.state === STATES.INTRO) {
        this._renderIntro(ctx);
      } else if (this.state === STATES.FOOD_SELECT) {
        this._renderFoodSelect(ctx);
      } else if (this.state === STATES.GROUP_SELECT) {
        this._renderGroupSelect(ctx);
      } else if (this.state === STATES.REASON_SELECT) {
        this._renderReasonSelect(ctx);
      } else if (this.state === STATES.FEEDBACK) {
        this._renderFeedback(ctx);
      } else if (this.state === STATES.SUMMARY) {
        this._renderSummaryCanvas(ctx);
      }
    },

    _renderIntro(ctx) {
      const bobOffset = Math.sin(this.pulseTimer * 1.4) * 7;
      Engine.drawImageOrFallback(
        "dora",
        382,
        44 + bobOffset,
        260,
        196,
        "DORA",
        "#ffffff",
        { cardBg: "#ffffff", padding: 6, radius: 18 }
      );

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 38px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("DETEKTIF JEJAK & MAKANAN", Engine.width / 2, 286);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 23px 'Trebuchet MS', sans-serif";
      ctx.fillText(
        "Dora & Keranjang Makanan • Misi IPAS Hewan",
        Engine.width / 2,
        336
      );

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "19px 'Trebuchet MS', sans-serif";
      ctx.fillText(
        "Amati gambar hewan dan makanan, lalu kelompokkan dengan tepat",
        Engine.width / 2,
        388
      );

      Engine.hitboxes.forEach((hb, idx) => {
        Engine.drawBigCard(hb, idx === Engine.focusIndex);
      });
    },

    _renderFoodSelect(ctx) {
      const mission = this.getCurrentMission();
      const gentleBob = Math.sin(this.pulseTimer * 1.2) * 4;

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 22px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        `Misi ${this.missionIndex + 1}/${this.missions.length} • Langkah 1/3: Makanan Utama`,
        54,
        62
      );

      Engine.drawImageOrFallback(
        "dora",
        56,
        94 + gentleBob,
        160,
        146,
        "DORA",
        "#ffffff",
        { cardBg: "#ffffff", padding: 4, radius: 14 }
      );

      if (this.foodHintLevel > 0) {
        Engine.drawSpotlight(378, 80, 268, 184, this.pulseTimer, "#38bdf8");
      }

      Engine.drawImageOrFallback(
        mission.hewanImgKey,
        382,
        84,
        260,
        176,
        mission.namaHewan.toUpperCase(),
        "#ffffff",
        { cardBg: "#ffffff", padding: 6, radius: 16 }
      );

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 27px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `Apa makanan utama ${mission.namaHewan}?`,
        Engine.width / 2,
        314
      );

      if (this.foodHintLevel >= 2) {
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 20px 'Trebuchet MS', sans-serif";
        ctx.fillText(
          `Petunjuk: makanan utamanya ${mission.makananUtama.label}`,
          Engine.width / 2,
          354
        );
      }

      Engine.hitboxes.forEach((hb, idx) => {
        if (hb.highlightBorder) {
          Engine.drawSpotlight(hb.x, hb.y, hb.w, hb.h, this.pulseTimer, "#38bdf8");
        }
        Engine.drawBigCard(hb, idx === Engine.focusIndex);
        if (hb.foodData) {
          Engine.drawImageOrFallback(
            hb.foodData.imgKey,
            hb.x + 12,
            hb.y + 10,
            hb.w - 24,
            hb.h - 42,
            hb.foodData.label,
            "#ffffff",
            { cardBg: "#ffffff", padding: 4, radius: 12 }
          );
        }
      });
    },

    _renderGroupSelect(ctx) {
      const mission = this.getCurrentMission();

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 22px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        `Misi ${this.missionIndex + 1}/${this.missions.length} • Langkah 2/3: Kelompok Hewan`,
        54,
        66
      );

      if (this.groupHintLevel >= 1 && this.selectedFood) {
        Engine.drawSpotlight(560, 86, 218, 173, this.pulseTimer, "#38bdf8");
      }

      Engine.drawImageOrFallback(
        mission.hewanImgKey,
        250,
        90,
        210,
        165,
        mission.namaHewan.toUpperCase(),
        "#ffffff",
        { cardBg: "#ffffff", padding: 6, radius: 14 }
      );

      if (this.selectedFood) {
        Engine.drawImageOrFallback(
          this.selectedFood.imgKey,
          564,
          90,
          210,
          165,
          this.selectedFood.label,
          "#ffffff",
          { cardBg: "#ffffff", padding: 6, radius: 14 }
        );
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 26px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `${mission.namaHewan} • Pilih gerbang kelompoknya:`,
        Engine.width / 2,
        318
      );

      if (this.groupHintLevel >= 2) {
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 20px 'Trebuchet MS', sans-serif";
        ctx.fillText(buildGroupHintTier2(mission.kelompokKunci), Engine.width / 2, 362);
      }

      Engine.hitboxes.forEach((hb, idx) => {
        if (hb.highlightBorder) {
          Engine.drawSpotlight(hb.x, hb.y, hb.w, hb.h, this.pulseTimer, "#38bdf8");
        }
        Engine.drawBigCard(hb, idx === Engine.focusIndex);
      });
    },

    _renderReasonSelect(ctx) {
      const mission = this.getCurrentMission();

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 22px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        `Misi ${this.missionIndex + 1}/${this.missions.length} • Langkah 3/3: Pilih Alasan`,
        54,
        66
      );

      Engine.drawImageOrFallback(
        mission.hewanImgKey,
        295,
        84,
        140,
        125,
        mission.namaHewan,
        "#ffffff",
        { cardBg: "#ffffff", padding: 4, radius: 12 }
      );

      if (this.selectedFood) {
        Engine.drawImageOrFallback(
          this.selectedFood.imgKey,
          589,
          84,
          140,
          125,
          this.selectedFood.label,
          "#ffffff",
          { cardBg: "#ffffff", padding: 4, radius: 12 }
        );
      }

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 25px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `${mission.namaHewan} → ${this.selectedGroup ? this.selectedGroup.label : ""}`,
        Engine.width / 2,
        244
      );

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "22px 'Trebuchet MS', sans-serif";
      ctx.fillText(
        "Mengapa hewan ini masuk kelompok tersebut?",
        Engine.width / 2,
        292
      );

      Engine.hitboxes.forEach((hb, idx) => {
        Engine.drawBigCard(hb, idx === Engine.focusIndex);
      });
    },

    _renderFeedback(ctx) {
      const mission = this.getCurrentMission();

      ctx.fillStyle = this.isCorrectChoice ? "#4ade80" : "#fb923c";
      ctx.font = "bold 36px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        this.isCorrectChoice ? "PENJELASAN KONSEP & HASIL TEPAT" : "PETUNJUK KOREKTIF",
        Engine.width / 2,
        92
      );

      Engine.drawImageOrFallback(
        mission.hewanImgKey,
        240,
        120,
        190,
        150,
        mission.namaHewan,
        "#ffffff",
        { cardBg: "#ffffff", padding: 6, radius: 14 }
      );

      if (this.selectedFood) {
        Engine.drawImageOrFallback(
          this.selectedFood.imgKey,
          594,
          120,
          190,
          150,
          this.selectedFood.label,
          "#ffffff",
          { cardBg: "#ffffff", padding: 6, radius: 14 }
        );
      }

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 24px 'Trebuchet MS', sans-serif";
      ctx.fillText(this.activeNarrationText, Engine.width / 2, 324);

      if (this.conceptExplanation) {
        ctx.fillStyle = this.isCorrectChoice ? "#fde047" : "#38bdf8";
        ctx.font = "bold 21px 'Trebuchet MS', sans-serif";
        ctx.fillText(this.conceptExplanation, Engine.width / 2, 378);
      }

      if (this.selectedGroup) {
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 20px 'Trebuchet MS', sans-serif";
        ctx.fillText(
          `Kelompok terpilih: ${this.selectedGroup.label} • Tanpa pengurangan nyawa/skor`,
          Engine.width / 2,
          434
        );
      }

      Engine.hitboxes.forEach((hb, idx) => {
        Engine.drawBigCard(hb, idx === Engine.focusIndex);
      });
    },

    _renderSummaryCanvas(ctx) {
      const summary = Logger ? Logger.getSessionSummary() : null;

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 36px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("RINGKASAN BUKTI BELAJAR SESI", Engine.width / 2, 102);

      if (summary) {
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 24px 'Trebuchet MS', sans-serif";
        ctx.fillText(
          `Indikator 1 (Makanan Utama) Tepat Percobaan 1: ${summary.indikator1.firstTryCorrect} dari ${summary.totalMissions}`,
          Engine.width / 2,
          195
        );
        ctx.fillText(
          `Indikator 2 (Kelompok Hewan) Tepat Percobaan 1: ${summary.indikator2.firstTryCorrect} dari ${summary.totalMissions}`,
          Engine.width / 2,
          255
        );
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(
          `Rubrik Alasan Guru (Terpisah): ${summary.rubrikAlasan.totalPoints} / ${summary.rubrikAlasan.maxPossiblePoints} poin (${summary.rubrikAlasan.scoredCount} misi dinilai)`,
          Engine.width / 2,
          315
        );
      }

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "20px 'Trebuchet MS', sans-serif";
      ctx.fillText(
        "Gunakan panel di bawah layar untuk mengisi rubrik 0–2 & mengunduh JSON lokal.",
        Engine.width / 2,
        388
      );

      Engine.hitboxes.forEach((hb, idx) => {
        Engine.drawBigCard(hb, idx === Engine.focusIndex);
      });
    }
  };

  global.addEventListener("DOMContentLoaded", () => {
    Game1.init();
  });
})(window);