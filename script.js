// ==========================================================================
// Dokumen Akreditasi Puskesmas Builder Pro v1.0 by Anwar Hidayat
// 3-in-1 Generator:
// 1. SK Kepala Puskesmas (Lex Specialis UU 12/2011 & Permendagri 1/2023)
// 2. Pedoman Akreditasi Puskesmas (Cover + Pengesahan + Daftar Isi + BAB)
// 3. Panduan Akreditasi Puskesmas (Cover + Pengesahan + Daftar Isi + BAB)
// ==========================================================================

var PAPER_MODES = {
    'a4-portrait':  { w: '210mm', h: '297mm', landscape: false, label: 'A4' },
    'f4-portrait':  { w: '215mm', h: '330mm', landscape: false, label: 'F4' },
    'a4-landscape': { w: '297mm', h: '210mm', landscape: true,  label: 'A4-L' },
    'f4-landscape': { w: '330mm', h: '215mm', landscape: true,  label: 'F4-L' }
};

var FONT_FAMILIES = {
    bookman: { css: '"Bookman Old Style", Georgia, "Times New Roman", serif', label: 'Bookman' },
    arial:   { css: 'Arial, Helvetica, sans-serif', label: 'Arial' },
    times:   { css: '"Times New Roman", Times, serif', label: 'Times' }
};

var DIKTUM_LABELS = [
    'KESATU', 'KEDUA', 'KETIGA', 'KEEMPAT', 'KELIMA',
    'KEENAM', 'KETUJUH', 'KEDELAPAN', 'KESEMBILAN', 'KESEPULUH',
    'KESEBELAS', 'KEDUABELAS', 'KETIGABELAS', 'KEEMPATBELAS', 'KELIMABELAS',
    'KEENAMBELAS', 'KETUJUHBELAS', 'KEDELAPANBELAS', 'KESEMBILANBELAS', 'KEDUAPULUH'
];

var ROMAN_NUMERALS = [
    'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
    'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'
];

var currentDocMode = 'sk'; // 'sk' | 'pedoman' | 'panduan'
var currentPaperMode = 'a4-portrait';
var currentFontFamily = 'bookman';
var currentFontSize = 12;
var customLogoDataUrl = '';
var totalRenderedPages = 1;

// ==========================================================================
// STATE DEFAULT MASING-MASING 3 JENIS DOKUMEN
// ==========================================================================

function getTodayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function getDefaultYear() {
    return String(new Date().getFullYear());
}

var skState = {
    judul: 'PENETAPAN TIM PENINGKATAN MUTU DAN KESELAMATAN PASIEN UPTD PUSKESMAS JAMBESARI TAHUN ' + getDefaultYear(),
    kodeDepan: '188',
    noUrut: '001',
    kodeUnit: '430.9.3.15',
    tahun: getDefaultYear(),
    nomorLengkap: '',
    isManualNomor: false,
    tanggal: getTodayISO(),
    showKop: true,
    showRahmat: true,
    nomorColon: false,
    menimbang: [
        'bahwa dalam rangka meningkatkan mutu pelayanan kesehatan dan keselamatan pasien secara berkesinambungan di UPTD Puskesmas Jambesari, perlu dibentuk Tim Peningkatan Mutu dan Keselamatan Pasien;',
        'bahwa berdasarkan pertimbangan sebagaimana dimaksud dalam huruf a, perlu menetapkan Keputusan Kepala UPTD Puskesmas Jambesari tentang Penetapan Tim Peningkatan Mutu dan Keselamatan Pasien UPTD Puskesmas Jambesari Tahun ' + getDefaultYear() + ';'
    ],
    mengingat: [
        'Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan;',
        'Peraturan Pemerintah Nomor 28 Tahun 2024 tentang Peraturan Pelaksanaan Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan;',
        'Peraturan Menteri Kesehatan Nomor 34 Tahun 2022 tentang Akreditasi Pusat Kesehatan Masyarakat, Klinik, Laboratorium Kesehatan, Unit Transfusi Darah, Tempat Praktik Mandiri Dokter, dan Tempat Praktik Mandiri Dokter Gigi;',
        'Peraturan Menteri Kesehatan Nomor 19 Tahun 2024 tentang Penyelenggaraan Pusat Kesehatan Masyarakat;'
    ],
    memperhatikan: [],
    diktum: [
        'Membentuk Tim Peningkatan Mutu dan Keselamatan Pasien UPTD Puskesmas Jambesari Tahun ' + getDefaultYear() + ' dengan susunan keanggotaan dan uraian tugas sebagaimana tercantum dalam Lampiran yang merupakan bagian tidak terpisahkan dari Keputusan ini.',
        'Tim sebagaimana dimaksud pada Diktum KESATU bertugas merencanakan, melaksanakan, memantau, dan mengevaluasi program peningkatan mutu dan keselamatan pasien serta melaporkan hasilnya secara berkala kepada Kepala UPTD Puskesmas Jambesari.',
        'Segala biaya yang timbul akibat ditetapkannya Keputusan ini dibebankan pada anggaran UPTD Puskesmas Jambesari sesuai ketentuan peraturan perundang-undangan.',
        'Keputusan ini mulai berlaku sejak tanggal ditetapkan, dengan ketentuan apabila di kemudian hari terdapat kekeliruan akan dilakukan perbaikan sebagaimana mestinya.'
    ],
    tembusan: [
        'Kepala Dinas Kesehatan Kabupaten Bondowoso;',
        'Yang bersangkutan untuk dilaksanakan sebagaimana mestinya;',
        'Arsip.'
    ],
    showLampiran: true,
    lampiran: {
        judul: 'SUSUNAN TIM PENINGKATAN MUTU DAN KESELAMATAN PASIEN UPTD PUSKESMAS JAMBESARI TAHUN ' + getDefaultYear(),
        intro: '',
        cols: ['No', 'Nama / Jabatan', 'Kedudukan dalam Tim', 'Uraian Tugas Pokok'],
        rows: [
            ['1', 'Penanggung Jawab Mutu', 'Ketua Tim Mutu', 'Mengkoordinasikan seluruh program peningkatan mutu dan keselamatan pasien'],
            ['2', 'Koordinator Keselamatan Pasien', 'Anggota', 'Melaksanakan pelaporan insiden keselamatan pasien dan manajemen risiko klinis'],
            ['3', 'Koordinator PPI', 'Anggota', 'Melaksanakan program pencegahan dan pengendalian infeksi di seluruh unit']
        ],
        outro: ''
    }
};

function createPedomanPelayananChapters() {
    return [
        {
            judul: 'PENDAHULUAN',
            intro: '',
            subs: [
                { judul: 'Latar Belakang', isi: 'Pusat Kesehatan Masyarakat (Puskesmas) merupakan fasilitas pelayanan kesehatan tingkat pertama yang menyelenggarakan upaya kesehatan masyarakat dan upaya kesehatan perseorangan secara terintegrasi. Dalam rangka menjamin mutu dan kesinambungan pelayanan sesuai standar akreditasi serta Integrasi Layanan Primer (ILP), diperlukan pedoman kerja yang baku sebagai acuan seluruh petugas.' },
                { judul: 'Tujuan Pedoman', isi: '1. Menjadi acuan operasional bagi seluruh petugas dalam menyelenggarakan pelayanan secara terstandar.\n2. Meningkatkan mutu pelayanan, efektivitas koordinasi antar klaster, serta keselamatan pasien dan sasaran.\n3. Mendukung tercapainya indikator kinerja dan standar akreditasi Puskesmas.' },
                { judul: 'Ruang Lingkup Pelayanan', isi: 'Pedoman ini berlaku bagi seluruh penyelenggaraan pelayanan kesehatan pada unit kerja dan klaster terkait di lingkungan UPTD Puskesmas Jambesari, mencakup kegiatan promotif, preventif, kuratif, rehabilitatif, dan/atau paliatif.' },
                { judul: 'Batasan Operasional', isi: '1. Pelayanan Kesehatan Terintegrasi adalah pelayanan berbasis siklus hidup yang dilaksanakan lintas klaster.\n2. Standar Operasional Prosedur (SOP) adalah serangkaian instruksi tertulis yang dibakukan mengenai proses penyelenggaraan aktivitas pelayanan.' },
                { judul: 'Landasan Hukum', isi: '1. Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan.\n2. Peraturan Pemerintah Nomor 28 Tahun 2024 tentang Peraturan Pelaksanaan Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan.\n3. Peraturan Menteri Kesehatan Nomor 34 Tahun 2022 tentang Akreditasi Puskesmas.\n4. Peraturan Menteri Kesehatan Nomor 19 Tahun 2024 tentang Penyelenggaraan Pusat Kesehatan Masyarakat.' }
            ]
        },
        {
            judul: 'STANDAR KETENAGAAN',
            intro: '',
            subs: [
                { judul: 'Kualifikasi Sumber Daya Manusia', isi: 'Penyelenggaraan pelayanan dilaksanakan oleh tenaga medis, tenaga kesehatan, dan tenaga pendukung kesehatan yang memiliki kompetensi, STR, dan SIP sesuai ketentuan peraturan perundang-undangan.\n\n| No | Jenis Tenaga | Kualifikasi Pendidikan | Jumlah Tersedia | Keterangan |\n| 1 | Dokter Umum | Profesi Dokter | 2 | Memiliki STR & SIP aktif |\n| 2 | Perawat | D3 / Ners | 6 | Memiliki STR & SIP aktif |\n| 3 | Bidan | D3 / Profesi Bidan | 5 | Memiliki STR & SIP aktif |' },
                { judul: 'Distribusi Ketenagaan', isi: 'Penempatan tenaga diatur berdasarkan analisis beban kerja dan kebutuhan klaster pelayanan agar seluruh jadwal layanan terpenuhi tanpa hambatan.' },
                { judul: 'Jadwal Kegiatan', isi: 'Pelayanan rawat jalan dilaksanakan setiap hari kerja sesuai jam operasional Puskesmas, sedangkan pelayanan gawat darurat dan persalinan diselenggarakan selama 24 jam dengan sistem pembagian shift.' }
            ]
        },
        {
            judul: 'STANDAR FASILITAS',
            intro: '',
            subs: [
                { judul: 'Denah Ruang', isi: 'Penataan ruang pelayanan memperhatikan alur pasien yang searah, pemisahan zona infeksius dan non-infeksius, ventilasi yang memadai, serta aksesibilitas bagi penyandang disabilitas dan lansia.' },
                { judul: 'Standar Fasilitas', isi: 'Seluruh peralatan medis dan non-medis memenuhi standar Kementerian Kesehatan, tercatat dalam ASPAK, dan dilakukan pemeliharaan serta kalibrasi berkala.' }
            ]
        },
        {
            judul: 'TATA LAKSANA PELAYANAN',
            intro: '',
            subs: [
                { judul: 'Lingkup Kegiatan', isi: 'Mencakup pendaftaran, skrining awal, pengkajian klinis, penegakan diagnosis, tindakan/terapi, edukasi pasien, rujukan internal/eksternal, hingga pemantauan tindak lanjut.' },
                { judul: 'Metode', isi: 'Pelayanan dilaksanakan dengan pendekatan siklus hidup (Integrasi Layanan Primer), komunikasi efektif, dan kolaborasi antar profesi.' },
                { judul: 'Langkah Kegiatan', isi: '1. Petugas melakukan identifikasi pasien menggunakan minimal dua identitas.\n2. Petugas melakukan pengkajian awal dan pencatatan pada Rekam Medis Elektronik (RME).\n3. Dokter/tenaga kesehatan memberikan tata laksana sesuai Panduan Praktik Klinis (PPK) dan SOP terkait.\n4. Petugas memberikan edukasi dan mendokumentasikan seluruh hasil layanan.' }
            ]
        },
        {
            judul: 'LOGISTIK',
            intro: 'Pengelolaan obat, bahan medis habis pakai (BMHP), reagen, dan alat tulis kantor dilakukan melalui perencanaan kebutuhan (RKO), permintaan teratur ke gudang farmasi/logistik, penyimpanan sesuai standar FEFO/FIFO, serta pencatatan stok berkala.',
            subs: []
        },
        {
            judul: 'KESELAMATAN SASARAN KEGIATAN / PROGRAM',
            intro: 'Setiap penyelenggaraan pelayanan dan kegiatan luar gedung wajib menerapkan identifikasi sasaran yang tepat, pengelolaan risiko klinis dan non-klinis, serta pelaporan insiden keselamatan pasien sesuai alur Tim Keselamatan Pasien.',
            subs: []
        },
        {
            judul: 'KESELAMATAN KERJA',
            intro: 'Seluruh petugas wajib mematuhi prinsip Kesehatan dan Keselamatan Kerja (K3) serta Pencegahan dan Pengendalian Infeksi (PPI), meliputi penggunaan Alat Pelindung Diri (APD) sesuai indikasi, kebersihan tangan 5 momen, pengelolaan limbah B3 medis, dan penanganan pajanan benda tajam.',
            subs: []
        },
        {
            judul: 'PENGENDALIAN MUTU',
            intro: 'Pengendalian mutu dilaksanakan secara berkesinambungan melalui pengukuran Indikator Nasional Mutu (INM), Indikator Mutu Prioritas Puskesmas (IMPP), audit internal, rapat tinjauan manajemen, serta siklus perbaikan PDSA/PDCA.',
            subs: []
        },
        {
            judul: 'PENUTUP',
            intro: 'Pedoman ini disusun sebagai acuan operasional bagi seluruh sumber daya manusia di UPTD Puskesmas Jambesari. Evaluasi dan peninjauan ulang pedoman dilakukan secara berkala minimal setiap satu tahun sekali atau apabila terdapat perubahan regulasi yang mendasar.',
            subs: []
        }
    ];
}

function createPedomanPengorganisasianChapters() {
    return [
        { judul: 'PENDAHULUAN', intro: 'Pedoman Pengorganisasian ini disusun untuk memberikan kejelasan struktur, tata hubungan kerja, uraian tugas, wewenang, dan mekanisme pelaporan di lingkungan UPTD Puskesmas Jambesari.', subs: [] },
        { judul: 'GAMBARAN UMUM PUSKESMAS', intro: 'UPTD Puskesmas Jambesari merupakan unit pelaksana teknis daerah di bawah Dinas Kesehatan Kabupaten Bondowoso yang menyelenggarakan pelayanan kesehatan tingkat pertama bagi masyarakat di wilayah kerjanya.', subs: [] },
        { judul: 'VISI, MISI, FALSAFAH, NILAI DAN TUJUAN PUSKESMAS', intro: 'Visi, misi, tata nilai, dan tujuan Puskesmas ditetapkan selaras dengan arah pembangunan kesehatan Pemerintah Kabupaten Bondowoso dan kebutuhan masyarakat setempat.', subs: [] },
        { judul: 'STRUKTUR ORGANISASI PUSKESMAS', intro: 'Struktur organisasi Puskesmas disusun berdasarkan sistem klaster Integrasi Layanan Primer (Klaster 1 Manajemen, Klaster 2 Ibu dan Anak, Klaster 3 Usia Dewasa dan Lanjut Usia, Klaster 4 Penanggulangan Penyakit Menular, serta Lintas Klaster).', subs: [] },
        { judul: 'STRUKTUR ORGANISASI UNIT KERJA / KLASTER', intro: 'Masing-masing klaster dipimpin oleh Penanggung Jawab Klaster yang bertanggung jawab langsung kepada Kepala Puskesmas.', subs: [] },
        { judul: 'URAIAN JABATAN', intro: 'Setiap jabatan memiliki uraian tugas pokok, fungsi, tanggung jawab, wewenang, dan persyaratan kompetensi yang ditetapkan melalui Surat Keputusan Kepala Puskesmas.', subs: [] },
        { judul: 'TATA HUBUNGAN KERJA', intro: 'Tata hubungan kerja meliputi koordinasi internal antar klaster dan lintas klaster serta koordinasi eksternal dengan Dinas Kesehatan, rumah sakit rujukan, lintas sektor, dan jaringan pelayanan kesehatan desa.', subs: [] },
        { judul: 'POLA KETENAGAAN DAN KUALIFIKASI PERSONIL', intro: 'Perencanaan dan pemenuhan ketenagaan disusun berdasarkan analisis beban kerja (ABK) dan peta jabatan Puskesmas.', subs: [] },
        { judul: 'KEGIATAN ORIENTASI', intro: 'Setiap pegawai baru wajib mengikuti program orientasi umum dan orientasi khusus unit kerja sebelum melaksanakan tugas pelayanan secara mandiri.', subs: [] },
        { judul: 'PERTEMUAN / RAPAT', intro: 'Rapat koordinasi diselenggarakan secara rutin melalui Lokakarya Mini Bulanan, Lokakarya Mini Lintas Sektor Triwulanan, rapat klaster, dan Rapat Tinjauan Manajemen.', subs: [] },
        { judul: 'PELAPORAN', intro: 'Pelaporan kinerja dilaksanakan secara harian, bulanan, triwulanan, dan tahunan kepada Kepala Puskesmas serta Dinas Kesehatan Kabupaten Bondowoso.', subs: [] }
    ];
}

function createPanduanDefaultChapters() {
    return [
        {
            judul: 'DEFINISI',
            intro: 'Identifikasi pasien adalah suatu prosedur untuk memastikan ketepatan identitas individu yang akan menerima pelayanan atau tindakan kesehatan serta mencocokkan pelayanan/tindakan tersebut dengan individu yang tepat, sehingga mencegah terjadinya kesalahan medis.',
            subs: []
        },
        {
            judul: 'RUANG LINGKUP',
            intro: 'Panduan ini diterapkan oleh seluruh tenaga medis, tenaga kesehatan, dan petugas pendaftaran pada setiap titik pelayanan di UPTD Puskesmas Jambesari, meliputi:\n1. Sebelum pemberian obat.\n2. Sebelum pengambilan darah atau spesimen klinis lainnya untuk pemeriksaan laboratorium.\n3. Sebelum pelaksanaan tindakan medis atau prosedur diagnostik.\n4. Sebelum penyerahan obat di ruang farmasi dan penyerahan hasil laboratorium.',
            subs: []
        },
        {
            judul: 'TATA LAKSANA',
            intro: '',
            subs: [
                { judul: 'Prinsip Identifikasi Pasien', isi: '1. Identifikasi dilakukan menggunakan minimal 2 (dua) dari 4 (empat) identitas aktif: Nama Lengkap, Tanggal Lahir, Nomor Rekam Medis, atau Nomor Induk Kependudukan (NIK).\n2. Nomor kamar atau lokasi tempat tidur dilarang digunakan sebagai identitas pasien.\n3. Verifikasi dilakukan dengan mengajukan pertanyaan terbuka (contoh: "Mohon sebutkan nama lengkap dan tanggal lahir Bapak/Ibu").' },
                { judul: 'Identifikasi pada Kondisi Khusus', isi: '1. Pasien tidak sadar, bayi baru lahir, atau pasien dengan gangguan komunikasi diverifikasi melalui keluarga/pendamping yang sah serta dicocokkan dengan gelang identitas/rekam medis.\n2. Pasien dengan nama yang sama diberi penanda kewaspadaan pada berkas/sistem Rekam Medis Elektronik.' }
            ]
        },
        {
            judul: 'DOKUMENTASI',
            intro: '1. Seluruh hasil verifikasi identitas dicatat pada Rekam Medis Elektronik (RME) dan formulir tindakan terkait.\n2. Kepatuhan pelaksanaan identifikasi pasien diaudit secara berkala sebagai bagian dari Indikator Nasional Mutu (INM) dan dilaporkan setiap bulan kepada Tim Mutu Puskesmas.',
            subs: []
        }
    ];
}

var pedomanState = {
    docKind: 'PEDOMAN',
    judul: 'PEDOMAN PENYELENGGARAAN PELAYANAN KESEHATAN KLASTER 1 MANAJEMEN',
    subjudul: 'Integrasi Layanan Primer (ILP) UPTD Puskesmas Jambesari',
    kodeDepan: '400.7',
    noUrut: '001',
    kodeUnit: '430.9.3.15',
    tahun: getDefaultYear(),
    nomorLengkap: '',
    isManualNomor: false,
    penyusun: 'Tim Penyusun Dokumen Akreditasi',
    tahunCover: getDefaultYear(),
    tanggal: getTodayISO(),
    showPengesahan: true,
    showKataPengantar: true,
    showDaftarIsi: true,
    babNewPage: true,
    showRunningHeader: true,
    jabatanPenyusun: 'Penanggung Jawab Mutu',
    namaPenyusun: 'Anwar Hidayat, S.KM.',
    nipPenyusun: '19850101 201001 1 001',
    kataPengantar: 'Puji syukur kami panjatkan ke hadirat Tuhan Yang Maha Esa atas tersusunnya Pedoman Penyelenggaraan Pelayanan ini di UPTD Puskesmas Jambesari.\n\nPedoman ini disusun sebagai acuan bagi seluruh petugas dalam melaksanakan pelayanan kesehatan yang bermutu, aman, terintegrasi, dan sesuai dengan standar akreditasi Puskesmas serta regulasi yang berlaku.\n\nKami menyadari bahwa pedoman ini masih memerlukan penyempurnaan di masa mendatang. Oleh karena itu, saran dan masukan yang konstruktif sangat kami harapkan demi peningkatan mutu pelayanan kesehatan kepada masyarakat.',
    chapters: createPedomanPelayananChapters()
};

var panduanState = {
    docKind: 'PANDUAN',
    judul: 'PANDUAN IDENTIFIKASI PASIEN',
    subjudul: 'Keselamatan Pasien UPTD Puskesmas Jambesari',
    kodeDepan: '400.7',
    noUrut: '001',
    kodeUnit: '430.9.3.15',
    tahun: getDefaultYear(),
    nomorLengkap: '',
    isManualNomor: false,
    penyusun: 'Tim Keselamatan Pasien UPTD Puskesmas Jambesari',
    tahunCover: getDefaultYear(),
    tanggal: getTodayISO(),
    showPengesahan: true,
    showKataPengantar: false,
    showDaftarIsi: true,
    babNewPage: false,
    showRunningHeader: true,
    jabatanPenyusun: 'Koordinator Keselamatan Pasien',
    namaPenyusun: 'Anwar Hidayat, S.KM.',
    nipPenyusun: '19850101 201001 1 001',
    kataPengantar: 'Puji syukur ke hadirat Tuhan Yang Maha Esa, Panduan ini disusun sebagai petunjuk teknis pelaksanaan kegiatan di UPTD Puskesmas Jambesari agar berjalan aman, seragam, dan terukur.',
    chapters: createPanduanDefaultChapters()
};

function getActiveBook() {
    return currentDocMode === 'panduan' ? panduanState : pedomanState;
}

// ==========================================================================
// INISIALISASI HALAMAN
// ==========================================================================

window.addEventListener('DOMContentLoaded', function () {
    skState.nomorLengkap = assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
    pedomanState.nomorLengkap = assembleNomor(pedomanState.kodeDepan, pedomanState.noUrut, pedomanState.kodeUnit, pedomanState.tahun);
    panduanState.nomorLengkap = assembleNomor(panduanState.kodeDepan, panduanState.noUrut, panduanState.kodeUnit, panduanState.tahun);

    applyPaperModeStyles(currentPaperMode);
    applyFontStyles();
    syncUIForCurrentMode();
    updatePreview();

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
            updatePreview();
        });
    }
});

// ==========================================================================
// SWITCHER MODE DOKUMEN, KERTAS, FONT, & LOGO
// ==========================================================================

function setDocMode(mode) {
    if (mode !== 'sk' && mode !== 'pedoman' && mode !== 'panduan') return;
    currentDocMode = mode;

    // Default tipografi cerdas: SK memakai Bookman Old Style 12pt (Permendagri 1/2023), Pedoman/Panduan Arial 11pt
    if (mode === 'sk') {
        currentFontFamily = 'bookman';
        currentFontSize = 12;
    } else {
        currentFontFamily = 'arial';
        currentFontSize = 11;
    }
    applyFontStyles();

    var btns = document.querySelectorAll('.doc-btn');
    for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('active', btns[i].getAttribute('data-doc') === mode);
    }

    syncUIForCurrentMode();
    updatePreview();
}

function setPaperMode(modeKey) {
    if (!PAPER_MODES[modeKey]) return;
    currentPaperMode = modeKey;
    applyPaperModeStyles(modeKey);

    var buttons = document.querySelectorAll('.paper-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.toggle('active', buttons[i].getAttribute('data-mode') === modeKey);
    }
    updatePreview();
}

function applyPaperModeStyles(modeKey) {
    var cfg = PAPER_MODES[modeKey];
    document.documentElement.style.setProperty('--page-w', cfg.w);
    document.documentElement.style.setProperty('--page-h', cfg.h);
    var printStyleEl = document.getElementById('dynamicPagePrintStyle');
    if (printStyleEl) {
        printStyleEl.textContent = '@page { size: ' + cfg.w + ' ' + cfg.h + '; margin: 0; }';
    }
}

function setFontFamily(famKey) {
    if (!FONT_FAMILIES[famKey]) return;
    currentFontFamily = famKey;
    applyFontStyles();
    updatePreview();
}

function setFontSize(ptVal) {
    if (ptVal !== 10 && ptVal !== 11 && ptVal !== 12) return;
    currentFontSize = ptVal;
    applyFontStyles();
    updatePreview();
}

function applyFontStyles() {
    var fam = FONT_FAMILIES[currentFontFamily] || FONT_FAMILIES.bookman;
    document.documentElement.style.setProperty('--doc-font-family', fam.css);
    document.documentElement.style.setProperty('--doc-font-size', currentFontSize + 'pt');

    var sel = document.getElementById('selFontFamily');
    if (sel) sel.value = currentFontFamily;

    var fBtns = document.querySelectorAll('.font-btn');
    for (var i = 0; i < fBtns.length; i++) {
        fBtns[i].classList.toggle('active', parseInt(fBtns[i].getAttribute('data-font'), 10) === currentFontSize);
    }
}

function handleLogoUpload(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
        customLogoDataUrl = e.target.result;
        updatePreview();
    };
    reader.readAsDataURL(file);
}

function printDocument() {
    updatePreview();
    requestAnimationFrame(function () {
        window.print();
    });
}

// ==========================================================================
// SINKRONISASI FORM SIDEBAR SESUAI MODE AKTIF
// ==========================================================================

function syncUIForCurrentMode() {
    var panelSK = document.getElementById('panelSK');
    var panelBook = document.getElementById('panelBook');

    if (currentDocMode === 'sk') {
        panelSK.style.display = 'block';
        panelBook.style.display = 'none';
        loadSKFormFromState();
    } else {
        panelSK.style.display = 'none';
        panelBook.style.display = 'block';
        loadBookFormFromState();
    }
}

function assembleNomor(depan, urut, unit, tahun) {
    var parts = [];
    if ((depan || '').trim()) parts.push(depan.trim());
    if ((urut || '').trim()) parts.push(urut.trim());
    if ((unit || '').trim()) parts.push(unit.trim());
    if ((tahun || '').trim()) parts.push(tahun.trim());
    return parts.join('/');
}

function loadSKFormFromState() {
    document.getElementById('skJudul').value = skState.judul || '';
    document.getElementById('skKodeDepan').value = skState.kodeDepan || '';
    document.getElementById('skNoUrut').value = skState.noUrut || '';
    document.getElementById('skKodeUnit').value = skState.kodeUnit || '';
    document.getElementById('skTahun').value = skState.tahun || '';
    document.getElementById('skNomorLengkap').value = skState.nomorLengkap || assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
    document.getElementById('skTanggal').value = skState.tanggal || getTodayISO();
    document.getElementById('skShowKop').checked = !!skState.showKop;
    document.getElementById('skShowRahmat').checked = !!skState.showRahmat;
    document.getElementById('skNomorColon').checked = !!skState.nomorColon;

    document.getElementById('radLampiranYa').checked = !!skState.showLampiran;
    document.getElementById('radLampiranTidak').checked = !skState.showLampiran;
    document.getElementById('skLampiranWrapper').style.display = skState.showLampiran ? 'block' : 'none';

    document.getElementById('skLampiranJudul').value = skState.lampiran.judul || '';
    document.getElementById('skLampiranIntro').value = skState.lampiran.intro || '';
    document.getElementById('skLampiranCols').value = (skState.lampiran.cols || []).join(', ');
    document.getElementById('skLampiranOutro').value = skState.lampiran.outro || '';

    renderSKAllLists();
    renderSKLampiranRows();
}

function syncNomorSKFromParts() {
    skState.kodeDepan = document.getElementById('skKodeDepan').value;
    skState.noUrut = document.getElementById('skNoUrut').value;
    skState.kodeUnit = document.getElementById('skKodeUnit').value;
    skState.tahun = document.getElementById('skTahun').value;
    skState.isManualNomor = false;
    skState.nomorLengkap = assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
    document.getElementById('skNomorLengkap').value = skState.nomorLengkap;
    updatePreview();
}

function onManualNomorSKInput() {
    skState.isManualNomor = true;
    skState.nomorLengkap = document.getElementById('skNomorLengkap').value;
    updatePreview();
}

function resetNomorSKAuto() {
    if (!skState.tahun.trim()) skState.tahun = getDefaultYear();
    document.getElementById('skTahun').value = skState.tahun;
    syncNomorSKFromParts();
}

function loadBookFormFromState() {
    var b = getActiveBook();
    var isPanduan = (currentDocMode === 'panduan');
    var kindLabel = isPanduan ? 'Panduan' : 'Pedoman';

    document.getElementById('panelBookHeader').innerHTML =
        '<i class="fa-solid ' + (isPanduan ? 'fa-book-open' : 'fa-book') + '"></i> Konten ' + kindLabel + ' Akreditasi';
    document.getElementById('lblBookJudul').textContent = 'Judul ' + kindLabel;
    document.getElementById('lblBookNomor').textContent = 'Pengaturan Nomor ' + kindLabel + ' (Default: 400.7/{no}/430.9.3.15/2026)';

    var presetHtml = '';
    if (!isPanduan) {
        presetHtml =
            '<button type="button" class="btn btn-sm btn-outline" style="width:auto;" onclick="applyBookPreset(\'pedoman-pelayanan\')"><i class="fa-solid fa-wand-magic-sparkles"></i> Preset Pedoman Pelayanan/ILP (9 BAB)</button>' +
            '<button type="button" class="btn btn-sm btn-outline" style="width:auto;" onclick="applyBookPreset(\'pedoman-organisasi\')"><i class="fa-solid fa-sitemap"></i> Preset Pedoman Pengorganisasian (11 BAB)</button>';
    } else {
        presetHtml =
            '<button type="button" class="btn btn-sm btn-outline" style="width:auto;" onclick="applyBookPreset(\'panduan-standar\')"><i class="fa-solid fa-wand-magic-sparkles"></i> Muat Preset Panduan Standar Akreditasi (4 BAB)</button>';
    }
    document.getElementById('bookPresetBar').innerHTML = presetHtml;

    document.getElementById('bookJudul').value = b.judul || '';
    document.getElementById('bookSubjudul').value = b.subjudul || '';
    document.getElementById('bookKodeDepan').value = b.kodeDepan || '';
    document.getElementById('bookNoUrut').value = b.noUrut || '';
    document.getElementById('bookKodeUnit').value = b.kodeUnit || '';
    document.getElementById('bookTahun').value = b.tahun || '';
    document.getElementById('bookNomorLengkap').value = b.nomorLengkap || assembleNomor(b.kodeDepan, b.noUrut, b.kodeUnit, b.tahun);
    document.getElementById('bookPenyusun').value = b.penyusun || '';
    document.getElementById('bookTahunCover').value = b.tahunCover || getDefaultYear();
    document.getElementById('bookTanggal').value = b.tanggal || getTodayISO();

    document.getElementById('bookShowPengesahan').checked = !!b.showPengesahan;
    document.getElementById('bookShowKataPengantar').checked = !!b.showKataPengantar;
    document.getElementById('bookShowDaftarIsi').checked = !!b.showDaftarIsi;
    document.getElementById('bookBabNewPage').checked = !!b.babNewPage;
    document.getElementById('bookShowRunningHeader').checked = !!b.showRunningHeader;

    document.getElementById('bookJabatanPenyusun').value = b.jabatanPenyusun || '';
    document.getElementById('bookNamaPenyusun').value = b.namaPenyusun || '';
    document.getElementById('bookNipPenyusun').value = b.nipPenyusun || '';
    document.getElementById('bookKataPengantar').value = b.kataPengantar || '';

    toggleBookExtraSections();
    renderBookChaptersBuilder();
}

function toggleBookExtraSections() {
    var b = getActiveBook();
    document.getElementById('bookPengesahanWrap').style.display = b.showPengesahan ? 'block' : 'none';
    document.getElementById('bookKataPengantarWrap').style.display = b.showKataPengantar ? 'block' : 'none';
}

function syncNomorBookFromParts() {
    var b = getActiveBook();
    b.kodeDepan = document.getElementById('bookKodeDepan').value;
    b.noUrut = document.getElementById('bookNoUrut').value;
    b.kodeUnit = document.getElementById('bookKodeUnit').value;
    b.tahun = document.getElementById('bookTahun').value;
    b.isManualNomor = false;
    b.nomorLengkap = assembleNomor(b.kodeDepan, b.noUrut, b.kodeUnit, b.tahun);
    document.getElementById('bookNomorLengkap').value = b.nomorLengkap;
    updatePreview();
}

function onManualNomorBookInput() {
    var b = getActiveBook();
    b.isManualNomor = true;
    b.nomorLengkap = document.getElementById('bookNomorLengkap').value;
    updatePreview();
}

function resetNomorBookAuto() {
    var b = getActiveBook();
    if (!b.tahun.trim()) b.tahun = getDefaultYear();
    document.getElementById('bookTahun').value = b.tahun;
    syncNomorBookFromParts();
}

function applyBookPreset(presetName) {
    if (!confirm('Muat ulang struktur BAB dari preset? Isi BAB saat ini akan diganti.')) return;
    var b = getActiveBook();
    if (presetName === 'pedoman-pelayanan') {
        b.chapters = createPedomanPelayananChapters();
    } else if (presetName === 'pedoman-organisasi') {
        b.chapters = createPedomanPengorganisasianChapters();
    } else if (presetName === 'panduan-standar') {
        b.chapters = createPanduanDefaultChapters();
    }
    renderBookChaptersBuilder();
    updatePreview();
}

// ==========================================================================
// BUILDER DINAMIS SK (MENIMBANG, MENGINGAT, MEMPERHATIKAN, DIKTUM, LAMPIRAN)
// ==========================================================================

function getAlphaLabel(idx) {
    var letters = 'abcdefghijklmnopqrstuvwxyz';
    return idx < 26 ? letters[idx] : ('a' + letters[idx % 26]);
}

function getDiktumLabel(idx) {
    return DIKTUM_LABELS[idx] || ('KE-' + (idx + 1));
}

function renderSKAllLists() {
    renderSKSimpleList('menimbang', 'skMenimbangContainer', function (i) { return 'Huruf ' + getAlphaLabel(i) + '.'; }, 'bahwa ...;');
    renderSKSimpleList('mengingat', 'skMengingatContainer', function (i) { return 'Butir ' + (i + 1) + '.'; }, 'Undang-Undang / Peraturan ...;');
    renderSKSimpleList('memperhatikan', 'skMemperhatikanContainer', function (i) { return 'Butir ' + (i + 1) + '.'; }, 'Surat Edaran / Berita Acara ...;');
    renderSKSimpleList('diktum', 'skDiktumContainer', function (i) { return getDiktumLabel(i); }, 'Isi ketetapan diktum...');
    renderSKSimpleList('tembusan', 'skTembusanContainer', function (i) { return 'Tembusan ' + (i + 1); }, 'Nama instansi / pejabat tembusan...');
}

function renderSKSimpleList(field, containerId, labelFn, placeholder) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var arr = skState[field] || [];
    if (arr.length === 0) {
        el.innerHTML = '<div class="help-text" style="font-style:italic; margin-bottom:6px;">Belum ada item (tidak ditampilkan pada dokumen jika kosong).</div>';
        return;
    }
    var html = '';
    for (var i = 0; i < arr.length; i++) {
        html += '<div class="builder-item">';
        html += '<div class="builder-item-header">';
        html += '<span>' + escapeHtml(labelFn(i)) + '</span>';
        html += '<div class="builder-actions">';
        if (i > 0) html += '<button type="button" class="btn btn-sm btn-ghost" onclick="moveSKListItem(\'' + field + '\',' + i + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>';
        if (i < arr.length - 1) html += '<button type="button" class="btn btn-sm btn-ghost" onclick="moveSKListItem(\'' + field + '\',' + i + ',1)"><i class="fa-solid fa-arrow-down"></i></button>';
        html += '<button type="button" class="btn btn-sm btn-danger" onclick="removeSKListItem(\'' + field + '\',' + i + ')"><i class="fa-solid fa-trash"></i></button>';
        html += '</div></div>';
        html += '<textarea rows="2" placeholder="' + escapeHtml(placeholder) + '" oninput="skState[\'' + field + '\'][' + i + ']=this.value; updatePreview()">' + escapeHtml(arr[i]) + '</textarea>';
        html += '</div>';
    }
    el.innerHTML = html;
}

function addSKListItem(field) {
    var defVal = '';
    if (field === 'menimbang') defVal = 'bahwa ...;';
    skState[field].push(defVal);
    renderSKAllLists();
    updatePreview();
}

function removeSKListItem(field, idx) {
    skState[field].splice(idx, 1);
    renderSKAllLists();
    updatePreview();
}

function moveSKListItem(field, idx, delta) {
    var target = idx + delta;
    var arr = skState[field];
    if (target < 0 || target >= arr.length) return;
    var tmp = arr[idx];
    arr[idx] = arr[target];
    arr[target] = tmp;
    renderSKAllLists();
    updatePreview();
}

function toggleSKLampiran(isYes) {
    skState.showLampiran = !!isYes;
    document.getElementById('skLampiranWrapper').style.display = skState.showLampiran ? 'block' : 'none';
    updatePreview();
}

function updateSKLampiranCols(rawVal) {
    var cols = rawVal.split(',').map(function (c) { return c.trim(); }).filter(function (c) { return c !== ''; });
    skState.lampiran.cols = cols;
    for (var r = 0; r < skState.lampiran.rows.length; r++) {
        while (skState.lampiran.rows[r].length < cols.length) skState.lampiran.rows[r].push('');
    }
    renderSKLampiranRows();
    updatePreview();
}

function addSKLampiranRow() {
    var colCount = Math.max(1, skState.lampiran.cols.length);
    var newRow = [];
    for (var c = 0; c < colCount; c++) {
        newRow.push(c === 0 ? String(skState.lampiran.rows.length + 1) : '');
    }
    skState.lampiran.rows.push(newRow);
    renderSKLampiranRows();
    updatePreview();
}

function removeSKLampiranRow(idx) {
    skState.lampiran.rows.splice(idx, 1);
    renderSKLampiranRows();
    updatePreview();
}

function renderSKLampiranRows() {
    var el = document.getElementById('skLampiranRowsContainer');
    if (!el) return;
    var cols = skState.lampiran.cols || [];
    if (cols.length === 0) {
        el.innerHTML = '<div class="help-text" style="font-style:italic;">Kolom tabel kosong — tabel lampiran tidak ditampilkan.</div>';
        return;
    }
    var html = '';
    for (var r = 0; r < skState.lampiran.rows.length; r++) {
        var row = skState.lampiran.rows[r];
        html += '<div class="builder-item">';
        html += '<div class="builder-item-header"><span>Baris Tabel #' + (r + 1) + '</span>' +
            '<button type="button" class="btn btn-sm btn-danger" onclick="removeSKLampiranRow(' + r + ')"><i class="fa-solid fa-trash"></i></button></div>';
        for (var c = 0; c < cols.length; c++) {
            var val = row[c] !== undefined ? row[c] : '';
            html += '<div class="form-group" style="margin-bottom:5px;"><label>' + escapeHtml(cols[c]) + '</label>' +
                '<input type="text" value="' + escapeHtml(val) + '" oninput="skState.lampiran.rows[' + r + '][' + c + ']=this.value; updatePreview()"></div>';
        }
        html += '</div>';
    }
    el.innerHTML = html;
}

// ==========================================================================
// BUILDER DINAMIS BAB & SUB-BAB (PEDOMAN & PANDUAN)
// ==========================================================================

function getRoman(idx) {
    return ROMAN_NUMERALS[idx] || String(idx + 1);
}

function renderBookChaptersBuilder() {
    var el = document.getElementById('bookChaptersContainer');
    if (!el) return;
    var chapters = getActiveBook().chapters || [];
    var html = '';

    for (var i = 0; i < chapters.length; i++) {
        var ch = chapters[i];
        html += '<div class="builder-item">';
        html += '<div class="builder-item-header">';
        html += '<span>BAB ' + getRoman(i) + '</span>';
        html += '<div class="builder-actions">';
        if (i > 0) html += '<button type="button" class="btn btn-sm btn-ghost" onclick="moveBookChapter(' + i + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>';
        if (i < chapters.length - 1) html += '<button type="button" class="btn btn-sm btn-ghost" onclick="moveBookChapter(' + i + ',1)"><i class="fa-solid fa-arrow-down"></i></button>';
        html += '<button type="button" class="btn btn-sm btn-danger" onclick="removeBookChapter(' + i + ')"><i class="fa-solid fa-trash"></i></button>';
        html += '</div></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Judul BAB</label>' +
            '<input type="text" value="' + escapeHtml(ch.judul || '') + '" oninput="getActiveBook().chapters[' + i + '].judul=this.value; updatePreview()"></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Isi / Narasi BAB (Langsung di bawah judul BAB)</label>' +
            '<textarea rows="3" placeholder="Tulis paragraf, daftar (1. / - ), atau tabel (| col1 | col2 |)..." oninput="getActiveBook().chapters[' + i + '].intro=this.value; updatePreview()">' + escapeHtml(ch.intro || '') + '</textarea></div>';

        var subs = ch.subs || [];
        for (var s = 0; s < subs.length; s++) {
            var sub = subs[s];
            var subLetter = String.fromCharCode(65 + (s % 26));
            html += '<div class="subchapter-box">';
            html += '<div class="builder-item-header" style="margin-bottom:5px;">' +
                '<span style="color:#1d4ed8;">Sub-BAB ' + subLetter + '.</span>' +
                '<button type="button" class="btn btn-sm btn-danger" onclick="removeBookSub(' + i + ',' + s + ')"><i class="fa-solid fa-xmark"></i></button></div>';
            html += '<div class="form-group" style="margin-bottom:5px;"><label>Judul Sub-BAB</label>' +
                '<input type="text" value="' + escapeHtml(sub.judul || '') + '" oninput="getActiveBook().chapters[' + i + '].subs[' + s + '].judul=this.value; updatePreview()"></div>';
            html += '<div class="form-group" style="margin-bottom:0;"><label>Isi Sub-BAB</label>' +
                '<textarea rows="3" oninput="getActiveBook().chapters[' + i + '].subs[' + s + '].isi=this.value; updatePreview()">' + escapeHtml(sub.isi || '') + '</textarea></div>';
            html += '</div>';
        }

        html += '<button type="button" class="btn btn-sm btn-ghost" style="width:100%; margin-top:7px;" onclick="addBookSub(' + i + ')">' +
            '<i class="fa-solid fa-plus"></i> Tambah Sub-BAB pada BAB ' + getRoman(i) + '</button>';
        html += '</div>';
    }

    el.innerHTML = html;
}

function addBookChapter() {
    getActiveBook().chapters.push({ judul: 'BAB BARU', intro: '', subs: [] });
    renderBookChaptersBuilder();
    updatePreview();
}

function removeBookChapter(idx) {
    if (!confirm('Hapus BAB ' + getRoman(idx) + ' beserta seluruh sub-babnya?')) return;
    getActiveBook().chapters.splice(idx, 1);
    renderBookChaptersBuilder();
    updatePreview();
}

function moveBookChapter(idx, delta) {
    var arr = getActiveBook().chapters;
    var target = idx + delta;
    if (target < 0 || target >= arr.length) return;
    var tmp = arr[idx];
    arr[idx] = arr[target];
    arr[target] = tmp;
    renderBookChaptersBuilder();
    updatePreview();
}

function addBookSub(chIdx) {
    var ch = getActiveBook().chapters[chIdx];
    if (!ch.subs) ch.subs = [];
    ch.subs.push({ judul: 'Sub-BAB Baru', isi: '' });
    renderBookChaptersBuilder();
    updatePreview();
}

function removeBookSub(chIdx, subIdx) {
    getActiveBook().chapters[chIdx].subs.splice(subIdx, 1);
    renderBookChaptersBuilder();
    updatePreview();
}

// ==========================================================================
// UTILITAS UMUM, TEKS TERFORMAT, & IDENTITAS
// ==========================================================================

function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatTanggalIndo(dateStr) {
    if (!dateStr) return '-';
    var parts = dateStr.split('-');
    if (parts.length !== 3) return escapeHtml(dateStr);
    var bulan = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    var mIdx = parseInt(parts[1], 10) - 1;
    var dNum = parseInt(parts[2], 10);
    if (isNaN(mIdx) || mIdx < 0 || mIdx > 11 || isNaN(dNum)) return escapeHtml(dateStr);
    return dNum + ' ' + bulan[mIdx] + ' ' + parts[0];
}

function getIdentityData() {
    var logoSrc = customLogoDataUrl || 'Lambang_Bondowoso.jpg';
    return {
        logoSrc: logoSrc,
        pemda: (document.getElementById('cfgPemda').value || '').trim(),
        dinas: (document.getElementById('cfgDinas').value || '').trim(),
        puskesmas: (document.getElementById('cfgPuskesmas').value || '').trim(),
        alamat1: (document.getElementById('cfgAlamat1').value || '').trim(),
        alamat2: (document.getElementById('cfgAlamat2').value || '').trim(),
        kota: (document.getElementById('cfgKota').value || '').trim() || 'Bondowoso',
        namaSK: (document.getElementById('cfgNamaSK').value || '').trim().toUpperCase(),
        kaPuskesmas: (document.getElementById('cfgKaPuskesmas').value || '').trim(),
        nipKa: (document.getElementById('cfgNipKa').value || '').trim()
    };
}

function logoImgHtml(cssClass, logoSrc) {
    return '<img src="' + logoSrc + '" alt="Logo Daerah" class="' + cssClass + '" onerror="if(!this.dataset.tried){this.dataset.tried=1;this.src=\'Lambang_Bondowoso (1).jpg\';}else{this.style.visibility=\'hidden\';}" />';
}

// Mengubah teks bebas menjadi array blok HTML (mendukung paragraf, list 1./a./-, dan tabel pipa |...|)
function parseRichTextToBlocks(rawText, useIndent) {
    if (!rawText || !rawText.trim()) return [];
    var lines = rawText.replace(/\r\n/g, '\n').split('\n');
    var blocks = [];
    var i = 0;

    while (i < lines.length) {
        var line = lines[i].trim();
        if (!line) {
            i++;
            continue;
        }

        // Deteksi tabel pipa: | Col 1 | Col 2 |
        if (line.charAt(0) === '|' && line.charAt(line.length - 1) === '|') {
            var tableLines = [];
            while (i < lines.length) {
                var tl = lines[i].trim();
                if (tl.charAt(0) === '|' && tl.charAt(tl.length - 1) === '|') {
                    tableLines.push(tl);
                    i++;
                } else {
                    break;
                }
            }
            var parsedRows = [];
            for (var t = 0; t < tableLines.length; t++) {
                var inner = tableLines[t].slice(1, -1);
                var cells = inner.split('|').map(function (c) { return c.trim(); });
                // Lewati baris pemisah markdown |---|---|
                var isSep = cells.every(function (c) { return /^[-:\s]+$/.test(c); });
                if (!isSep) parsedRows.push(cells);
            }
            if (parsedRows.length > 0) {
                var thtml = '<table class="doc-content-table"><thead><tr>';
                for (var h = 0; h < parsedRows[0].length; h++) {
                    thtml += '<th>' + escapeHtml(parsedRows[0][h]) + '</th>';
                }
                thtml += '</tr></thead><tbody>';
                for (var r = 1; r < parsedRows.length; r++) {
                    thtml += '<tr>';
                    for (var c = 0; c < parsedRows[0].length; c++) {
                        thtml += '<td>' + escapeHtml(parsedRows[r][c] || '') + '</td>';
                    }
                    thtml += '</tr>';
                }
                thtml += '</tbody></table>';
                blocks.push({ html: thtml, keepWithNext: false });
            }
            continue;
        }

        // Deteksi daftar bernomor / huruf / bullet
        var listMatch = line.match(/^(\d+\.|[a-zA-Z]\.|-|•)\s+(.*)$/);
        if (listMatch) {
            var marker = listMatch[1] === '-' ? '•' : listMatch[1];
            blocks.push({
                html: '<div class="doc-list-item"><span class="doc-list-num">' + escapeHtml(marker) + '</span><div class="doc-list-text">' + escapeHtml(listMatch[2]) + '</div></div>',
                keepWithNext: false
            });
            i++;
            continue;
        }

        // Paragraf standar
        blocks.push({
            html: '<p class="doc-para' + (useIndent ? ' doc-para-indent' : '') + '">' + escapeHtml(line) + '</p>',
            keepWithNext: false
        });
        i++;
    }
    return blocks;
}

// ==========================================================================
// MESIN PAGINASI OTOMATIS MULTI-HALAMAN (ANTI-TERPOTONG & ANTI-ORPHAN)
// ==========================================================================

function createDocPageShell(options) {
    options = options || {};
    var page = document.createElement('div');
    page.className = 'doc-page' + (options.isCover ? ' cover-page' : '');

    var innerHtml = '';
    if (options.runningHeaderHtml) {
        innerHtml += '<div class="page-running-header">' + options.runningHeaderHtml + '</div>';
    }
    innerHtml += '<div class="page-body"></div>';
    if (options.footerText) {
        innerHtml += '<div class="page-running-footer">' + escapeHtml(options.footerText) + '</div>';
    }
    page.innerHTML = innerHtml;
    return page;
}

function getAvailableBodyHeight(pageEl) {
    var comp = window.getComputedStyle(pageEl);
    var padT = parseFloat(comp.paddingTop) || 0;
    var padB = parseFloat(comp.paddingBottom) || 0;
    var hdr = pageEl.querySelector('.page-running-header');
    var ftr = pageEl.querySelector('.page-running-footer');
    var hdrH = hdr ? (hdr.offsetHeight + (parseFloat(window.getComputedStyle(hdr).marginBottom) || 0)) : 0;
    var ftrH = ftr ? (ftr.offsetHeight + 4) : 0;
    return Math.floor(pageEl.clientHeight - padT - padB - hdrH - ftrH) - 4;
}

function paginateFlowBlocks(container, blocks, pageFactory) {
    var pages = [];
    var currentPage = null;
    var currentBody = null;
    var maxH = 0;
    var anchorPageMap = {};

    function openNewPage() {
        currentPage = pageFactory(pages.length);
        container.appendChild(currentPage);
        currentBody = currentPage.querySelector('.page-body');
        maxH = getAvailableBodyHeight(currentPage);
        pages.push(currentPage);
    }

    openNewPage();

    for (var i = 0; i < blocks.length; i++) {
        var blk = blocks[i];

        if (blk.pageBreakBefore && currentBody.children.length > 0) {
            openNewPage();
        }

        // Kumpulkan grup keepWithNext (misal Judul BAB + Sub-BAB + Paragraf pertama agar tidak yatim di bawah halaman)
        var groupEnd = i;
        while (blocks[groupEnd].keepWithNext && groupEnd + 1 < blocks.length && !blocks[groupEnd + 1].pageBreakBefore) {
            groupEnd++;
        }

        var insertedNodes = [];
        for (var g = i; g <= groupEnd; g++) {
            var wrap = document.createElement('div');
            wrap.innerHTML = blocks[g].html;
            var node = wrap.firstElementChild || wrap;
            if (currentBody.children.length === 0 && node.classList && node.classList.contains('book-bab-header')) {
                node.classList.add('is-first-on-page');
            }
            currentBody.appendChild(node);
            insertedNodes.push({ node: node, blk: blocks[g] });
        }

        if (currentBody.scrollHeight > maxH && currentBody.children.length > insertedNodes.length) {
            for (var r = 0; r < insertedNodes.length; r++) {
                currentBody.removeChild(insertedNodes[r].node);
            }
            openNewPage();
            for (var a = 0; a < insertedNodes.length; a++) {
                var n2 = insertedNodes[a].node;
                if (a === 0 && n2.classList && n2.classList.contains('book-bab-header')) {
                    n2.classList.add('is-first-on-page');
                }
                currentBody.appendChild(n2);
            }
        }

        for (var k = 0; k < insertedNodes.length; k++) {
            if (insertedNodes[k].blk.anchorId) {
                anchorPageMap[insertedNodes[k].blk.anchorId] = pages.length;
            }
        }

        i = groupEnd;
    }

    return { pages: pages, anchorPageMap: anchorPageMap };
}

// ==========================================================================
// RENDER 1: SK KEPALA PUSKESMAS (LEX SPECIALIS)
// ==========================================================================

function buildSKBlocks(idData) {
    var blocks = [];
    var nomor = (skState.nomorLengkap || '').trim() || assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
    var judulUpper = (skState.judul || '').trim().toUpperCase();
    var puskUpper = idData.puskesmas.toUpperCase();

    // 1. Kop Surat Resmi (Halaman 1)
    if (skState.showKop) {
        var addrHtml = '';
        if (idData.alamat1) addrHtml += '<div class="sk-kop-addr">' + escapeHtml(idData.alamat1) + '</div>';
        if (idData.alamat2) addrHtml += '<div class="sk-kop-addr">' + escapeHtml(idData.alamat2) + '</div>';

        blocks.push({
            html: '<div>' +
                '<div class="sk-kop-wrap">' +
                    logoImgHtml('sk-kop-logo', idData.logoSrc) +
                    '<div class="sk-kop-text">' +
                        '<div class="sk-kop-pemda">' + escapeHtml(idData.pemda) + '</div>' +
                        '<div class="sk-kop-dinas">' + escapeHtml(idData.dinas) + '</div>' +
                        '<div class="sk-kop-pusk">' + escapeHtml(idData.puskesmas) + '</div>' +
                        addrHtml +
                    '</div>' +
                '</div>' +
                '<div class="sk-kop-double-line"></div>' +
            '</div>',
            keepWithNext: true
        });
    }

    // 2. Judul SK
    var nomorPrefix = skState.nomorColon ? 'NOMOR : ' : 'NOMOR ';
    var rahmatHtml = skState.showRahmat
        ? '<div class="sk-title-gap"></div><div class="sk-title-line">DENGAN RAHMAT TUHAN YANG MAHA ESA</div>'
        : '';

    blocks.push({
        html: '<div class="sk-title-block">' +
            '<div class="sk-title-line">KEPUTUSAN KEPALA ' + escapeHtml(puskUpper) + '</div>' +
            '<div class="sk-title-line">' + nomorPrefix + escapeHtml(nomor) + '</div>' +
            '<div class="sk-title-gap"></div>' +
            '<div class="sk-title-line">TENTANG</div>' +
            '<div class="sk-title-line">' + escapeHtml(judulUpper) + '</div>' +
            rahmatHtml +
            '<div class="sk-title-gap"></div>' +
            '<div class="sk-title-line">KEPALA ' + escapeHtml(puskUpper) + ',</div>' +
        '</div>',
        keepWithNext: true
    });

    // 3. Menimbang
    for (var m = 0; m < skState.menimbang.length; m++) {
        var mText = (skState.menimbang[m] || '').trim();
        if (!mText) continue;
        blocks.push({
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + (m === 0 ? 'Menimbang' : '') + '</td>' +
                '<td class="sk-col-colon">' + (m === 0 ? ':' : '') + '</td>' +
                '<td class="sk-col-num">' + getAlphaLabel(m) + '.</td>' +
                '<td class="sk-col-val">' + escapeHtml(mText) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
    }

    // 4. Mengingat
    for (var g = 0; g < skState.mengingat.length; g++) {
        var gText = (skState.mengingat[g] || '').trim();
        if (!gText) continue;
        blocks.push({
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + (g === 0 ? 'Mengingat' : '') + '</td>' +
                '<td class="sk-col-colon">' + (g === 0 ? ':' : '') + '</td>' +
                '<td class="sk-col-num">' + (g + 1) + '.</td>' +
                '<td class="sk-col-val">' + escapeHtml(gText) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
    }

    // 5. Memperhatikan (Opsional)
    var validMemp = skState.memperhatikan.filter(function (x) { return (x || '').trim() !== ''; });
    for (var mp = 0; mp < validMemp.length; mp++) {
        blocks.push({
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + (mp === 0 ? 'Memperhatikan' : '') + '</td>' +
                '<td class="sk-col-colon">' + (mp === 0 ? ':' : '') + '</td>' +
                '<td class="sk-col-num">' + (mp + 1) + '.</td>' +
                '<td class="sk-col-val">' + escapeHtml(validMemp[mp].trim()) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
    }

    // 6. MEMUTUSKAN + Menetapkan
    blocks.push({
        html: '<div class="sk-memutuskan">MEMUTUSKAN:</div>',
        keepWithNext: true
    });

    blocks.push({
        html: '<table class="sk-row-table"><tr>' +
            '<td class="sk-col-lbl">Menetapkan</td>' +
            '<td class="sk-col-colon">:</td>' +
            '<td class="sk-col-val" style="font-weight:bold;">KEPUTUSAN KEPALA ' + escapeHtml(puskUpper) + ' TENTANG ' + escapeHtml(judulUpper) + '.</td>' +
        '</tr></table>',
        keepWithNext: true
    });

    // 7. Diktum KESATU, KEDUA, dst.
    for (var d = 0; d < skState.diktum.length; d++) {
        var dText = (skState.diktum[d] || '').trim();
        if (!dText) continue;
        blocks.push({
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + getDiktumLabel(d) + '</td>' +
                '<td class="sk-col-colon">:</td>' +
                '<td class="sk-col-val">' + escapeHtml(dText) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
    }

    // 8. Kaki SK & Tanda Tangan (LEX SPECIALIS: NAMA KAPITAL TANPA GELAR & NIP)
    blocks.push({
        html: '<div class="sk-sig-wrap">' +
            '<div class="sk-sig-box">' +
                '<table class="sk-sig-meta-table">' +
                    '<tr><td style="width:30mm;">Ditetapkan di</td><td>' + escapeHtml(idData.kota) + '</td></tr>' +
                    '<tr><td>pada tanggal</td><td>' + escapeHtml(formatTanggalIndo(skState.tanggal)) + '</td></tr>' +
                '</table>' +
                '<div class="sk-sig-jabatan">KEPALA ' + escapeHtml(puskUpper) + ',</div>' +
                '<div class="sk-sig-space"></div>' +
                '<div class="sk-sig-nama-lex">' + escapeHtml(idData.namaSK || 'NAMA PEJABAT') + '</div>' +
            '</div>' +
        '</div>',
        keepWithNext: false
    });

    // 9. Tembusan (Opsional)
    var validTemb = skState.tembusan.filter(function (x) { return (x || '').trim() !== ''; });
    if (validTemb.length > 0) {
        var tItems = validTemb.map(function (t) { return '<li>' + escapeHtml(t.trim()) + '</li>'; }).join('');
        blocks.push({
            html: '<div class="sk-tembusan-wrap">' +
                '<div class="sk-tembusan-title">Tembusan disampaikan kepada Yth.:</div>' +
                '<ol class="sk-tembusan-list">' + tItems + '</ol>' +
            '</div>',
            keepWithNext: false
        });
    }

    // 10. Lampiran SK (Opsional — Halaman Baru)
    if (skState.showLampiran) {
        blocks.push({
            pageBreakBefore: true,
            keepWithNext: true,
            html: '<div class="sk-lamp-header-wrap">' +
                '<div class="sk-lamp-header-box">' +
                    '<table class="sk-lamp-header-table">' +
                        '<tr><td colspan="3" style="font-weight:bold;">LAMPIRAN</td></tr>' +
                        '<tr><td colspan="3">KEPUTUSAN KEPALA ' + escapeHtml(puskUpper) + '</td></tr>' +
                        '<tr><td style="width:22mm;">NOMOR</td><td style="width:4mm;">:</td><td>' + escapeHtml(nomor) + '</td></tr>' +
                        '<tr><td>TENTANG</td><td>:</td><td>' + escapeHtml(judulUpper) + '</td></tr>' +
                    '</table>' +
                '</div>' +
            '</div>'
        });

        if ((skState.lampiran.judul || '').trim()) {
            blocks.push({
                html: '<div class="sk-lamp-title">' + escapeHtml(skState.lampiran.judul.trim().toUpperCase()) + '</div>',
                keepWithNext: true
            });
        }

        var introBlocks = parseRichTextToBlocks(skState.lampiran.intro, false);
        for (var ib = 0; ib < introBlocks.length; ib++) blocks.push(introBlocks[ib]);

        // Tabel Lampiran (dipecah per baris secara cerdas atau dirender utuh jika ringkas)
        var cols = skState.lampiran.cols || [];
        var rows = skState.lampiran.rows || [];
        if (cols.length > 0) {
            var thHtml = '<tr>' + cols.map(function (c) { return '<th>' + escapeHtml(c) + '</th>'; }).join('') + '</tr>';
            var trsHtml = '';
            for (var r = 0; r < rows.length; r++) {
                trsHtml += '<tr>';
                for (var c = 0; c < cols.length; c++) {
                    var align = c === 0 ? ' style="text-align:center;"' : '';
                    trsHtml += '<td' + align + '>' + escapeHtml(rows[r][c] || '') + '</td>';
                }
                trsHtml += '</tr>';
            }
            blocks.push({
                html: '<table class="doc-content-table"><thead>' + thHtml + '</thead><tbody>' + trsHtml + '</tbody></table>',
                keepWithNext: false
            });
        }

        var outroBlocks = parseRichTextToBlocks(skState.lampiran.outro, false);
        for (var ob = 0; ob < outroBlocks.length; ob++) blocks.push(outroBlocks[ob]);

        // Tanda Tangan Pengesahan Lampiran (Lex Specialis — Tanpa Gelar & NIP)
        blocks.push({
            html: '<div class="sk-sig-wrap" style="margin-top:16px;">' +
                '<div class="sk-sig-box">' +
                    '<div class="sk-sig-jabatan">KEPALA ' + escapeHtml(puskUpper) + ',</div>' +
                    '<div class="sk-sig-space"></div>' +
                    '<div class="sk-sig-nama-lex">' + escapeHtml(idData.namaSK || 'NAMA PEJABAT') + '</div>' +
                '</div>' +
            '</div>',
            keepWithNext: false
        });
    }

    return blocks;
}

function renderSKPreview(container, idData) {
    var blocks = buildSKBlocks(idData);
    var result = paginateFlowBlocks(container, blocks, function (pageIdx) {
        return createDocPageShell({
            footerText: pageIdx > 0 ? ('- ' + (pageIdx + 1) + ' -') : ''
        });
    });
    return result.pages.length;
}

// ==========================================================================
// RENDER 2 & 3: PEDOMAN & PANDUAN AKREDITASI (COVER + FRONT + BAB + DAFTAR ISI)
// ==========================================================================

function buildCoverPage(book, idData) {
    var nomor = (book.nomorLengkap || '').trim() || assembleNomor(book.kodeDepan, book.noUrut, book.kodeUnit, book.tahun);
    var page = createDocPageShell({ isCover: true });
    var body = page.querySelector('.page-body');

    var subtitleHtml = (book.subjudul || '').trim()
        ? '<div class="cover-doc-subtitle">' + escapeHtml(book.subjudul.trim()) + '</div>'
        : '';

    var penyusunHtml = (book.penyusun || '').trim()
        ? '<div class="cover-penyusun-lbl">Disusun Oleh :</div><div class="cover-penyusun-val">' + escapeHtml(book.penyusun.trim()) + '</div>'
        : '';

    body.innerHTML =
        '<div class="book-cover-frame">' +
            '<div class="book-cover-inner">' +
                '<div class="cover-top">' +
                    '<div class="cover-doc-type">' + escapeHtml(book.docKind) + '</div>' +
                    '<div class="cover-doc-title">' + escapeHtml((book.judul || '').trim().toUpperCase()) + '</div>' +
                    subtitleHtml +
                    '<div class="cover-doc-nomor">Nomor : ' + escapeHtml(nomor) + '</div>' +
                '</div>' +
                '<div class="cover-middle">' +
                    logoImgHtml('cover-logo', idData.logoSrc) +
                    penyusunHtml +
                '</div>' +
                '<div class="cover-bottom">' +
                    '<div>' + escapeHtml(idData.pemda) + '</div>' +
                    '<div>' + escapeHtml(idData.dinas) + '</div>' +
                    '<div>' + escapeHtml(idData.puskesmas) + '</div>' +
                    '<div class="cover-tahun">TAHUN ' + escapeHtml((book.tahunCover || getDefaultYear()).trim()) + '</div>' +
                '</div>' +
            '</div>' +
        '</div>';

    return page;
}

function buildPengesahanPage(book, idData, romanPageLabel) {
    var nomor = (book.nomorLengkap || '').trim() || assembleNomor(book.kodeDepan, book.noUrut, book.kodeUnit, book.tahun);
    var page = createDocPageShell({ footerText: romanPageLabel });
    var body = page.querySelector('.page-body');

    body.innerHTML =
        '<div class="front-section-title">LEMBAR PENGESAHAN</div>' +
        '<table class="pengesahan-meta-table">' +
            '<tr><td style="width:45mm; font-weight:bold;">Jenis Dokumen</td><td style="width:5mm;">:</td><td>' + escapeHtml(book.docKind) + '</td></tr>' +
            '<tr><td style="font-weight:bold;">Judul Dokumen</td><td>:</td><td style="font-weight:bold;">' + escapeHtml((book.judul || '').trim().toUpperCase()) + '</td></tr>' +
            '<tr><td style="font-weight:bold;">Nomor Dokumen</td><td>:</td><td>' + escapeHtml(nomor) + '</td></tr>' +
            '<tr><td style="font-weight:bold;">Unit / Instansi</td><td>:</td><td>' + escapeHtml(idData.puskesmas) + '</td></tr>' +
            '<tr><td style="font-weight:bold;">Penyusun</td><td>:</td><td>' + escapeHtml(book.penyusun || '-') + '</td></tr>' +
            '<tr><td style="font-weight:bold;">Tanggal Berlaku</td><td>:</td><td>' + escapeHtml(formatTanggalIndo(book.tanggal)) + '</td></tr>' +
        '</table>' +
        '<p class="doc-para">Dokumen ' + escapeHtml(book.docKind.toLowerCase()) + ' ini telah diperiksa dan disahkan untuk digunakan sebagai acuan resmi dalam penyelenggaraan pelayanan dan kegiatan di lingkungan ' + escapeHtml(idData.puskesmas) + '.</p>' +
        '<table class="pengesahan-sig-grid">' +
            '<tr>' +
                '<td>' +
                    '<div>Disiapkan Oleh,</div>' +
                    '<div style="font-weight:bold;">' + escapeHtml(book.jabatanPenyusun || 'Ketua Tim Penyusun') + '</div>' +
                    '<div class="pengesahan-sig-space"></div>' +
                    '<div class="pengesahan-sig-nama">' + escapeHtml(book.namaPenyusun || '-') + '</div>' +
                    '<div>' + (book.nipPenyusun ? 'NIP. ' + escapeHtml(book.nipPenyusun) : '') + '</div>' +
                '</td>' +
                '<td>' +
                    '<div>' + escapeHtml(idData.kota) + ', ' + escapeHtml(formatTanggalIndo(book.tanggal)) + '</div>' +
                    '<div style="font-weight:bold;">Kepala ' + escapeHtml(idData.puskesmas) + '</div>' +
                    '<div class="pengesahan-sig-space"></div>' +
                    '<div class="pengesahan-sig-nama">' + escapeHtml(idData.kaPuskesmas) + '</div>' +
                    '<div>NIP. ' + escapeHtml(idData.nipKa) + '</div>' +
                '</td>' +
            '</tr>' +
        '</table>';

    return page;
}

function buildKataPengantarPage(book, idData, romanPageLabel) {
    var page = createDocPageShell({ footerText: romanPageLabel });
    var body = page.querySelector('.page-body');
    var paraBlocks = parseRichTextToBlocks(book.kataPengantar, true);
    var parasHtml = paraBlocks.map(function (b) { return b.html; }).join('');

    body.innerHTML =
        '<div class="front-section-title">KATA PENGANTAR</div>' +
        parasHtml +
        '<div style="margin-top:12mm; display:flex; justify-content:flex-end;">' +
            '<div style="width:74mm; text-align:center; line-height:1.38;">' +
                '<div>' + escapeHtml(idData.kota) + ', ' + escapeHtml(formatTanggalIndo(book.tanggal)) + '</div>' +
                '<div style="font-weight:bold;">Kepala ' + escapeHtml(idData.puskesmas) + '</div>' +
                '<div style="height:18mm;"></div>' +
                '<div class="pengesahan-sig-nama">' + escapeHtml(idData.kaPuskesmas) + '</div>' +
                '<div>NIP. ' + escapeHtml(idData.nipKa) + '</div>' +
            '</div>' +
        '</div>';

    return page;
}

function buildBookBodyBlocks(book) {
    var blocks = [];
    var chapters = book.chapters || [];

    for (var i = 0; i < chapters.length; i++) {
        var ch = chapters[i];
        var rom = getRoman(i);

        blocks.push({
            anchorId: 'bab-' + i,
            pageBreakBefore: (i > 0 && !!book.babNewPage),
            keepWithNext: true,
            html: '<div class="book-bab-header">BAB ' + rom + '<br>' + escapeHtml((ch.judul || '').trim().toUpperCase()) + '</div>'
        });

        var introBlocks = parseRichTextToBlocks(ch.intro, true);
        for (var ib = 0; ib < introBlocks.length; ib++) {
            blocks.push(introBlocks[ib]);
        }

        var subs = ch.subs || [];
        for (var s = 0; s < subs.length; s++) {
            var sub = subs[s];
            var letter = String.fromCharCode(65 + (s % 26));
            blocks.push({
                anchorId: 'sub-' + i + '-' + s,
                keepWithNext: true,
                html: '<div class="book-sub-header">' + letter + '. ' + escapeHtml((sub.judul || '').trim()) + '</div>'
            });

            var subBlocks = parseRichTextToBlocks(sub.isi, true);
            for (var sb = 0; sb < subBlocks.length; sb++) {
                blocks.push(subBlocks[sb]);
            }
        }
    }
    return blocks;
}

function renderBookPreview(container, book, idData) {
    var nomor = (book.nomorLengkap || '').trim() || assembleNomor(book.kodeDepan, book.noUrut, book.kodeUnit, book.tahun);
    var pageCount = 0;

    // 1. Cover (Halaman 1)
    container.appendChild(buildCoverPage(book, idData));
    pageCount++;

    // 2. Halaman Depan (Romawi Kecil: i, ii, iii)
    var frontEntries = [];
    var romIdx = 0;
    var smallRomans = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];

    if (book.showPengesahan) {
        var pLabel = smallRomans[romIdx++];
        container.appendChild(buildPengesahanPage(book, idData, pLabel));
        frontEntries.push({ title: 'LEMBAR PENGESAHAN', page: pLabel });
        pageCount++;
    }

    if (book.showKataPengantar) {
        var kpLabel = smallRomans[romIdx++];
        container.appendChild(buildKataPengantarPage(book, idData, kpLabel));
        frontEntries.push({ title: 'KATA PENGANTAR', page: kpLabel });
        pageCount++;
    }

    var tocPlaceholder = null;
    var tocRomanLabel = '';
    if (book.showDaftarIsi) {
        tocRomanLabel = smallRomans[romIdx++];
        tocPlaceholder = createDocPageShell({ footerText: tocRomanLabel });
        container.appendChild(tocPlaceholder);
        frontEntries.push({ title: 'DAFTAR ISI', page: tocRomanLabel });
        pageCount++;
    }

    // 3. Isi BAB & Sub-BAB (Penomoran Halaman Angka 1, 2, 3...)
    var runningHeaderHtml = book.showRunningHeader
        ? '<span>' + escapeHtml((book.judul || '').trim().toUpperCase()) + '</span><span>No. ' + escapeHtml(nomor) + '</span>'
        : '';

    var bodyBlocks = buildBookBodyBlocks(book);
    var bodyResult = paginateFlowBlocks(container, bodyBlocks, function (idx) {
        return createDocPageShell({
            runningHeaderHtml: runningHeaderHtml,
            footerText: book.showRunningHeader ? String(idx + 1) : ''
        });
    });

    pageCount += bodyResult.pages.length;

    // 4. Isi Daftar Isi dengan Nomor Halaman Aktual hasil Paginasi
    if (tocPlaceholder) {
        var tocBody = tocPlaceholder.querySelector('.page-body');
        var tocRows = '';
        for (var f = 0; f < frontEntries.length; f++) {
            tocRows += '<tr class="toc-row-bab"><td class="toc-title-cell">' + escapeHtml(frontEntries[f].title) + '</td><td class="toc-page-cell">' + escapeHtml(frontEntries[f].page) + '</td></tr>';
        }
        var chapters = book.chapters || [];
        for (var i = 0; i < chapters.length; i++) {
            var ch = chapters[i];
            var babPage = bodyResult.anchorPageMap['bab-' + i] || 1;
            tocRows += '<tr class="toc-row-bab"><td class="toc-title-cell">BAB ' + getRoman(i) + ' &nbsp; ' + escapeHtml((ch.judul || '').trim().toUpperCase()) + '</td><td class="toc-page-cell">' + babPage + '</td></tr>';

            var subs = ch.subs || [];
            for (var s = 0; s < subs.length; s++) {
                var letter = String.fromCharCode(65 + (s % 26));
                var subPage = bodyResult.anchorPageMap['sub-' + i + '-' + s] || babPage;
                tocRows += '<tr class="toc-row-sub"><td class="toc-title-cell">' + letter + '. ' + escapeHtml((subs[s].judul || '').trim()) + '</td><td class="toc-page-cell">' + subPage + '</td></tr>';
            }
        }
        tocBody.innerHTML =
            '<div class="front-section-title">DAFTAR ISI</div>' +
            '<table class="toc-table"><tbody>' + tocRows + '</tbody></table>';
    }

    return pageCount;
}

// ==========================================================================
// RENDER UTAMA PREVIEW
// ==========================================================================

function updatePreview() {
    var container = document.getElementById('previewAreaContainer');
    container.innerHTML = '';
    var idData = getIdentityData();

    if (currentDocMode === 'sk') {
        totalRenderedPages = renderSKPreview(container, idData);
    } else {
        totalRenderedPages = renderBookPreview(container, getActiveBook(), idData);
    }

    var badgeEl = document.getElementById('pageSummaryBadge');
    if (badgeEl) {
        var modeTitle = currentDocMode === 'sk' ? 'SK' : (currentDocMode === 'pedoman' ? 'Pedoman' : 'Panduan');
        var fontInfo = FONT_FAMILIES[currentFontFamily].label + ' ' + currentFontSize + 'pt';
        badgeEl.innerHTML = '<i class="fa-solid fa-layer-group"></i> ' + totalRenderedPages +
            ' Hal. (' + modeTitle + ' • ' + PAPER_MODES[currentPaperMode].label + ' • ' + fontInfo + ')';
    }
}

// ==========================================================================
// SIMPAN & UPLOAD CSV (SELURUH MODE SK / PEDOMAN / PANDUAN)
// ==========================================================================

function csvEscape(val) {
    var s = String(val === undefined || val === null ? '' : val);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
}

function csvRow(cols) {
    return cols.map(csvEscape).join(',');
}

function parseCSV(text) {
    if (!text) return [];
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    var rows = [], row = [], cur = '', inQuotes = false;

    for (var i = 0; i < text.length; i++) {
        var ch = text[i], next = text[i + 1];
        if (inQuotes) {
            if (ch === '"' && next === '"') { cur += '"'; i++; }
            else if (ch === '"') { inQuotes = false; }
            else { cur += ch; }
        } else {
            if (ch === '"') { inQuotes = true; }
            else if (ch === ',') { row.push(cur); cur = ''; }
            else if (ch === '\r' && next === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; i++; }
            else if (ch === '\n' || ch === '\r') { row.push(cur); rows.push(row); row = []; cur = ''; }
            else { cur += ch; }
        }
    }
    if (cur.length > 0 || row.length > 0) { row.push(cur); rows.push(row); }
    return rows;
}

function sanitizeFilename(name) {
    return name.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
}

function saveToCSV() {
    var lines = [];
    lines.push(csvRow(['TIPE', 'F1', 'F2', 'F3', 'F4', 'F5']));

    var metaPairs = [
        ['app', 'DokumenAkreditasiBuilderPro_v1'],
        ['docMode', currentDocMode],
        ['paperMode', currentPaperMode],
        ['fontFamily', currentFontFamily],
        ['fontSize', String(currentFontSize)],
        ['cfgPemda', document.getElementById('cfgPemda').value],
        ['cfgDinas', document.getElementById('cfgDinas').value],
        ['cfgPuskesmas', document.getElementById('cfgPuskesmas').value],
        ['cfgAlamat1', document.getElementById('cfgAlamat1').value],
        ['cfgAlamat2', document.getElementById('cfgAlamat2').value],
        ['cfgKota', document.getElementById('cfgKota').value],
        ['cfgNamaSK', document.getElementById('cfgNamaSK').value],
        ['cfgKaPuskesmas', document.getElementById('cfgKaPuskesmas').value],
        ['cfgNipKa', document.getElementById('cfgNipKa').value]
    ];

    for (var m = 0; m < metaPairs.length; m++) {
        lines.push(csvRow(['META', metaPairs[m][0], metaPairs[m][1]]));
    }

    var filenameBase = '';

    if (currentDocMode === 'sk') {
        var skMeta = [
            ['judul', skState.judul],
            ['kodeDepan', skState.kodeDepan],
            ['noUrut', skState.noUrut],
            ['kodeUnit', skState.kodeUnit],
            ['tahun', skState.tahun],
            ['nomorLengkap', skState.nomorLengkap],
            ['isManualNomor', skState.isManualNomor ? '1' : '0'],
            ['tanggal', skState.tanggal],
            ['showKop', skState.showKop ? '1' : '0'],
            ['showRahmat', skState.showRahmat ? '1' : '0'],
            ['nomorColon', skState.nomorColon ? '1' : '0'],
            ['showLampiran', skState.showLampiran ? '1' : '0'],
            ['lampJudul', skState.lampiran.judul],
            ['lampIntro', skState.lampiran.intro],
            ['lampCols', (skState.lampiran.cols || []).join('|')],
            ['lampOutro', skState.lampiran.outro]
        ];
        for (var sm = 0; sm < skMeta.length; sm++) lines.push(csvRow(['SK_META', skMeta[sm][0], skMeta[sm][1]]));
        for (var a = 0; a < skState.menimbang.length; a++) lines.push(csvRow(['SK_MENIMBANG', skState.menimbang[a]]));
        for (var b = 0; b < skState.mengingat.length; b++) lines.push(csvRow(['SK_MENGINGAT', skState.mengingat[b]]));
        for (var c = 0; c < skState.memperhatikan.length; c++) lines.push(csvRow(['SK_MEMPERHATIKAN', skState.memperhatikan[c]]));
        for (var d = 0; d < skState.diktum.length; d++) lines.push(csvRow(['SK_DIKTUM', skState.diktum[d]]));
        for (var e = 0; e < skState.tembusan.length; e++) lines.push(csvRow(['SK_TEMBUSAN', skState.tembusan[e]]));
        for (var r = 0; r < skState.lampiran.rows.length; r++) {
            lines.push(csvRow(['SK_LAMP_ROW', JSON.stringify(skState.lampiran.rows[r])]));
        }
        filenameBase = 'SK - ' + (skState.judul || getTodayISO());
    } else {
        var bk = getActiveBook();
        var bkMeta = [
            ['judul', bk.judul],
            ['subjudul', bk.subjudul],
            ['kodeDepan', bk.kodeDepan],
            ['noUrut', bk.noUrut],
            ['kodeUnit', bk.kodeUnit],
            ['tahun', bk.tahun],
            ['nomorLengkap', bk.nomorLengkap],
            ['isManualNomor', bk.isManualNomor ? '1' : '0'],
            ['penyusun', bk.penyusun],
            ['tahunCover', bk.tahunCover],
            ['tanggal', bk.tanggal],
            ['showPengesahan', bk.showPengesahan ? '1' : '0'],
            ['showKataPengantar', bk.showKataPengantar ? '1' : '0'],
            ['showDaftarIsi', bk.showDaftarIsi ? '1' : '0'],
            ['babNewPage', bk.babNewPage ? '1' : '0'],
            ['showRunningHeader', bk.showRunningHeader ? '1' : '0'],
            ['jabatanPenyusun', bk.jabatanPenyusun],
            ['namaPenyusun', bk.namaPenyusun],
            ['nipPenyusun', bk.nipPenyusun],
            ['kataPengantar', bk.kataPengantar]
        ];
        for (var bm = 0; bm < bkMeta.length; bm++) lines.push(csvRow(['BOOK_META', bkMeta[bm][0], bkMeta[bm][1]]));

        for (var chIdx = 0; chIdx < bk.chapters.length; chIdx++) {
            var ch = bk.chapters[chIdx];
            lines.push(csvRow(['BOOK_BAB', String(chIdx), ch.judul || '', ch.intro || '']));
            var subs = ch.subs || [];
            for (var sIdx = 0; sIdx < subs.length; sIdx++) {
                lines.push(csvRow(['BOOK_SUB', String(chIdx), subs[sIdx].judul || '', subs[sIdx].isi || '']));
            }
        }
        filenameBase = bk.docKind + ' - ' + (bk.judul || getTodayISO());
    }

    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = sanitizeFilename(filenameBase) + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

function uploadFromCSV(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (e) {
        try {
            var rows = parseCSV(e.target.result);
            if (!rows || rows.length < 2) {
                alert('Berkas CSV kosong atau format tidak dikenali.');
                return;
            }

            var meta = {}, skMeta = {}, bkMeta = {};
            var menimbang = [], mengingat = [], memperhatikan = [], diktum = [], tembusan = [], lampRows = [];
            var babMap = {};
            var babOrder = [];
            var valid = false;

            for (var r = 0; r < rows.length; r++) {
                var c = rows[r];
                var tipe = (c[0] || '').trim().toUpperCase();
                if (tipe === 'META' && c[1]) { meta[c[1]] = c[2] !== undefined ? c[2] : ''; valid = true; }
                else if (tipe === 'SK_META' && c[1]) { skMeta[c[1]] = c[2] !== undefined ? c[2] : ''; valid = true; }
                else if (tipe === 'SK_MENIMBANG') { menimbang.push(c[1] || ''); valid = true; }
                else if (tipe === 'SK_MENGINGAT') { mengingat.push(c[1] || ''); valid = true; }
                else if (tipe === 'SK_MEMPERHATIKAN') { memperhatikan.push(c[1] || ''); valid = true; }
                else if (tipe === 'SK_DIKTUM') { diktum.push(c[1] || ''); valid = true; }
                else if (tipe === 'SK_TEMBUSAN') { tembusan.push(c[1] || ''); valid = true; }
                else if (tipe === 'SK_LAMP_ROW' && c[1]) {
                    try { lampRows.push(JSON.parse(c[1])); } catch (ex) {}
                    valid = true;
                }
                else if (tipe === 'BOOK_META' && c[1]) { bkMeta[c[1]] = c[2] !== undefined ? c[2] : ''; valid = true; }
                else if (tipe === 'BOOK_BAB') {
                    var key = c[1] || String(babOrder.length);
                    babMap[key] = { judul: c[2] || '', intro: c[3] || '', subs: [] };
                    babOrder.push(key);
                    valid = true;
                }
                else if (tipe === 'BOOK_SUB') {
                    var parentKey = c[1];
                    if (babMap[parentKey]) {
                        babMap[parentKey].subs.push({ judul: c[2] || '', isi: c[3] || '' });
                    }
                    valid = true;
                }
            }

            if (!valid) {
                alert('Berkas CSV bukan format ekspor Dokumen Akreditasi Builder Pro.');
                return;
            }

            var idFields = ['cfgPemda', 'cfgDinas', 'cfgPuskesmas', 'cfgAlamat1', 'cfgAlamat2', 'cfgKota', 'cfgNamaSK', 'cfgKaPuskesmas', 'cfgNipKa'];
            for (var i = 0; i < idFields.length; i++) {
                if (meta[idFields[i]] !== undefined) {
                    var el = document.getElementById(idFields[i]);
                    if (el) el.value = meta[idFields[i]];
                }
            }

            if (meta.docMode === 'sk' || meta.docMode === 'pedoman' || meta.docMode === 'panduan') {
                currentDocMode = meta.docMode;
            }
            if (meta.paperMode && PAPER_MODES[meta.paperMode]) {
                currentPaperMode = meta.paperMode;
                applyPaperModeStyles(currentPaperMode);
                var pBtns = document.querySelectorAll('.paper-btn');
                for (var pb = 0; pb < pBtns.length; pb++) {
                    pBtns[pb].classList.toggle('active', pBtns[pb].getAttribute('data-mode') === currentPaperMode);
                }
            }
            if (meta.fontFamily && FONT_FAMILIES[meta.fontFamily]) currentFontFamily = meta.fontFamily;
            if (meta.fontSize) currentFontSize = parseInt(meta.fontSize, 10) || 12;
            applyFontStyles();

            var docBtns = document.querySelectorAll('.doc-btn');
            for (var db = 0; db < docBtns.length; db++) {
                docBtns[db].classList.toggle('active', docBtns[db].getAttribute('data-doc') === currentDocMode);
            }

            if (currentDocMode === 'sk') {
                skState.judul = skMeta.judul || '';
                skState.kodeDepan = skMeta.kodeDepan || '188';
                skState.noUrut = skMeta.noUrut || '001';
                skState.kodeUnit = skMeta.kodeUnit || '430.9.3.15';
                skState.tahun = skMeta.tahun || getDefaultYear();
                skState.isManualNomor = (skMeta.isManualNomor === '1');
                skState.nomorLengkap = skMeta.nomorLengkap || assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
                skState.tanggal = skMeta.tanggal || getTodayISO();
                skState.showKop = (skMeta.showKop !== '0');
                skState.showRahmat = (skMeta.showRahmat !== '0');
                skState.nomorColon = (skMeta.nomorColon === '1');
                skState.showLampiran = (skMeta.showLampiran === '1');
                skState.menimbang = menimbang;
                skState.mengingat = mengingat;
                skState.memperhatikan = memperhatikan;
                skState.diktum = diktum;
                skState.tembusan = tembusan;
                skState.lampiran = {
                    judul: skMeta.lampJudul || '',
                    intro: skMeta.lampIntro || '',
                    cols: skMeta.lampCols ? skMeta.lampCols.split('|').filter(Boolean) : [],
                    rows: lampRows,
                    outro: skMeta.lampOutro || ''
                };
            } else {
                var bk = getActiveBook();
                bk.judul = bkMeta.judul || '';
                bk.subjudul = bkMeta.subjudul || '';
                bk.kodeDepan = bkMeta.kodeDepan || '400.7';
                bk.noUrut = bkMeta.noUrut || '001';
                bk.kodeUnit = bkMeta.kodeUnit || '430.9.3.15';
                bk.tahun = bkMeta.tahun || getDefaultYear();
                bk.isManualNomor = (bkMeta.isManualNomor === '1');
                bk.nomorLengkap = bkMeta.nomorLengkap || assembleNomor(bk.kodeDepan, bk.noUrut, bk.kodeUnit, bk.tahun);
                bk.penyusun = bkMeta.penyusun || '';
                bk.tahunCover = bkMeta.tahunCover || getDefaultYear();
                bk.tanggal = bkMeta.tanggal || getTodayISO();
                bk.showPengesahan = (bkMeta.showPengesahan !== '0');
                bk.showKataPengantar = (bkMeta.showKataPengantar === '1');
                bk.showDaftarIsi = (bkMeta.showDaftarIsi !== '0');
                bk.babNewPage = (bkMeta.babNewPage === '1');
                bk.showRunningHeader = (bkMeta.showRunningHeader !== '0');
                bk.jabatanPenyusun = bkMeta.jabatanPenyusun || '';
                bk.namaPenyusun = bkMeta.namaPenyusun || '';
                bk.nipPenyusun = bkMeta.nipPenyusun || '';
                bk.kataPengantar = bkMeta.kataPengantar || '';
                bk.chapters = babOrder.map(function (k) { return babMap[k]; });
            }

            syncUIForCurrentMode();
            updatePreview();
        } catch (err) {
            alert('Gagal membaca berkas CSV: ' + err.message);
        }
    };
    reader.readAsText(file, 'UTF-8');
    event.target.value = '';
}
