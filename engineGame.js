(function (global) {
  "use strict";

  const EngineGame = {
    canvas: null,
    ctx: null,
    width: 1024,
    height: 640,
    slowMode: false,
    singleSwitchMode: false,
    switchScanTimer: 0,
    switchScanInterval: 1.6,
    hitboxes: [],
    focusIndex: 0,
    images: {},
    currentAudio: null,
    onKeyAction: null,
    _inputLock: false,

    initCanvas(canvasId, width, height) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) {
        throw new Error("Elemen canvas tidak ditemukan: " + canvasId);
      }
      this.width = width || this.canvas.width || 1024;
      this.height = height || this.canvas.height || 640;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
      this.ctx = this.canvas.getContext("2d");

      this._bindEvents();
      return this.ctx;
    },

    setSlowMode(enabled) {
      this.slowMode = Boolean(enabled);
    },

    setSingleSwitchMode(enabled) {
      this.singleSwitchMode = Boolean(enabled);
      this.switchScanTimer = 0;
      if (this.hitboxes.length > 0) {
        this.focusIndex = this.focusIndex % this.hitboxes.length;
      } else {
        this.focusIndex = 0;
      }
    },

    getTimeScale() {
      return this.slowMode ? 0.5 : 1.0;
    },

    getTransitionDelay(baseSeconds) {
      const safeBase = typeof baseSeconds === "number" ? baseSeconds : 1.0;
      return this.slowMode ? safeBase * 2.0 : safeBase;
    },

    clearHitboxes() {
      this.hitboxes = [];
      this.focusIndex = 0;
      this.switchScanTimer = 0;
      this._inputLock = false;
    },

    registerHitbox(item) {
      this.hitboxes.push(item);
      if (this.focusIndex >= this.hitboxes.length) {
        this.focusIndex = 0;
      }
    },

    moveFocus(delta) {
      if (this.hitboxes.length === 0) return;
      const len = this.hitboxes.length;
      this.focusIndex = (this.focusIndex + delta + len) % len;
      this.switchScanTimer = 0;
    },

    triggerFocused() {
      if (this._inputLock || this.hitboxes.length === 0) return;
      const idx = Math.max(0, Math.min(this.focusIndex, this.hitboxes.length - 1));
      const target = this.hitboxes[idx];
      if (target && typeof target.onSelect === "function") {
        this._inputLock = true;
        try {
          target.onSelect(target);
        } finally {
          this._inputLock = false;
        }
      }
    },

    updateSingleSwitch(dt) {
      if (!this.singleSwitchMode || this.hitboxes.length <= 1) return;
      const effectiveInterval = this.slowMode
        ? this.switchScanInterval * 1.6
        : this.switchScanInterval;
      this.switchScanTimer += dt;
      if (this.switchScanTimer >= effectiveInterval) {
        this.switchScanTimer = 0;
        this.focusIndex = (this.focusIndex + 1) % this.hitboxes.length;
      }
    },

    loadImage(key, src, fallbackSrc) {
      const existing = this.images[key];
      if (existing) {
        if (src && existing.src !== src) {
          existing.src = src;
        }
        return existing;
      }
      const img = new Image();
      img.onload = () => {
        img._loadedOk = true;
      };
      img.onerror = () => {
        if (fallbackSrc && img._fallbackTried !== true) {
          img._fallbackTried = true;
          img.src = fallbackSrc;
        } else {
          img._loadedOk = false;
        }
      };
      img.src = src;
      this.images[key] = img;
      return img;
    },

    drawImageOrFallback(key, x, y, w, h, fallbackLabel, fallbackBg, opts) {
      const ctx = this.ctx;
      const options = opts || {};
      const img = this.images[key];

      if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
        const pad = options.padding || 6;
        const availW = Math.max(10, w - pad * 2);
        const availH = Math.max(10, h - pad * 2);
        const scale = Math.min(availW / img.naturalWidth, availH / img.naturalHeight);
        const drawW = img.naturalWidth * scale;
        const drawH = img.naturalHeight * scale;
        const drawX = x + (w - drawW) / 2;
        const drawY = y + (h - drawH) / 2;

        ctx.save();
        if (options.cardBg) {
          ctx.fillStyle = options.cardBg;
          this.roundRect(x, y, w, h, options.radius || 14);
          ctx.fill();
        }
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();
        return;
      }

      ctx.save();
      ctx.fillStyle = fallbackBg || "#334155";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      this.roundRect(x, y, w, h, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 22px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(fallbackLabel || key, x + w / 2, y + h / 2);
      ctx.restore();
    },

    drawSpotlight(x, y, w, h, pulsePhase, color) {
      const ctx = this.ctx;
      const wave = 0.5 + 0.5 * Math.sin(pulsePhase || 0);
      const pad = 6 + wave * 6;
      ctx.save();
      ctx.strokeStyle = color || "#facc15";
      ctx.lineWidth = 5 + wave * 2;
      this.roundRect(x - pad, y - pad, w + pad * 2, h + pad * 2, 22);
      ctx.stroke();
      ctx.restore();
    },

    roundRect(x, y, w, h, r) {
      const ctx = this.ctx;
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    },

    drawBigCard(item, isFocused) {
      const ctx = this.ctx;
      const { x, y, w, h, label, sublabel, bgColor, highlightBorder, hideLabel } = item;
      ctx.save();

      ctx.fillStyle = bgColor || "#1e293b";
      ctx.strokeStyle = isFocused
        ? "#facc15"
        : highlightBorder
        ? "#38bdf8"
        : "#ffffff";
      ctx.lineWidth = isFocused || highlightBorder ? 7 : 3;
      this.roundRect(x, y, w, h, 18);
      ctx.fill();
      ctx.stroke();

      if (!hideLabel && label) {
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 24px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x + w / 2, y + (sublabel ? h * 0.42 : h / 2));
      }

      if (sublabel) {
        ctx.fillStyle = hideLabel ? "#facc15" : "#fde047";
        ctx.font = "bold 17px 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(sublabel, x + w / 2, y + h - 18);
      }

      ctx.restore();
    },

    playAudio(src, fallbackText) {
      this.stopAudio();
      if (src) {
        try {
          const audio = new Audio(src);
          this.currentAudio = audio;
          audio.play().catch(() => {
            this._speakFallback(fallbackText);
          });
          return;
        } catch (_err) {
          // Lanjut ke speech synthesis bila file audio belum ada
        }
      }
      this._speakFallback(fallbackText);
    },

    stopAudio() {
      if (this.currentAudio) {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
        this.currentAudio = null;
      }
      if ("speechSynthesis" in global) {
        global.speechSynthesis.cancel();
      }
    },

    _speakFallback(text) {
      if (!text || !("speechSynthesis" in global)) return;
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "id-ID";
        utter.rate = this.slowMode ? 0.72 : 0.95;
        global.speechSynthesis.speak(utter);
      } catch (_err) {
        // Abaikan jika browser tidak mendukung TTS
      }
    },

    startLoop(updateFn, renderFn) {
      let lastTime = performance.now();
      const step = (now) => {
        const rawDt = (now - lastTime) / 1000;
        lastTime = now;
        const dt = Math.min(rawDt, 0.05) * this.getTimeScale();

        this.updateSingleSwitch(dt);
        if (typeof updateFn === "function") updateFn(dt);
        if (typeof renderFn === "function") renderFn(this.ctx);

        global.requestAnimationFrame(step);
      };
      global.requestAnimationFrame(step);
    },

    _getCanvasPoint(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.width / (rect.width || this.width);
      const scaleY = this.height / (rect.height || this.height);
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    },

    _handlePointerDown(e) {
      if (this._inputLock) return;
      const pt = this._getCanvasPoint(e.clientX, e.clientY);
      for (let i = 0; i < this.hitboxes.length; i++) {
        const hb = this.hitboxes[i];
        if (
          pt.x >= hb.x &&
          pt.x <= hb.x + hb.w &&
          pt.y >= hb.y &&
          pt.y <= hb.y + hb.h
        ) {
          this.focusIndex = i;
          this.switchScanTimer = 0;
          if (typeof hb.onSelect === "function") {
            this._inputLock = true;
            try {
              hb.onSelect(hb);
            } finally {
              this._inputLock = false;
            }
          }
          break;
        }
      }
    },

    _handleKeyDown(e) {
      const isSelectKey = e.key === " " || e.code === "Space" || e.key === "Enter";

      if (this.singleSwitchMode) {
        if (isSelectKey) {
          e.preventDefault();
          this.triggerFocused();
        } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          this.moveFocus(1);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          this.moveFocus(-1);
        } else if (typeof this.onKeyAction === "function") {
          this.onKeyAction(e.key);
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        this.moveFocus(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        this.moveFocus(-1);
      } else if (isSelectKey) {
        e.preventDefault();
        this.triggerFocused();
      } else if (typeof this.onKeyAction === "function") {
        this.onKeyAction(e.key);
      }
    },

    _bindEvents() {
      if (this._eventsBound) return;
      this._eventsBound = true;

      this.canvas.addEventListener("pointerdown", (e) => this._handlePointerDown(e));
      global.addEventListener("keydown", (e) => this._handleKeyDown(e));
    }
  };

  global.EngineGame = EngineGame;
})(window);