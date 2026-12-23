(function (global) {
  "use strict";

  const MISI_HEWAN = [
    // --- HERBIVORA ---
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
    },
    {
      id: "kambing",
      namaHewan: "Kambing",
      familiarityOrder: 2,
      hewanImgKey: "animal_kambing",
      makananUtama: { id: "rumput_daun", label: "Rumput & Daun", imgKey: "food_rumput_daun" },
      distraktorMakanan: [
        { id: "daging", label: "Daging", imgKey: "food_daging" },
        { id: "cacing", label: "Cacing", imgKey: "food_cacing" }
      ],
      kelompokKunci: "herbivora",
      opsiAlasan: [
        { id: "tumbuhan_saja", teks: "Makan rumput & daun (tumbuhan)", cocokKelompok: "herbivora" },
        { id: "daging_ikan", teks: "Makan daging atau ikan", cocokKelompok: "karnivora" },
        { id: "tumbuhan_hewan", teks: "Makan tumbuhan & hewan kecil", cocokKelompok: "omnivora" }
      ],
      narasiSoalMakanan: "Ini kambing. Mana makanan utama kambing?",
      narasiSoalKelompok: "Kambing makan rumput dan daun. Pilih gerbang kelompok kambing.",
      narasiSoalAlasan: "Pilih alasan yang tepat untuk kambing.",
      narasiBenar: "Kambing makan rumput dan daun. Pemakan tumbuhan termasuk herbivora.",
      narasiSalahMakanan: "Lihat lagi ya, kambing biasanya makan rumput dan daun.",
      narasiSalahKelompok: "Kambing makan tumbuhan. Gerbang mana yang sesuai?"
    },
    {
      id: "kelinci",
      namaHewan: "Kelinci",
      familiarityOrder: 3,
      hewanImgKey: "animal_kelinci",
      makananUtama: { id: "wortel_sayur", label: "Wortel & Sayuran", imgKey: "food_wortel_sayur" },
      distraktorMakanan: [
        { id: "ikan_kecil", label: "Ikan Kecil", imgKey: "food_ikan" },
        { id: "cacing", label: "Cacing", imgKey: "food_cacing" }
      ],
      kelompokKunci: "herbivora",
      opsiAlasan: [
        { id: "tumbuhan_saja", teks: "Makan wortel & sayur (tumbuhan)", cocokKelompok: "herbivora" },
        { id: "daging_ikan", teks: "Makan daging atau ikan", cocokKelompok: "karnivora" },
        { id: "tumbuhan_hewan", teks: "Makan tumbuhan & hewan kecil", cocokKelompok: "omnivora" }
      ],
      narasiSoalMakanan: "Ini kelinci. Mana makanan utama kelinci?",
      narasiSoalKelompok: "Kelinci makan wortel dan sayuran. Pilih gerbang kelompok kelinci.",
      narasiSoalAlasan: "Pilih alasan yang sesuai untuk kelinci.",
      narasiBenar: "Kelinci makan wortel dan sayuran. Pemakan tumbuhan disebut herbivora.",
      narasiSalahMakanan: "Coba cek kembali, kelinci suka wortel dan sayuran.",
      narasiSalahKelompok: "Wortel dan sayuran adalah tumbuhan. Pilih gerbang herbivora atau lainnya?"
    },

    // --- KARNIVORA ---
    {
      id: "harimau",
      namaHewan: "Harimau",
      familiarityOrder: 4,
      hewanImgKey: "animal_harimau",
      makananUtama: { id: "daging", label: "Daging", imgKey: "food_daging" },
      distraktorMakanan: [
        { id: "rumput", label: "Rumput", imgKey: "food_rumput" },
        { id: "padi", label: "Biji-bijian & Padi", imgKey: "food_padi" }
      ],
      kelompokKunci: "karnivora",
      opsiAlasan: [
        { id: "tumbuhan_saja", teks: "Makan tumbuhan saja", cocokKelompok: "herbivora" },
        { id: "daging_ikan", teks: "Makan daging", cocokKelompok: "karnivora" },
        { id: "tumbuhan_hewan", teks: "Makan tumbuhan & hewan kecil", cocokKelompok: "omnivora" }
      ],
      narasiSoalMakanan: "Ini harimau. Mana makanan utama harimau?",
      narasiSoalKelompok: "Harimau makan daging. Pilih gerbang kelompok harimau.",
      narasiSoalAlasan: "Pilih alasan yang tepat untuk harimau.",
      narasiBenar: "Harimau makan daging. Hewan pemakan daging disebut karnivora.",
      narasiSalahMakanan: "Perhatikan lagi ya, harimau makan daging.",
      narasiSalahKelompok: "Harimau makan daging. Kelompok pemakan daging disebut apa?"
    },
    {
      id: "buaya",
      namaHewan: "Buaya",
      familiarityOrder: 5,
      hewanImgKey: "animal_buaya",
      makananUtama: { id: "ikan", label: "Ikan", imgKey: "food_ikan" },
      distraktorMakanan: [
        { id: "rumput_daun", label: "Rumput & Daun", imgKey: "food_rumput_daun" },
        { id: "padi", label: "Biji-bijian & Padi", imgKey: "food_padi" }
      ],
      kelompokKunci: "karnivora",
      opsiAlasan: [
        { id: "tumbuhan_saja", teks: "Makan tumbuhan saja", cocokKelompok: "herbivora" },
        { id: "daging_ikan", teks: "Makan ikan & daging", cocokKelompok: "karnivora" },
        { id: "tumbuhan_hewan", teks: "Makan tumbuhan & hewan kecil", cocokKelompok: "omnivora" }
      ],
      narasiSoalMakanan: "Ini buaya. Mana makanan utama buaya?",
      narasiSoalKelompok: "Buaya makan ikan dan daging. Pilih gerbang kelompok buaya.",
      narasiSoalAlasan: "Pilih alasan yang sesuai untuk buaya.",
      narasiBenar: "Buaya makan ikan dan daging. Pemakan daging/hewan termasuk karnivora.",
      narasiSalahMakanan: "Coba ingat lagi, buaya makan ikan dan daging.",
      narasiSalahKelompok: "Ikan dan daging adalah makanan hewan. Pilih gerbang yang tepat."
    },

    // --- OMNIVORA ---
    {
      id: "ayam",
      namaHewan: "Ayam",
      familiarityOrder: 6,
      hewanImgKey: "animal_ayam",
      makananUtama: { id: "biji_cacing", label: "Biji-bijian & Padi", imgKey: "food_padi" },
      distraktorMakanan: [
        { id: "daging", label: "Daging", imgKey: "food_daging" },
        { id: "rumput", label: "Rumput", imgKey: "food_rumput" }
      ],
      kelompokKunci: "omnivora",
      opsiAlasan: [
        { id: "tumbuhan_saja", teks: "Makan tumbuhan saja", cocokKelompok: "herbivora" },
        { id: "daging_ikan", teks: "Makan daging saja", cocokKelompok: "karnivora" },
        { id: "tumbuhan_hewan", teks: "Makan biji (tumbuhan) & cacing (hewan)", cocokKelompok: "omnivora" }
      ],
      narasiSoalMakanan: "Ini ayam. Mana makanan utama ayam?",
      narasiSoalKelompok: "Ayam makan biji-bijian dan cacing. Pilih gerbang kelompok ayam.",
      narasiSoalAlasan: "Pilih alasan yang tepat untuk ayam.",
      narasiBenar: "Ayam makan biji-bijian dan cacing. Pemakan tumbuhan dan hewan disebut omnivora.",
      narasiSalahMakanan: "Ayam makan biji-bijian dan cacing. Coba pilih kartu yang sesuai.",
      narasiSalahKelompok: "Ayam makan tumbuhan dan hewan kecil. Itu kelompok apa ya?"
    },
    {
      id: "bebek",
      namaHewan: "Bebek",
      familiarityOrder: 7,
      hewanImgKey: "animal_bebek",
      makananUtama: { id: "padi", label: "Biji-bijian & Padi", imgKey: "food_padi" },
      distraktorMakanan: [
        { id: "wortel_sayur", label: "Wortel & Sayuran", imgKey: "food_wortel_sayur" },
        { id: "daging", label: "Daging", imgKey: "food_daging" }
      ],
      kelompokKunci: "omnivora",
      opsiAlasan: [
        { id: "tumbuhan_saja", teks: "Makan tumbuhan saja", cocokKelompok: "herbivora" },
        { id: "daging_ikan", teks: "Makan daging saja", cocokKelompok: "karnivora" },
        { id: "tumbuhan_hewan", teks: "Makan padi, siput & ikan kecil", cocokKelompok: "omnivora" }
      ],
      narasiSoalMakanan: "Ini bebek. Mana makanan utama bebek?",
      narasiSoalKelompok: "Bebek makan padi, siput, dan ikan kecil. Pilih gerbang kelompok bebek.",
      narasiSoalAlasan: "Pilih alasan yang tepat untuk bebek.",
      narasiBenar: "Bebek makan padi, siput, dan ikan kecil. Pemakan tumbuhan dan hewan disebut omnivora.",
      narasiSalahMakanan: "Coba lihat lagi, bebek makan padi, siput, dan ikan kecil.",
      narasiSalahKelompok: "Bebek makan tumbuhan dan hewan kecil. Gerbang mana yang sesuai?"
    }
  ];

  global.MisiHewanData = MISI_HEWAN;
})(window);