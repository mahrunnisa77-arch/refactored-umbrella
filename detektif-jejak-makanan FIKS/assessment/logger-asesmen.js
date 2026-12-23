(function (global) {
  "use strict";

  const STORAGE_KEY = "detektif_jejak_makanan_log_v1";

  const LoggerAsesmen = {
    sessionId: "sesi_" + Date.now(),
    records: [],

    resetSession() {
      this.sessionId = "sesi_" + Date.now();
      this.records = [];
      this._saveLocal();
    },

    beginMissionLog(missionIndex, mission) {
      let existing = this.records.find(
        (r) => r.missionIndex === missionIndex && r.missionId === mission.id
      );
      if (!existing) {
        existing = {
          missionIndex,
          missionId: mission.id,
          namaHewan: mission.namaHewan,
          makananKunciId: mission.makananUtama.id,
          makananKunciLabel: mission.makananUtama.label,
          kelompokKunci: mission.kelompokKunci,

          indikator1_makanan: {
            firstChoiceId: null,
            firstChoiceLabel: null,
            firstChoiceCorrect: null,
            attempts: [],
            retryCount: 0,
            hintUsed: false,
            completed: false
          },

          indikator2_kelompok: {
            firstGroupId: null,
            firstGroupLabel: null,
            firstGroupCorrect: null,
            attempts: [],
            retryCount: 0,
            hintUsed: false,
            completed: false
          },

          alasan: {
            selectedReasonCardId: null,
            selectedReasonCardText: null,
            teacherNote: "",
            rubricScore: null
          },

          updatedAt: Date.now()
        };
        this.records.push(existing);
        this._saveLocal();
      }
      return existing;
    },

    recordFoodAttempt(missionIndex, mission, food, isCorrect, hintUsed) {
      const entry = this.beginMissionLog(missionIndex, mission);
      const ind1 = entry.indikator1_makanan;
      const attemptNo = ind1.attempts.length + 1;

      if (ind1.firstChoiceId === null) {
        ind1.firstChoiceId = food.id;
        ind1.firstChoiceLabel = food.label;
        ind1.firstChoiceCorrect = Boolean(isCorrect);
      } else {
        ind1.retryCount += 1;
      }

      if (hintUsed) {
        ind1.hintUsed = true;
      }

      ind1.attempts.push({
        attemptNo,
        foodId: food.id,
        foodLabel: food.label,
        isCorrect: Boolean(isCorrect),
        hintUsed: Boolean(hintUsed),
        timestamp: Date.now()
      });

      if (isCorrect) {
        ind1.completed = true;
      }

      entry.updatedAt = Date.now();
      this._saveLocal();
      return entry;
    },

    recordGroupAttempt(missionIndex, mission, group, isCorrect, hintUsed) {
      const entry = this.beginMissionLog(missionIndex, mission);
      const ind2 = entry.indikator2_kelompok;
      const attemptNo = ind2.attempts.length + 1;

      if (ind2.firstGroupId === null) {
        ind2.firstGroupId = group.id;
        ind2.firstGroupLabel = group.label;
        ind2.firstGroupCorrect = Boolean(isCorrect);
      } else {
        ind2.retryCount += 1;
      }

      if (hintUsed) {
        ind2.hintUsed = true;
      }

      ind2.attempts.push({
        attemptNo,
        groupId: group.id,
        groupLabel: group.label,
        isCorrect: Boolean(isCorrect),
        hintUsed: Boolean(hintUsed),
        timestamp: Date.now()
      });

      if (isCorrect) {
        ind2.completed = true;
      }

      entry.updatedAt = Date.now();
      this._saveLocal();
      return entry;
    },

    recordReasonCard(missionIndex, mission, reason) {
      const entry = this.beginMissionLog(missionIndex, mission);
      entry.alasan.selectedReasonCardId = reason ? reason.id : null;
      entry.alasan.selectedReasonCardText = reason ? reason.teks : null;
      entry.updatedAt = Date.now();
      this._saveLocal();
      return entry;
    },

    setTeacherRubricEvaluation(missionIndex, missionId, rubricScore, teacherNote) {
      const entry = this.records.find(
        (r) => r.missionIndex === missionIndex && r.missionId === missionId
      );
      if (!entry) return null;

      if (rubricScore === 0 || rubricScore === 1 || rubricScore === 2) {
        entry.alasan.rubricScore = rubricScore;
      } else if (rubricScore === null || rubricScore === "") {
        entry.alasan.rubricScore = null;
      }

      if (typeof teacherNote === "string") {
        entry.alasan.teacherNote = teacherNote;
      }

      entry.updatedAt = Date.now();
      this._saveLocal();
      return entry;
    },

    getSessionSummary() {
      const totalMissions = this.records.length;
      let ind1FirstTryCorrect = 0;
      let ind1Completed = 0;
      let ind2FirstTryCorrect = 0;
      let ind2Completed = 0;
      let rubricScoredCount = 0;
      let rubricTotalPoints = 0;

      this.records.forEach((r) => {
        if (r.indikator1_makanan.firstChoiceCorrect) ind1FirstTryCorrect += 1;
        if (r.indikator1_makanan.completed) ind1Completed += 1;
        if (r.indikator2_kelompok.firstGroupCorrect) ind2FirstTryCorrect += 1;
        if (r.indikator2_kelompok.completed) ind2Completed += 1;
        if (typeof r.alasan.rubricScore === "number") {
          rubricScoredCount += 1;
          rubricTotalPoints += r.alasan.rubricScore;
        }
      });

      return {
        sessionId: this.sessionId,
        totalMissions,
        indikator1: {
          firstTryCorrect: ind1FirstTryCorrect,
          completed: ind1Completed
        },
        indikator2: {
          firstTryCorrect: ind2FirstTryCorrect,
          completed: ind2Completed
        },
        rubrikAlasan: {
          scoredCount: rubricScoredCount,
          totalPoints: rubricTotalPoints,
          maxPossiblePoints: rubricScoredCount * 2
        },
        records: this.records.slice()
      };
    },

    exportLocalJSON() {
      return JSON.stringify(this.getSessionSummary(), null, 2);
    },

    _saveLocal() {
      try {
        if (global.localStorage) {
          global.localStorage.setItem(STORAGE_KEY, this.exportLocalJSON());
        }
      } catch (_err) {
        // Tetap berjalan di memori apabila localStorage dibatasi browser
      }
    }
  };

  global.LoggerAsesmen = LoggerAsesmen;
})(window);