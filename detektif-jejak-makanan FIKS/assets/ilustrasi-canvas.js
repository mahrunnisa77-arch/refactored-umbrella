// assets/ilustrasi-canvas.js
const IlustrasiCanvas = (() => {
  // Helper: Membulatkan kotak
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // 1. KARAKTER DORA (Penjaga Kebun Binatang + Keranjang Makanan)
  function gambarDora(ctx, x, y, skala = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(skala, skala);

    // Rambut belakang (Bob cokelat)
    ctx.fillStyle = "#4A2511";
    ctx.beginPath();
    ctx.arc(0, -35, 38, Math.PI, 0, false);
    ctx.lineTo(42, 12);
    ctx.quadraticCurveTo(0, 20, -42, 12);
    ctx.closePath();
    ctx.fill();

    // Kaki & Sepatu
    ctx.fillStyle = "#F5CBA7";
    ctx.fillRect(-16, 65, 10, 25);
    ctx.fillRect(6, 65, 10, 25);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(-11, 92, 11, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(11, 92, 11, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Celana pendek hijau zaitun (Seragam Zookeeper)
    ctx.fillStyle = "#556B2F";
    roundRect(ctx, -22, 42, 44, 26, 6);
    ctx.fill();

    // Baju seragam penjaga kebun binatang (Khaki/Krem)
    ctx.fillStyle = "#E6D3A7";
    roundRect(ctx, -24, -2, 48, 48, 10);
    ctx.fill();
    // Kerah & kancing baju
    ctx.strokeStyle = "#B7950B";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(0, 44);
    ctx.stroke();

    // Kepala & Wajah
    ctx.fillStyle = "#F5CBA7";
    ctx.beginPath();
    ctx.arc(0, -32, 30, 0, Math.PI * 2);
    ctx.fill();

    // Poni rambut
    ctx.fillStyle = "#4A2511";
    ctx.beginPath();
    ctx.arc(0, -36, 30, Math.PI * 1.05, Math.PI * 1.95);
    ctx.lineTo(18, -32);
    ctx.lineTo(8, -42);
    ctx.lineTo(0, -31);
    ctx.lineTo(-10, -42);
    ctx.lineTo(-20, -32);
    ctx.closePath();
    ctx.fill();

    // Topi Safari Penjaga Kebun Binatang
    ctx.fillStyle = "#C3A368";
    ctx.beginPath();
    ctx.ellipse(0, -56, 36, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -56, 20, Math.PI, 0);
    ctx.fill();

    // Mata & Senyum Lucu
    ctx.fillStyle = "#2C1608";
    ctx.beginPath();
    ctx.arc(-10, -28, 3.5, 0, Math.PI * 2);
    ctx.arc(10, -28, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Pipi merona
    ctx.fillStyle = "rgba(255, 118, 117, 0.45)";
    ctx.beginPath();
    ctx.arc(-16, -21, 5, 0, Math.PI * 2);
    ctx.arc(16, -21, 5, 0, Math.PI * 2);
    ctx.fill();
    // Mulut tersenyum
    ctx.strokeStyle = "#900C3F";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -22, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Keranjang Makanan di Tangan Kanan
    ctx.save();
    ctx.translate(34, 28);
    // Pegangan keranjang
    ctx.strokeStyle = "#8B5A2B";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, -8, 18, Math.PI, 0);
    ctx.stroke();
    // Isi keranjang (wortel, daun, apel)
    ctx.fillStyle = "#2ECC71";
    ctx.beginPath();
    ctx.arc(-8, -8, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#E67E22";
    ctx.beginPath();
    ctx.ellipse(6, -8, 10, 5, -0.4, 0, Math.PI * 2);
    ctx.fill();
    // Badan keranjang anyaman
    ctx.fillStyle = "#BA7A3A";
    ctx.beginPath();
    ctx.moveTo(-22, -6);
    ctx.lineTo(22, -6);
    ctx.lineTo(16, 16);
    ctx.lineTo(-16, 16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#6E4720";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Tangan memegang keranjang
    ctx.strokeStyle = "#F5CBA7";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(22, 8);
    ctx.lineTo(34, 20);
    ctx.stroke();

    ctx.restore();
  }

  // 2. ILUSTRASI HEWAN
  function gambarHewan(ctx, jenis, x, y, ukuran = 90) {
    const id = (jenis || "").toLowerCase();
    const s = ukuran / 100;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    if (id.includes("sapi")) {
      // Sapi
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#333";
      ctx.lineWidth = 3;
      roundRect(ctx, -35, -30, 70, 62, 24);
      ctx.fill();
      ctx.stroke();
      // Bercak hitam
      ctx.fillStyle = "#2C3E50";
      ctx.beginPath();
      ctx.arc(-18, -14, 12, 0, Math.PI * 2);
      ctx.fill();
      // Tanduk & Telinga
      ctx.fillStyle = "#F4D03F";
      ctx.beginPath();
      ctx.arc(-28, -32, 8, Math.PI, 0);
      ctx.arc(28, -32, 8, Math.PI, 0);
      ctx.fill();
      // Moncong merah muda
      ctx.fillStyle = "#F5B7B1";
      roundRect(ctx, -24, 4, 48, 26, 12);
      ctx.fill();
      // Lubang hidung & mata
      ctx.fillStyle = "#333";
      ctx.beginPath();
      ctx.arc(-10, 16, 3, 0, Math.PI * 2);
      ctx.arc(10, 16, 3, 0, Math.PI * 2);
      ctx.arc(-14, -8, 4, 0, Math.PI * 2);
      ctx.arc(14, -8, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("kambing")) {
      // Kambing
      ctx.fillStyle = "#EAECEE";
      roundRect(ctx, -28, -25, 56, 55, 20);
      ctx.fill();
      // Tanduk melengkung
      ctx.strokeStyle = "#7F8C8D";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-16, -28, 12, Math.PI * 0.8, Math.PI * 1.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(16, -28, 12, Math.PI * 1.2, Math.PI * 0.2);
      ctx.stroke();
      // Janggut
      ctx.fillStyle = "#BDC3C7";
      ctx.beginPath();
      ctx.moveTo(-6, 30);
      ctx.lineTo(6, 30);
      ctx.lineTo(0, 44);
      ctx.fill();
      // Mata
      ctx.fillStyle = "#222";
      ctx.beginPath();
      ctx.arc(-12, -5, 4, 0, Math.PI * 2);
      ctx.arc(12, -5, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("kelinci")) {
      // Kelinci
      ctx.fillStyle = "#FFFFFF";
      // Telinga panjang
      ctx.beginPath();
      ctx.ellipse(-14, -34, 8, 22, -0.1, 0, Math.PI * 2);
      ctx.ellipse(14, -34, 8, 22, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FADBD8";
      ctx.beginPath();
      ctx.ellipse(-14, -34, 4, 15, -0.1, 0, Math.PI * 2);
      ctx.ellipse(14, -34, 4, 15, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Kepala
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(0, 6, 28, 0, Math.PI * 2);
      ctx.fill();
      // Mata & Hidung
      ctx.fillStyle = "#222";
      ctx.beginPath();
      ctx.arc(-11, 2, 3.5, 0, Math.PI * 2);
      ctx.arc(11, 2, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#EC7063";
      ctx.beginPath();
      ctx.arc(0, 10, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("harimau")) {
      // Harimau
      ctx.fillStyle = "#F39C12";
      ctx.beginPath();
      ctx.arc(-26, -24, 10, 0, Math.PI * 2);
      ctx.arc(26, -24, 10, 0, Math.PI * 2);
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      // Loreng hitam
      ctx.fillStyle = "#1C2833";
      ctx.fillRect(-30, -4, 12, 4);
      ctx.fillRect(18, -4, 12, 4);
      ctx.fillRect(-3, -28, 6, 12);
      // Moncong putih & mata
      ctx.fillStyle = "#FEF9E7";
      ctx.beginPath();
      ctx.arc(0, 12, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(-12, -6, 4, 0, Math.PI * 2);
      ctx.arc(12, -6, 4, 0, Math.PI * 2);
      ctx.arc(0, 8, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("singa")) {
      // Singa (Surai lebat)
      ctx.fillStyle = "#A04000";
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F5B041";
      ctx.beginPath();
      ctx.arc(0, 2, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#222";
      ctx.beginPath();
      ctx.arc(-10, -4, 3.5, 0, Math.PI * 2);
      ctx.arc(10, -4, 3.5, 0, Math.PI * 2);
      ctx.arc(0, 7, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("buaya")) {
      // Buaya
      ctx.fillStyle = "#27AE60";
      roundRect(ctx, -38, -14, 76, 30, 14);
      ctx.fill();
      // Tonjolan mata di atas
      ctx.beginPath();
      ctx.arc(-14, -18, 10, 0, Math.PI * 2);
      ctx.arc(14, -18, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F7DC6F";
      ctx.beginPath();
      ctx.arc(-14, -18, 5, 0, Math.PI * 2);
      ctx.arc(14, -18, 5, 0, Math.PI * 2);
      ctx.fill();
      // Gigi zig-zag
      ctx.fillStyle = "#FFF";
      for (let gx = -24; gx <= 20; gx += 11) {
        ctx.beginPath();
        ctx.moveTo(gx, 6);
        ctx.lineTo(gx + 5, 14);
        ctx.lineTo(gx + 10, 6);
        ctx.fill();
      }
    } else if (id.includes("ayam")) {
      // Ayam
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(0, 4, 28, 0, Math.PI * 2);
      ctx.fill();
      // Jengger merah
      ctx.fillStyle = "#E74C3C";
      ctx.beginPath();
      ctx.arc(-6, -26, 7, 0, Math.PI * 2);
      ctx.arc(4, -28, 8, 0, Math.PI * 2);
      ctx.fill();
      // Paruh kuning
      ctx.fillStyle = "#F1C40F";
      ctx.beginPath();
      ctx.moveTo(-8, 4);
      ctx.lineTo(8, 4);
      ctx.lineTo(0, 16);
      ctx.fill();
      // Mata
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(-11, -3, 3.5, 0, Math.PI * 2);
      ctx.arc(11, -3, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("bebek")) {
      // Bebek
      ctx.fillStyle = "#F7DC6F";
      ctx.beginPath();
      ctx.arc(0, 2, 28, 0, Math.PI * 2);
      ctx.fill();
      // Paruh lebar oranye
      ctx.fillStyle = "#E67E22";
      ctx.beginPath();
      ctx.ellipse(0, 12, 16, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(-11, -5, 3.5, 0, Math.PI * 2);
      ctx.arc(11, -5, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("tikus")) {
      // Tikus
      ctx.fillStyle = "#95A5A6";
      ctx.beginPath();
      ctx.arc(-22, -18, 13, 0, Math.PI * 2);
      ctx.arc(22, -18, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F5B7B1";
      ctx.beginPath();
      ctx.arc(-22, -18, 7, 0, Math.PI * 2);
      ctx.arc(22, -18, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#95A5A6";
      ctx.beginPath();
      ctx.arc(0, 4, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(-9, -2, 3, 0, Math.PI * 2);
      ctx.arc(9, -2, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#EC7063";
      ctx.beginPath();
      ctx.arc(0, 10, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Fallback hewan umum
      ctx.fillStyle = "#85C1E9";
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // 3. ILUSTRASI MAKANAN & SAYURAN
  function gambarMakanan(ctx, jenis, x, y, ukuran = 70) {
    const id = (jenis || "").toLowerCase();
    const s = ukuran / 80;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    if (id.includes("rumput")) {
      // Rumpun Rumput Hijau Segar
      ctx.fillStyle = "#2ECC71";
      const bilah = [-22, -10, 0, 10, 22];
      bilah.forEach((bx, idx) => {
        ctx.beginPath();
        ctx.moveTo(bx - 6, 22);
        ctx.quadraticCurveTo(bx + (idx % 2 === 0 ? -8 : 8), -15, bx, -24 + Math.abs(bx) * 0.3);
        ctx.quadraticCurveTo(bx + 4, -5, bx + 6, 22);
        ctx.fill();
      });
    } else if (id.includes("sayur")) {
      // Sayuran Hijau (Sawi / Kubis segar)
      ctx.fillStyle = "#27AE60";
      ctx.beginPath();
      ctx.arc(-10, -4, 18, 0, Math.PI * 2);
      ctx.arc(10, -4, 18, 0, Math.PI * 2);
      ctx.arc(0, -12, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#A9DFBF";
      ctx.beginPath();
      ctx.ellipse(0, 12, 12, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("wortel")) {
      // Wortel Oranye dengan Daun Hijau
      ctx.save();
      ctx.rotate(0.35);
      // Daun
      ctx.fillStyle = "#2ECC71";
      ctx.beginPath();
      ctx.ellipse(-6, -24, 4, 12, -0.3, 0, Math.PI * 2);
      ctx.ellipse(6, -24, 4, 12, 0.3, 0, Math.PI * 2);
      ctx.fill();
      // Umbi wortel
      ctx.fillStyle = "#E67E22";
      ctx.beginPath();
      ctx.moveTo(-13, -16);
      ctx.lineTo(13, -16);
      ctx.lineTo(0, 28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (id.includes("daging")) {
      // Potongan Daging Steak
      ctx.fillStyle = "#C0392B";
      ctx.beginPath();
      ctx.ellipse(0, 0, 28, 19, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FADBD8";
      ctx.lineWidth = 4;
      ctx.stroke();
      // Tulang putih di tengah
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(-10, -2, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("ikan")) {
      // Ikan Segar
      ctx.fillStyle = "#3498DB";
      // Ekor
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(34, -14);
      ctx.lineTo(34, 14);
      ctx.closePath();
      ctx.fill();
      // Badan ikan
      ctx.beginPath();
      ctx.ellipse(-4, 0, 24, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      // Mata ikan
      ctx.fillStyle = "#FFF";
      ctx.beginPath();
      ctx.arc(-18, -3, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(-19, -3, 1.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (id.includes("biji")) {
      // Biji-bijian / Jagung
      const posisi = [
        [-12, -8], [4, -12], [16, -4],
        [-16, 8], [0, 4], [12, 12], [-4, 16]
      ];
      posisi.forEach(([bx, by]) => {
        ctx.fillStyle = "#F1C40F";
        ctx.beginPath();
        ctx.ellipse(bx, by, 7, 5, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#B7950B";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    } else if (id.includes("cacing")) {
      // Cacing Tanah Merah Muda
      ctx.strokeStyle = "#E57373";
      ctx.lineWidth = 9;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-24, 10);
      ctx.bezierCurveTo(-12, -16, 0, 22, 12, -10);
      ctx.quadraticCurveTo(20, -20, 26, 4);
      ctx.stroke();
    } else {
      // Fallback makanan umum
      ctx.fillStyle = "#F39C12";
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  return {
    gambarDora,
    gambarHewan,
    gambarMakanan
  };
})();