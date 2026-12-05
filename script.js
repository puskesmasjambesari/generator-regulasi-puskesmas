// ==========================================================================
// Dokumen Akreditasi Puskesmas Builder Pro v2.7 by Anwar Hidayat
// 3-in-1 Generator:
// 1. SK Kepala Puskesmas (Lex Specialis, Spasi 1/1.5, Catchword Hal. Berikutnya, Multi-Lampiran)
// 2. Pedoman Akreditasi (Cover, Pengesahan Sejajar, Daftar Isi Multi-Hal, Footer, Tabel Sub-BAB, Multi-Lampiran)
// 3. Panduan Akreditasi (Cover, Pengesahan Sejajar, Daftar Isi Multi-Hal, Footer, Tabel Sub-BAB, Multi-Lampiran)
// Update v2.7:
// - Lembar dokumen 100% putih bersih (hapus background sorotan di dalam kertas; auto-scroll & ring luar tetap aktif)
// - Penguncian format, tata letak, orientasi halaman, & sistematika baku (AI hanya mengubah isi teks & tabel)
// - Mesin Revisi AI berbasis Patch Terstruktur + Auto-Unwrap JSON + Deteksi Perubahan Nyata (Diff)
// - Kompatibilitas penuh CSV v2.1 s.d. v2.7
// ==========================================================================

var PAPER_SIZES = {
    a4: { w: '210mm', h: '297mm', label: 'A4' },
    f4: { w: '215mm', h: '330mm', label: 'F4' }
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

var STANDARD_BOOK_SYSTEMATICS = {
    'pedoman-pelayanan': [
        'PENDAHULUAN',
        'STANDAR KETENAGAAN',
        'STANDAR FASILITAS',
        'TATA LAKSANA PELAYANAN',
        'LOGISTIK',
        'KESELAMATAN SASARAN KEGIATAN / PASIEN',
        'KESELAMATAN KERJA',
        'PENGENDALIAN MUTU',
        'PENUTUP'
    ],
    'pedoman-organisasi': [
        'PENDAHULUAN',
        'GAMBARAN UMUM PUSKESMAS',
        'VISI, MISI, FALSAFAH, NILAI DAN TUJUAN PUSKESMAS',
        'STRUKTUR ORGANISASI PUSKESMAS',
        'STRUKTUR ORGANISASI UNIT KERJA / KLASTER',
        'URAIAN JABATAN',
        'TATA HUBUNGAN KERJA',
        'POLA KETENAGAAN DAN KUALIFIKASI PERSONIL',
        'KEGIATAN ORIENTASI',
        'PERTEMUAN / RAPAT',
        'PELAPORAN'
    ],
    'panduan': [
        'DEFINISI',
        'RUANG LINGKUP',
        'TATA LAKSANA',
        'DOKUMENTASI'
    ]
};

var currentDocMode = 'sk';    // 'sk' | 'pedoman' | 'panduan'
var currentPaperSize = 'a4';  // 'a4' | 'f4'
var currentPreviewZoom = '1'; // Default 100% ('fit' | '0.75' | '0.85' | '1')
var currentFontFamily = 'bookman';
var currentFontSize = 12;
var customLogoDataUrl = '';
var totalRenderedPages = 1;
var resizeZoomTimer = null;

// State Auto-Scroll Preview (tanpa memberi background di dalam kertas)
var activePreviewFocusKey = '';
var lastScrolledFocusKey = '';

// Konfigurasi Internal Cloudflare Workers AI (API Key tersimpan di Secret Cloudflare)
var AI_WORKER_URL = 'https://puskesmas-regulasi-ai.sip-puskesmas-jambesari.workers.dev';
var AI_ACCESS_TOKEN = 'Jambesari_2026';
var AI_MAX_REF_BYTES = 4 * 1024 * 1024; // 4 MB

var aiBusy = false;
var aiCurrentModalTab = 'create';
var aiRefFileState = null; // { name, size, mimeType, data }

function getTodayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function getDefaultYear() {
    return String(new Date().getFullYear());
}

function toSmallRoman(num) {
    var val = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    var sym = ['m', 'cm', 'd', 'cd', 'c', 'xc', 'l', 'xl', 'x', 'ix', 'v', 'iv', 'i'];
    var n = Math.max(1, parseInt(num, 10) || 1);
    var out = '';
    for (var i = 0; i < val.length; i++) {
        while (n >= val[i]) {
            out += sym[i];
            n -= val[i];
        }
    }
    return out;
}

function normalizeOrientation(val, allowInherit) {
    var v = String(val || '').trim().toLowerCase();
    if (v === 'landscape') return 'landscape';
    if (v === 'portrait') return 'portrait';
    return allowInherit ? 'inherit' : 'portrait';
}

// ==========================================================================
// STATE DEFAULT 3 JENIS DOKUMEN
// ==========================================================================

function createDefaultSKLampiran(idx) {
    return {
        judul: idx === 0
            ? 'SUSUNAN TIM PENINGKATAN MUTU DAN KESELAMATAN PASIEN UPTD PUSKESMAS JAMBESARI TAHUN ' + getDefaultYear()
            : 'LAMPIRAN TAMBAHAN KEPUTUSAN KEPALA UPTD PUSKESMAS JAMBESARI',
        intro: '',
        orientation: 'portrait',
        tables: [
            {
                judul: '',
                cols: ['No', 'Nama dan NIP', 'Jabatan', 'Kedudukan Dalam Tim', 'Uraian Tugas'],
                rows: idx === 0 ? [
                    ['1', 'Anwar Hidayat, Amd.Kep\nNIP. 1981230 200312 1 002', 'Perawat Penyelia', 'Ketua Tim Mutu', 'Mengkoordinasikan perencanaan, pelaksanaan, pemantauan, dan evaluasi program mutu serta keselamatan pasien'],
                    ['2', 'Koordinator Keselamatan Pasien\nNIP. -', 'Tenaga Kesehatan', 'Anggota', 'Melaksanakan identifikasi, pelaporan insiden keselamatan pasien, dan manajemen risiko klinis'],
                    ['3', 'Koordinator PPI\nNIP. -', 'Tenaga Kesehatan', 'Anggota', 'Melaksanakan program pencegahan dan pengendalian infeksi di seluruh unit pelayanan']
                ] : [
                    ['1', '', '', '', '']
                ]
            }
        ],
        outro: ''
    };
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
    lineSpacing: '1',
    showKop: true,
    showRahmat: true,
    nomorColon: false,
    menimbang: [
        'bahwa setiap warga negara berhak memperoleh pelayanan kesehatan yang bermutu, aman, dan berkesinambungan guna mewujudkan derajat kesehatan masyarakat yang setinggi-tingginya;',
        'bahwa dalam rangka menjawab kebutuhan masyarakat serta menjamin penyelenggaraan pelayanan kesehatan tingkat pertama yang terstandar di UPTD Puskesmas Jambesari, diperlukan pembentukan tim pelaksana peningkatan mutu dan keselamatan pasien;',
        'bahwa berdasarkan pertimbangan sebagaimana dimaksud dalam huruf a dan huruf b serta untuk melaksanakan ketentuan peraturan perundang-undangan di bidang kesehatan dan akreditasi Puskesmas, perlu menetapkan Keputusan Kepala UPTD Puskesmas Jambesari tentang Penetapan Tim Peningkatan Mutu dan Keselamatan Pasien UPTD Puskesmas Jambesari Tahun ' + getDefaultYear() + ';'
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
    tembusan: [],
    lampirans: [createDefaultSKLampiran(0)]
};

function createPedomanPelayananChapters() {
    return [
        {
            judul: 'PENDAHULUAN',
            intro: '',
            orientation: 'portrait',
            subs: [
                { judul: 'Latar Belakang', isi: 'Pusat Kesehatan Masyarakat (Puskesmas) merupakan fasilitas pelayanan kesehatan tingkat pertama yang menyelenggarakan upaya kesehatan masyarakat dan upaya kesehatan perseorangan secara terintegrasi. Dalam rangka menjamin mutu dan kesinambungan pelayanan sesuai standar akreditasi serta Integrasi Layanan Primer (ILP), diperlukan pedoman kerja yang baku sebagai acuan seluruh petugas.', orientation: 'inherit', tables: [] },
                { judul: 'Tujuan Pedoman', isi: '1. Menjadi acuan operasional bagi seluruh petugas dalam menyelenggarakan pelayanan secara terstandar.\n2. Meningkatkan mutu pelayanan, efektivitas koordinasi antar klaster, serta keselamatan pasien dan sasaran.\n3. Mendukung tercapainya indikator kinerja dan standar akreditasi Puskesmas.', orientation: 'inherit', tables: [] },
                { judul: 'Ruang Lingkup Pelayanan', isi: 'Pedoman ini berlaku bagi seluruh penyelenggaraan pelayanan kesehatan pada unit kerja dan klaster terkait di lingkungan UPTD Puskesmas Jambesari, mencakup kegiatan promotif, preventif, kuratif, rehabilitatif, dan/atau paliatif.', orientation: 'inherit', tables: [] },
                { judul: 'Batasan Operasional', isi: '1. Pelayanan Kesehatan Terintegrasi adalah pelayanan berbasis siklus hidup yang dilaksanakan lintas klaster.\n2. Standar Operasional Prosedur (SOP) adalah serangkaian instruksi tertulis yang dibakukan mengenai proses penyelenggaraan aktivitas pelayanan.', orientation: 'inherit', tables: [] },
                { judul: 'Landasan Hukum', isi: '1. Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan.\n2. Peraturan Pemerintah Nomor 28 Tahun 2024 tentang Peraturan Pelaksanaan Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan.\n3. Peraturan Menteri Kesehatan Nomor 34 Tahun 2022 tentang Akreditasi Puskesmas.\n4. Peraturan Menteri Kesehatan Nomor 19 Tahun 2024 tentang Penyelenggaraan Pusat Kesehatan Masyarakat.', orientation: 'inherit', tables: [] }
            ]
        },
        {
            judul: 'STANDAR KETENAGAAN',
            intro: '',
            orientation: 'portrait',
            subs: [
                {
                    judul: 'Kualifikasi Sumber Daya Manusia',
                    isi: 'Penyelenggaraan pelayanan dilaksanakan oleh tenaga medis, tenaga kesehatan, dan tenaga pendukung kesehatan yang memiliki kompetensi, STR, dan SIP sesuai ketentuan peraturan perundang-undangan.',
                    orientation: 'inherit',
                    tables: [
                        {
                            judul: 'Tabel 2.1 Pola Ketenagaan dan Kualifikasi SDM',
                            cols: ['No', 'Jenis Tenaga', 'Kualifikasi Pendidikan', 'Jumlah Tersedia', 'Keterangan'],
                            rows: [
                                ['1', 'Dokter Umum', 'Profesi Dokter', '2', 'Memiliki STR & SIP aktif'],
                                ['2', 'Perawat', 'D3 / Ners', '6', 'Memiliki STR & SIP aktif'],
                                ['3', 'Bidan', 'D3 / Profesi Bidan', '5', 'Memiliki STR & SIP aktif']
                            ]
                        }
                    ]
                },
                { judul: 'Distribusi Ketenagaan', isi: 'Penempatan tenaga diatur berdasarkan analisis beban kerja dan kebutuhan klaster pelayanan agar seluruh jadwal layanan terpenuhi tanpa hambatan.', orientation: 'inherit', tables: [] },
                { judul: 'Jadwal Kegiatan', isi: 'Pelayanan rawat jalan dilaksanakan setiap hari kerja sesuai jam operasional Puskesmas, sedangkan pelayanan gawat darurat dan persalinan diselenggarakan selama 24 jam dengan sistem pembagian shift.', orientation: 'inherit', tables: [] }
            ]
        },
        {
            judul: 'STANDAR FASILITAS',
            intro: '',
            orientation: 'portrait',
            subs: [
                { judul: 'Denah Ruang', isi: 'Penataan ruang pelayanan memperhatikan alur pasien yang searah, pemisahan zona infeksius dan non-infeksius, ventilasi yang memadai, serta aksesibilitas bagi penyandang disabilitas dan lansia.', orientation: 'inherit', tables: [] },
                { judul: 'Standar Fasilitas', isi: 'Seluruh peralatan medis dan non-medis memenuhi standar Kementerian Kesehatan, tercatat dalam ASPAK, dan dilakukan pemeliharaan serta kalibrasi berkala.', orientation: 'inherit', tables: [] }
            ]
        },
        {
            judul: 'TATA LAKSANA PELAYANAN',
            intro: '',
            orientation: 'portrait',
            subs: [
                { judul: 'Lingkup Kegiatan', isi: 'Mencakup pendaftaran, skrining awal, pengkajian klinis, penegakan diagnosis, tindakan/terapi, edukasi pasien, rujukan internal/eksternal, hingga pemantauan tindak lanjut.', orientation: 'inherit', tables: [] },
                { judul: 'Metode', isi: 'Pelayanan dilaksanakan dengan pendekatan siklus hidup (Integrasi Layanan Primer), komunikasi efektif, dan kolaborasi antar profesi.', orientation: 'inherit', tables: [] },
                { judul: 'Langkah Kegiatan', isi: '1. Petugas melakukan identifikasi pasien menggunakan minimal dua identitas.\n2. Petugas melakukan pengkajian awal dan pencatatan pada Rekam Medis Elektronik (RME).\n3. Dokter/tenaga kesehatan memberikan tata laksana sesuai Panduan Praktik Klinis (PPK) dan SOP terkait.\n4. Petugas memberikan edukasi dan mendokumentasikan seluruh hasil layanan.', orientation: 'inherit', tables: [] }
            ]
        },
        { judul: 'LOGISTIK', intro: 'Pengelolaan obat, bahan medis habis pakai (BMHP), reagen, dan alat tulis kantor dilakukan melalui perencanaan kebutuhan (RKO), permintaan teratur ke gudang farmasi/logistik, penyimpanan sesuai standar FEFO/FIFO, serta pencatatan stok berkala.', orientation: 'portrait', subs: [] },
        { judul: 'KESELAMATAN SASARAN KEGIATAN / PASIEN', intro: 'Setiap penyelenggaraan pelayanan dan kegiatan luar gedung wajib menerapkan identifikasi sasaran yang tepat, pengelolaan risiko klinis dan non-klinis, serta pelaporan insiden keselamatan pasien sesuai alur Tim Keselamatan Pasien.', orientation: 'portrait', subs: [] },
        { judul: 'KESELAMATAN KERJA', intro: 'Seluruh petugas wajib mematuhi prinsip Kesehatan dan Keselamatan Kerja (K3) serta Pencegahan dan Pengendalian Infeksi (PPI), meliputi penggunaan Alat Pelindung Diri (APD) sesuai indikasi, kebersihan tangan 5 momen, pengelolaan limbah B3 medis, dan penanganan pajanan benda tajam.', orientation: 'portrait', subs: [] },
        { judul: 'PENGENDALIAN MUTU', intro: 'Pengendalian mutu dilaksanakan secara berkesinambungan melalui pengukuran Indikator Nasional Mutu (INM), Indikator Mutu Prioritas Puskesmas (IMPP), audit internal, rapat tinjauan manajemen, serta siklus perbaikan PDSA/PDCA.', orientation: 'portrait', subs: [] },
        { judul: 'PENUTUP', intro: 'Pedoman ini disusun sebagai acuan operasional bagi seluruh sumber daya manusia di UPTD Puskesmas Jambesari. Evaluasi dan peninjauan ulang pedoman dilakukan secara berkala minimal setiap satu tahun sekali atau apabila terdapat perubahan regulasi yang mendasar.', orientation: 'portrait', subs: [] }
    ];
}

function createPedomanPengorganisasianChapters() {
    return [
        { judul: 'PENDAHULUAN', intro: 'Pedoman Pengorganisasian ini disusun untuk memberikan kejelasan struktur, tata hubungan kerja, uraian tugas, wewenang, dan mekanisme pelaporan di lingkungan UPTD Puskesmas Jambesari.', orientation: 'portrait', subs: [] },
        { judul: 'GAMBARAN UMUM PUSKESMAS', intro: 'UPTD Puskesmas Jambesari merupakan unit pelaksana teknis daerah di bawah Dinas Kesehatan Kabupaten Bondowoso yang menyelenggarakan pelayanan kesehatan tingkat pertama bagi masyarakat di wilayah kerjanya.', orientation: 'portrait', subs: [] },
        { judul: 'VISI, MISI, FALSAFAH, NILAI DAN TUJUAN PUSKESMAS', intro: 'Visi, misi, tata nilai, dan tujuan Puskesmas ditetapkan selaras dengan arah pembangunan kesehatan Pemerintah Kabupaten Bondowoso dan kebutuhan masyarakat setempat.', orientation: 'portrait', subs: [] },
        { judul: 'STRUKTUR ORGANISASI PUSKESMAS', intro: 'Struktur organisasi Puskesmas disusun berdasarkan sistem klaster Integrasi Layanan Primer (Klaster 1 Manajemen, Klaster 2 Ibu dan Anak, Klaster 3 Usia Dewasa dan Lanjut Usia, Klaster 4 Penanggulangan Penyakit Menular, serta Lintas Klaster).', orientation: 'portrait', subs: [] },
        { judul: 'STRUKTUR ORGANISASI UNIT KERJA / KLASTER', intro: 'Masing-masing klaster dipimpin oleh Penanggung Jawab Klaster yang bertanggung jawab langsung kepada Kepala Puskesmas.', orientation: 'portrait', subs: [] },
        { judul: 'URAIAN JABATAN', intro: 'Setiap jabatan memiliki uraian tugas pokok, fungsi, tanggung jawab, wewenang, dan persyaratan kompetensi yang ditetapkan melalui Surat Keputusan Kepala Puskesmas.', orientation: 'portrait', subs: [] },
        { judul: 'TATA HUBUNGAN KERJA', intro: 'Tata hubungan kerja meliputi koordinasi internal antar klaster dan lintas klaster serta koordinasi eksternal dengan Dinas Kesehatan, rumah sakit rujukan, lintas sektor, dan jaringan pelayanan kesehatan desa.', orientation: 'portrait', subs: [] },
        { judul: 'POLA KETENAGAAN DAN KUALIFIKASI PERSONIL', intro: 'Perencanaan dan pemenuhan ketenagaan disusun berdasarkan analisis beban kerja (ABK) dan peta jabatan Puskesmas.', orientation: 'portrait', subs: [] },
        { judul: 'KEGIATAN ORIENTASI', intro: 'Setiap pegawai baru wajib mengikuti program orientasi umum dan orientasi khusus unit kerja sebelum melaksanakan tugas pelayanan secara mandiri.', orientation: 'portrait', subs: [] },
        { judul: 'PERTEMUAN / RAPAT', intro: 'Rapat koordinasi diselenggarakan secara rutin melalui Lokakarya Mini Bulanan, Lokakarya Mini Lintas Sektor Triwulanan, rapat klaster, dan Rapat Tinjauan Manajemen.', orientation: 'portrait', subs: [] },
        { judul: 'PELAPORAN', intro: 'Pelaporan kinerja dilaksanakan secara harian, bulanan, triwulanan, dan tahunan kepada Kepala Puskesmas serta Dinas Kesehatan Kabupaten Bondowoso.', orientation: 'portrait', subs: [] }
    ];
}

function createPanduanDefaultChapters() {
    return [
        {
            judul: 'DEFINISI',
            intro: 'Identifikasi pasien adalah suatu prosedur untuk memastikan ketepatan identitas individu yang akan menerima pelayanan atau tindakan kesehatan serta mencocokkan pelayanan/tindakan tersebut dengan individu yang tepat, sehingga mencegah terjadinya kesalahan medis.',
            orientation: 'portrait',
            subs: []
        },
        {
            judul: 'RUANG LINGKUP',
            intro: 'Panduan ini diterapkan oleh seluruh tenaga medis, tenaga kesehatan, dan petugas pendaftaran pada setiap titik pelayanan di UPTD Puskesmas Jambesari, meliputi:\n1. Sebelum pemberian obat.\n2. Sebelum pengambilan darah atau spesimen klinis lainnya untuk pemeriksaan laboratorium.\n3. Sebelum pelaksanaan tindakan medis atau prosedur diagnostik.\n4. Sebelum penyerahan obat di ruang farmasi dan penyerahan hasil laboratorium.',
            orientation: 'portrait',
            subs: []
        },
        {
            judul: 'TATA LAKSANA',
            intro: '',
            orientation: 'portrait',
            subs: [
                { judul: 'Prinsip Identifikasi Pasien', isi: '1. Identifikasi dilakukan menggunakan minimal 2 (dua) dari 4 (empat) identitas aktif: Nama Lengkap, Tanggal Lahir, Nomor Rekam Medis, atau Nomor Induk Kependudukan (NIK).\n2. Nomor kamar atau lokasi tempat tidur dilarang digunakan sebagai identitas pasien.\n3. Verifikasi dilakukan dengan mengajukan pertanyaan terbuka (contoh: "Mohon sebutkan nama lengkap dan tanggal lahir Bapak/Ibu").', orientation: 'inherit', tables: [] },
                { judul: 'Identifikasi pada Kondisi Khusus', isi: '1. Pasien tidak sadar, bayi baru lahir, atau pasien dengan gangguan komunikasi diverifikasi melalui keluarga/pendamping yang sah serta dicocokkan dengan gelang identitas/rekam medis.\n2. Pasien dengan nama yang sama diberi penanda kewaspadaan pada berkas/sistem Rekam Medis Elektronik.', orientation: 'inherit', tables: [] }
            ]
        },
        {
            judul: 'DOKUMENTASI',
            intro: '1. Seluruh hasil verifikasi identitas dicatat pada Rekam Medis Elektronik (RME) dan formulir tindakan terkait.\n2. Kepatuhan pelaksanaan identifikasi pasien diaudit secara berkala sebagai bagian dari Indikator Nasional Mutu (INM) dan dilaporkan setiap bulan kepada Tim Mutu Puskesmas.',
            orientation: 'portrait',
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
    penyusun: 'Tim Klaster Manajemen',
    tahunCover: getDefaultYear(),
    tanggal: getTodayISO(),
    showPengesahan: true,
    showKataPengantar: true,
    showDaftarIsi: true,
    babNewPage: true,
    showFooter: true,
    jabatanPenyusun: 'Tim Klaster Manajemen',
    namaPenyusun: 'Anwar Hidayat, Amd.Kep',
    nipPenyusun: '1981230 200312 1 002',
    kataPengantar: 'Puji syukur kami panjatkan ke hadirat Tuhan Yang Maha Esa atas tersusunnya Pedoman Penyelenggaraan Pelayanan ini di UPTD Puskesmas Jambesari.\n\nPedoman ini disusun sebagai acuan bagi seluruh petugas dalam melaksanakan pelayanan kesehatan yang bermutu, aman, terintegrasi, dan sesuai dengan standar akreditasi Puskesmas serta regulasi yang berlaku.\n\nKami menyadari bahwa pedoman ini masih memerlukan penyempurnaan di masa mendatang. Oleh karena itu, saran dan masukan yang konstruktif sangat kami harapkan demi peningkatan mutu pelayanan kesehatan kepada masyarakat.',
    chapters: createPedomanPelayananChapters(),
    lampirans: []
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
    babNewPage: true,
    showFooter: true,
    jabatanPenyusun: 'Koordinator Keselamatan Pasien',
    namaPenyusun: 'Anwar Hidayat, Amd.Kep',
    nipPenyusun: '1981230 200312 1 002',
    kataPengantar: 'Puji syukur ke hadirat Tuhan Yang Maha Esa, Panduan ini disusun sebagai petunjuk teknis pelaksanaan kegiatan di UPTD Puskesmas Jambesari agar berjalan aman, seragam, dan terukur.',
    chapters: createPanduanDefaultChapters(),
    lampirans: []
};

function getActiveBook() {
    return currentDocMode === 'panduan' ? panduanState : pedomanState;
}

// ==========================================================================
// INISIALISASI HALAMAN, EVENT GLOBAL, & AUTO-SCROLL SIDEBAR -> PREVIEW
// ==========================================================================

window.addEventListener('DOMContentLoaded', function () {
    skState.nomorLengkap = assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
    pedomanState.nomorLengkap = assembleNomor(pedomanState.kodeDepan, pedomanState.noUrut, pedomanState.kodeUnit, pedomanState.tahun);
    panduanState.nomorLengkap = assembleNomor(panduanState.kodeDepan, panduanState.noUrut, panduanState.kodeUnit, panduanState.tahun);

    setupSidebarAutoFocusTracking();
    applyPaperSizeStyles(currentPaperSize);
    applyFontStyles();
    applySKSpacingStyles(skState.lineSpacing);
    syncUIForCurrentMode();
    updatePreview();

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
            updatePreview();
        });
    }
});

window.addEventListener('resize', function () {
    if (resizeZoomTimer) clearTimeout(resizeZoomTimer);
    resizeZoomTimer = setTimeout(function () {
        applyPreviewZoomLayout();
    }, 80);
});

window.addEventListener('afterprint', function () {
    requestAnimationFrame(function () {
        applyPreviewZoomLayout();
    });
});

window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        var overlay = document.getElementById('aiModalOverlay');
        if (overlay && overlay.style.display !== 'none' && !aiBusy) {
            closeAIModal();
        }
    }
});

function setupSidebarAutoFocusTracking() {
    var sidebar = document.getElementById('sidebarFormArea');
    if (!sidebar) return;

    function detectKeyFromEvent(e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-focus-target]') : null;
        return el ? (el.getAttribute('data-focus-target') || '') : '';
    }

    sidebar.addEventListener('focusin', function (e) {
        var key = detectKeyFromEvent(e);
        if (key) {
            setPreviewFocusKey(key, true);
        }
    });

    sidebar.addEventListener('click', function (e) {
        var target = e.target;
        if (!target) return;
        var tag = (target.tagName || '').toUpperCase();
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
            var key = detectKeyFromEvent(e);
            if (key) {
                setPreviewFocusKey(key, true);
            }
        }
    });

    sidebar.addEventListener('input', function (e) {
        var key = detectKeyFromEvent(e);
        if (key) {
            activePreviewFocusKey = key;
        }
    });

    sidebar.addEventListener('change', function (e) {
        var key = detectKeyFromEvent(e);
        if (key) {
            activePreviewFocusKey = key;
        }
    });

    // Klik di luar sidebar (misalnya di area preview) membersihkan ring tepi luar halaman
    var previewArea = document.getElementById('previewAreaContainer');
    if (previewArea) {
        previewArea.addEventListener('mousedown', function () {
            clearPreviewFocusRing();
        });
    }
}

function clearPreviewFocusRing() {
    activePreviewFocusKey = '';
    lastScrolledFocusKey = '';
    var container = document.getElementById('previewAreaContainer');
    if (!container) return;
    var oldPages = container.querySelectorAll('.page-zoom-slot.preview-page-active');
    for (var p = 0; p < oldPages.length; p++) {
        oldPages[p].classList.remove('preview-page-active');
    }
}

function setPreviewFocusKey(key, immediateScroll) {
    if (!key) return;
    var isNewKey = (key !== activePreviewFocusKey);
    activePreviewFocusKey = key;
    if (immediateScroll) {
        applyPreviewFocusHighlight(isNewKey || key !== lastScrolledFocusKey);
    }
}

function resolvePreviewTargetElement(rawKey) {
    if (!rawKey) return null;
    var container = document.getElementById('previewAreaContainer');
    if (!container) return null;

    var candidates = [];
    if (rawKey === 'identity-header') {
        candidates = (currentDocMode === 'sk') ? ['sk-kop', 'sk-title'] : ['book-cover'];
    } else if (rawKey === 'identity-sig') {
        candidates = (currentDocMode === 'sk') ? ['sk-sig'] : ['book-pengesahan', 'book-cover'];
    } else {
        candidates.push(rawKey);
        if (/-tbl-\d+$/.test(rawKey)) {
            candidates.push(rawKey.replace(/-tbl-\d+$/, ''));
        }
        if (/-(intro|outro|isi)$/.test(rawKey)) {
            candidates.push(rawKey.replace(/-(intro|outro|isi)$/, ''));
        }
        if (/^book-sub-(\d+)-\d+/.test(rawKey)) {
            var m = rawKey.match(/^book-sub-(\d+)-\d+/);
            if (m) candidates.push('book-bab-' + m[1]);
        }
    }

    for (var i = 0; i < candidates.length; i++) {
        var k = candidates[i];
        var found = container.querySelector('[data-preview-key="' + k + '"]');
        if (found) return found;
    }
    return null;
}

// HANYA menggulir & memberi penanda halus di LUAR tepi kertas (.page-zoom-slot)
// TIDAK PERNAH memberi background/garis di dalam isi kertas (.doc-page)
function applyPreviewFocusHighlight(forceScroll) {
    var container = document.getElementById('previewAreaContainer');
    if (!container) return;

    var oldPages = container.querySelectorAll('.page-zoom-slot.preview-page-active');
    for (var p = 0; p < oldPages.length; p++) {
        oldPages[p].classList.remove('preview-page-active');
    }

    if (!activePreviewFocusKey) return;

    var targetEl = resolvePreviewTargetElement(activePreviewFocusKey);
    if (!targetEl) return;

    var slotEl = targetEl.closest('.page-zoom-slot');
    if (slotEl) {
        slotEl.classList.add('preview-page-active');
    }

    var navEl = document.querySelector('.navbar');
    var navH = navEl ? navEl.offsetHeight : 72;
    var scrollAnchor = targetEl.classList.contains('doc-page') && slotEl ? slotEl : targetEl;
    var rect = scrollAnchor.getBoundingClientRect();

    var viewTop = navH + 14;
    var viewBottom = window.innerHeight - 24;
    var outOfView = (rect.top < viewTop || rect.top > viewBottom - 40);

    if (forceScroll || outOfView) {
        var desiredTop = window.scrollY + rect.top - navH - 26;
        window.scrollTo({
            top: Math.max(0, desiredTop),
            behavior: 'smooth'
        });
        lastScrolledFocusKey = activePreviewFocusKey;
    }
}

// ==========================================================================
// SWITCHER MODE DOKUMEN, UKURAN KERTAS, ZOOM PREVIEW, FONT, SPASI SK, & LOGO
// ==========================================================================

function setDocMode(mode) {
    if (mode !== 'sk' && mode !== 'pedoman' && mode !== 'panduan') return;
    currentDocMode = mode;
    activePreviewFocusKey = '';
    lastScrolledFocusKey = '';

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

    var spWrap = document.getElementById('navSpacingWrap');
    if (spWrap) spWrap.style.display = (mode === 'sk') ? 'flex' : 'none';

    syncUIForCurrentMode();
    updatePreview();
}

function setPaperSize(sizeKey) {
    if (!PAPER_SIZES[sizeKey]) return;
    currentPaperSize = sizeKey;
    applyPaperSizeStyles(sizeKey);

    var buttons = document.querySelectorAll('.paper-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.toggle('active', buttons[i].getAttribute('data-size') === sizeKey);
    }
    updatePreview();
}

function applyPaperSizeStyles(sizeKey) {
    var cfg = PAPER_SIZES[sizeKey] || PAPER_SIZES.a4;
    document.documentElement.style.setProperty('--page-w', cfg.w);
    document.documentElement.style.setProperty('--page-h', cfg.h);

    var printStyleEl = document.getElementById('dynamicPagePrintStyle');
    if (printStyleEl) {
        printStyleEl.textContent =
            '@page { size: ' + cfg.w + ' ' + cfg.h + '; margin: 0; }\n' +
            '@page portrait-page { size: ' + cfg.w + ' ' + cfg.h + '; margin: 0; }\n' +
            '@page landscape-page { size: ' + cfg.h + ' ' + cfg.w + '; margin: 0; }';
    }
}

function setPreviewZoom(zoomVal) {
    var allowed = ['fit', '0.75', '0.85', '1'];
    if (allowed.indexOf(String(zoomVal)) === -1) return;
    currentPreviewZoom = String(zoomVal);

    var zBtns = document.querySelectorAll('.zoom-btn');
    for (var i = 0; i < zBtns.length; i++) {
        zBtns[i].classList.toggle('active', zBtns[i].getAttribute('data-zoom') === currentPreviewZoom);
    }
    applyPreviewZoomLayout();
}

function applyPreviewZoomLayout() {
    var container = document.getElementById('previewAreaContainer');
    if (!container) return;

    var directPages = [];
    for (var c = 0; c < container.children.length; c++) {
        if (container.children[c].classList && container.children[c].classList.contains('doc-page')) {
            directPages.push(container.children[c]);
        }
    }
    for (var d = 0; d < directPages.length; d++) {
        var pg = directPages[d];
        var slot = document.createElement('div');
        slot.className = 'page-zoom-slot';
        container.insertBefore(slot, pg);
        slot.appendChild(pg);
    }

    var comp = window.getComputedStyle(container);
    var padL = parseFloat(comp.paddingLeft) || 0;
    var padR = parseFloat(comp.paddingRight) || 0;
    var availW = Math.max(240, container.clientWidth - padL - padR - 4);

    var slots = container.querySelectorAll('.page-zoom-slot');
    for (var s = 0; s < slots.length; s++) {
        var sl = slots[s];
        var page = sl.querySelector('.doc-page');
        if (!page) continue;

        var natW = page.offsetWidth;
        var natH = page.offsetHeight;
        if (!natW || !natH) continue;

        var scale = 1;
        if (currentPreviewZoom === 'fit') {
            scale = Math.min(1, availW / natW);
            scale = Math.max(0.3, scale);
        } else {
            scale = parseFloat(currentPreviewZoom) || 1;
        }

        sl.style.width = Math.round(natW * scale) + 'px';
        sl.style.height = Math.round(natH * scale) + 'px';
        page.style.transform = (Math.abs(scale - 1) < 0.002) ? 'none' : ('scale(' + scale.toFixed(4) + ')');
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

    var fBtns = document.querySelectorAll('.font-btn:not(.spacing-btn)');
    for (var i = 0; i < fBtns.length; i++) {
        fBtns[i].classList.toggle('active', parseInt(fBtns[i].getAttribute('data-font'), 10) === currentFontSize);
    }
}

function setSKLineSpacing(val) {
    skState.lineSpacing = (val === '1.5') ? '1.5' : '1';
    applySKSpacingStyles(skState.lineSpacing);
    updatePreview();
}

function applySKSpacingStyles(val) {
    var is15 = (val === '1.5');
    document.documentElement.style.setProperty('--sk-line-height', is15 ? '1.55' : '1.15');
    document.documentElement.style.setProperty('--sk-row-pad-v', is15 ? '2.5px' : '1px');

    var sBtns = document.querySelectorAll('.spacing-btn');
    for (var i = 0; i < sBtns.length; i++) {
        sBtns[i].classList.toggle('active', sBtns[i].getAttribute('data-spacing') === (is15 ? '1.5' : '1'));
    }
    var r1 = document.getElementById('radSKSpace1');
    var r15 = document.getElementById('radSKSpace15');
    if (r1 && r15) {
        r1.checked = !is15;
        r15.checked = is15;
    }
}

function handleLogoUpload(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
        customLogoDataUrl = e.target.result;
        activePreviewFocusKey = 'identity-header';
        updatePreview();
    };
    reader.readAsDataURL(file);
}

function printDocument() {
    clearPreviewFocusRing();
    updatePreview();
    requestAnimationFrame(function () {
        window.print();
    });
}

// ==========================================================================
// PENGATURAN ORIENTASI PER BAGIAN (SK LAMPIRAN, BOOK BAB/SUB-BAB/LAMPIRAN)
// ==========================================================================

function setSKLampiranOrientation(idx, val) {
    if (!skState.lampirans[idx]) return;
    skState.lampirans[idx].orientation = normalizeOrientation(val, false);
    activePreviewFocusKey = 'sk-lamp-' + idx;
    renderSKLampiransBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function setBookChapterOrientation(chIdx, val) {
    var ch = getActiveBook().chapters[chIdx];
    if (!ch) return;
    ch.orientation = normalizeOrientation(val, false);
    activePreviewFocusKey = 'book-bab-' + chIdx;
    renderBookChaptersBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function setBookSubOrientation(chIdx, subIdx, val) {
    var ch = getActiveBook().chapters[chIdx];
    if (!ch || !ch.subs || !ch.subs[subIdx]) return;
    ch.subs[subIdx].orientation = normalizeOrientation(val, true);
    activePreviewFocusKey = 'book-sub-' + chIdx + '-' + subIdx;
    renderBookChaptersBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function setBookLampiranOrientation(lIdx, val) {
    var lp = getActiveBook().lampirans[lIdx];
    if (!lp) return;
    lp.orientation = normalizeOrientation(val, false);
    activePreviewFocusKey = 'book-lamp-' + lIdx;
    renderBookLampiransBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

// ==========================================================================
// SINKRONISASI FORM SIDEBAR SESUAI MODE AKTIF
// ==========================================================================

function syncUIForCurrentMode() {
    var panelSK = document.getElementById('panelSK');
    var panelBook = document.getElementById('panelBook');
    var spWrap = document.getElementById('navSpacingWrap');

    if (currentDocMode === 'sk') {
        panelSK.style.display = 'block';
        panelBook.style.display = 'none';
        if (spWrap) spWrap.style.display = 'flex';
        loadSKFormFromState();
    } else {
        panelSK.style.display = 'none';
        panelBook.style.display = 'block';
        if (spWrap) spWrap.style.display = 'none';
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
    applySKSpacingStyles(skState.lineSpacing || '1');

    renderSKAllLists();
    renderSKLampiransBuilder();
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
    activePreviewFocusKey = 'sk-title';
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
    document.getElementById('bookShowFooter').checked = !!b.showFooter;

    document.getElementById('bookJabatanPenyusun').value = b.jabatanPenyusun || '';
    document.getElementById('bookNamaPenyusun').value = b.namaPenyusun || '';
    document.getElementById('bookNipPenyusun').value = b.nipPenyusun || '';
    document.getElementById('bookKataPengantar').value = b.kataPengantar || '';

    toggleBookExtraSections();
    renderBookChaptersBuilder();
    renderBookLampiransBuilder();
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
    activePreviewFocusKey = 'book-cover';
    syncNomorBookFromParts();
}

function applyBookPreset(presetName) {
    if (!confirm('Muat ulang struktur BAB dari preset? Isi BAB saat ini akan diganti.')) return;
    var b = getActiveBook();
    if (presetName === 'pedoman-pelayanan') b.chapters = createPedomanPelayananChapters();
    else if (presetName === 'pedoman-organisasi') b.chapters = createPedomanPengorganisasianChapters();
    else if (presetName === 'panduan-standar') b.chapters = createPanduanDefaultChapters();
    activePreviewFocusKey = 'book-bab-0';
    renderBookChaptersBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

// ==========================================================================
// HELPER UNIVERSAL BUILDER TABEL (DENGAN FOCUS KEY OTOMATIS)
// ==========================================================================

function resolveTableArray(scope, a, b) {
    if (scope === 'sklamp') {
        var lamp = skState.lampirans[a];
        if (!lamp) return null;
        if (!lamp.tables) lamp.tables = [];
        return lamp.tables;
    }
    if (scope === 'booksub') {
        var ch = getActiveBook().chapters[a];
        if (!ch || !ch.subs || !ch.subs[b]) return null;
        if (!ch.subs[b].tables) ch.subs[b].tables = [];
        return ch.subs[b].tables;
    }
    if (scope === 'booklamp') {
        var bl = getActiveBook().lampirans[a];
        if (!bl) return null;
        if (!bl.tables) bl.tables = [];
        return bl.tables;
    }
    return null;
}

function buildTableFocusKey(scope, a, b, tIdx) {
    if (scope === 'sklamp') return 'sk-lamp-' + a + '-tbl-' + tIdx;
    if (scope === 'booksub') return 'book-sub-' + a + '-' + b + '-tbl-' + tIdx;
    if (scope === 'booklamp') return 'book-lamp-' + a + '-tbl-' + tIdx;
    return '';
}

function rerenderScopeBuilder(scope) {
    if (scope === 'sklamp') renderSKLampiransBuilder();
    else if (scope === 'booksub') renderBookChaptersBuilder();
    else if (scope === 'booklamp') renderBookLampiransBuilder();
}

function addDynamicTable(scope, a, b) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr) return;
    var defaultCols = (scope === 'sklamp')
        ? ['No', 'Nama dan NIP', 'Jabatan', 'Kedudukan Dalam Tim', 'Uraian Tugas']
        : ['No', 'Uraian', 'Keterangan'];
    var emptyRow = defaultCols.map(function (_, idx) { return idx === 0 ? '1' : ''; });
    arr.push({ judul: '', cols: defaultCols, rows: [emptyRow] });
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, arr.length - 1);
    rerenderScopeBuilder(scope);
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function removeDynamicTable(scope, a, b, tIdx) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr) return;
    arr.splice(tIdx, 1);
    rerenderScopeBuilder(scope);
    updatePreview();
}

function updateDynamicTableTitle(scope, a, b, tIdx, val) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr || !arr[tIdx]) return;
    arr[tIdx].judul = val;
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, tIdx);
    updatePreview();
}

function addDynamicTableCol(scope, a, b, tIdx) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr || !arr[tIdx]) return;
    var tbl = arr[tIdx];
    tbl.cols.push('Kolom ' + (tbl.cols.length + 1));
    for (var r = 0; r < tbl.rows.length; r++) tbl.rows[r].push('');
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, tIdx);
    rerenderScopeBuilder(scope);
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function removeDynamicTableCol(scope, a, b, tIdx, cIdx) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr || !arr[tIdx]) return;
    var tbl = arr[tIdx];
    if (tbl.cols.length <= 1) {
        alert('Minimal harus ada 1 kolom dalam tabel.');
        return;
    }
    tbl.cols.splice(cIdx, 1);
    for (var r = 0; r < tbl.rows.length; r++) {
        tbl.rows[r].splice(cIdx, 1);
    }
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, tIdx);
    rerenderScopeBuilder(scope);
    updatePreview();
}

function updateDynamicTableColName(scope, a, b, tIdx, cIdx, val) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr || !arr[tIdx]) return;
    arr[tIdx].cols[cIdx] = val;
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, tIdx);
    updatePreview();
}

function addDynamicTableRow(scope, a, b, tIdx) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr || !arr[tIdx]) return;
    var tbl = arr[tIdx];
    var newRow = tbl.cols.map(function (_, idx) { return idx === 0 ? String(tbl.rows.length + 1) : ''; });
    tbl.rows.push(newRow);
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, tIdx);
    rerenderScopeBuilder(scope);
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function removeDynamicTableRow(scope, a, b, tIdx, rIdx) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr || !arr[tIdx]) return;
    arr[tIdx].rows.splice(rIdx, 1);
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, tIdx);
    rerenderScopeBuilder(scope);
    updatePreview();
}

function updateDynamicTableCell(scope, a, b, tIdx, rIdx, cIdx, val) {
    var arr = resolveTableArray(scope, a, b);
    if (!arr || !arr[tIdx] || !arr[tIdx].rows[rIdx]) return;
    arr[tIdx].rows[rIdx][cIdx] = val;
    activePreviewFocusKey = buildTableFocusKey(scope, a, b, tIdx);
    updatePreview();
}

function renderDynamicTablesHtml(scope, a, b, tables) {
    if (!tables || tables.length === 0) return '';
    var html = '';
    for (var t = 0; t < tables.length; t++) {
        var tbl = tables[t];
        var cols = tbl.cols || [];
        var rows = tbl.rows || [];
        var fKey = buildTableFocusKey(scope, a, b, t);

        html += '<div class="tbl-builder-card">';
        html += '<div class="builder-item-header" style="margin-bottom:5px;">';
        html += '<span style="color:#0369a1;"><i class="fa-solid fa-table"></i> Tabel #' + (t + 1) + ' (' + cols.length + ' Kolom × ' + rows.length + ' Baris)</span>';
        html += '<div class="builder-actions">';
        html += '<button type="button" class="btn btn-xs btn-primary" style="width:auto;" onclick="addDynamicTableCol(\'' + scope + '\',' + a + ',' + b + ',' + t + ')" title="Tambah Kolom"><i class="fa-solid fa-plus"></i> Kolom</button>';
        html += '<button type="button" class="btn btn-xs btn-primary" style="width:auto;" onclick="addDynamicTableRow(\'' + scope + '\',' + a + ',' + b + ',' + t + ')" title="Tambah Baris"><i class="fa-solid fa-plus"></i> Baris</button>';
        html += '<button type="button" class="btn btn-xs btn-danger" onclick="removeDynamicTable(\'' + scope + '\',' + a + ',' + b + ',' + t + ')" title="Hapus Tabel"><i class="fa-solid fa-trash"></i></button>';
        html += '</div></div>';

        html += '<input type="text" data-focus-target="' + fKey + '" value="' + escapeHtml(tbl.judul || '') + '" placeholder="Judul / Keterangan Tabel (Opsional)..." oninput="updateDynamicTableTitle(\'' + scope + '\',' + a + ',' + b + ',' + t + ',this.value)">';

        html += '<div class="tbl-builder-scroll"><table class="tbl-editor-grid"><thead><tr>';
        for (var c = 0; c < cols.length; c++) {
            html += '<th><div class="tbl-col-head-wrap">' +
                '<input type="text" data-focus-target="' + fKey + '" value="' + escapeHtml(cols[c]) + '" placeholder="Kolom" oninput="updateDynamicTableColName(\'' + scope + '\',' + a + ',' + b + ',' + t + ',' + c + ',this.value)">' +
                '<button type="button" class="btn btn-xs btn-danger" title="Hapus Kolom" onclick="removeDynamicTableCol(\'' + scope + '\',' + a + ',' + b + ',' + t + ',' + c + ')"><i class="fa-solid fa-xmark"></i></button>' +
                '</div></th>';
        }
        html += '<th style="width:28px; text-align:center;">Aksi</th></tr></thead><tbody>';

        for (var r = 0; r < rows.length; r++) {
            html += '<tr>';
            for (var c2 = 0; c2 < cols.length; c2++) {
                var cellVal = (rows[r] && rows[r][c2] !== undefined) ? rows[r][c2] : '';
                html += '<td><textarea rows="2" data-focus-target="' + fKey + '" style="padding:3px 5px; font-size:0.73rem; border:1px solid #cbd5e1; border-radius:4px; min-width:85px; resize:vertical;" oninput="updateDynamicTableCell(\'' + scope + '\',' + a + ',' + b + ',' + t + ',' + r + ',' + c2 + ',this.value)">' + escapeHtml(cellVal) + '</textarea></td>';
            }
            html += '<td style="text-align:center;"><button type="button" class="btn btn-xs btn-danger" title="Hapus Baris" onclick="removeDynamicTableRow(\'' + scope + '\',' + a + ',' + b + ',' + t + ',' + r + ')"><i class="fa-solid fa-trash"></i></button></td>';
            html += '</tr>';
        }
        html += '</tbody></table></div></div>';
    }
    return html;
}

// ==========================================================================
// BUILDER DINAMIS SK (LISTS & MULTI-LAMPIRAN DENGAN FOCUS TARGET)
// ==========================================================================

function getAlphaLabel(idx) {
    var letters = 'abcdefghijklmnopqrstuvwxyz';
    return idx < 26 ? letters[idx] : ('a' + letters[idx % 26]);
}

function getDiktumLabel(idx) {
    return DIKTUM_LABELS[idx] || ('KE-' + (idx + 1));
}

function getRoman(idx) {
    return ROMAN_NUMERALS[idx] || String(idx + 1);
}

function renderSKAllLists() {
    var menimbangHints = [' (Filosofis)', ' (Sosiologis)', ' (Yuridis)'];
    renderSKSimpleList('menimbang', 'skMenimbangContainer', function (i) {
        return 'Huruf ' + getAlphaLabel(i) + '.' + (menimbangHints[i] || '');
    }, 'bahwa ...;');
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
        el.innerHTML = '<div class="help-text" style="font-style:italic; margin-bottom:6px;">Kosong (tidak ditampilkan pada dokumen).</div>';
        return;
    }
    var html = '';
    for (var i = 0; i < arr.length; i++) {
        var fKey = 'sk-' + field + '-' + i;
        html += '<div class="builder-item">';
        html += '<div class="builder-item-header">';
        html += '<span>' + escapeHtml(labelFn(i)) + '</span>';
        html += '<div class="builder-actions">';
        if (i > 0) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveSKListItem(\'' + field + '\',' + i + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>';
        if (i < arr.length - 1) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveSKListItem(\'' + field + '\',' + i + ',1)"><i class="fa-solid fa-arrow-down"></i></button>';
        html += '<button type="button" class="btn btn-xs btn-danger" onclick="removeSKListItem(\'' + field + '\',' + i + ')"><i class="fa-solid fa-trash"></i></button>';
        html += '</div></div>';
        html += '<textarea rows="2" data-focus-target="' + fKey + '" placeholder="' + escapeHtml(placeholder) + '" oninput="skState[\'' + field + '\'][' + i + ']=this.value; updatePreview()">' + escapeHtml(arr[i]) + '</textarea>';
        html += '</div>';
    }
    el.innerHTML = html;
}

function addSKListItem(field) {
    skState[field].push(field === 'menimbang' ? 'bahwa ...;' : '');
    activePreviewFocusKey = 'sk-' + field + '-' + (skState[field].length - 1);
    renderSKAllLists();
    updatePreview();
    applyPreviewFocusHighlight(true);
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
    var tmp = arr[idx]; arr[idx] = arr[target]; arr[target] = tmp;
    activePreviewFocusKey = 'sk-' + field + '-' + target;
    renderSKAllLists();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function addSKLampiran() {
    skState.lampirans.push(createDefaultSKLampiran(skState.lampirans.length));
    activePreviewFocusKey = 'sk-lamp-' + (skState.lampirans.length - 1);
    renderSKLampiransBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function removeSKLampiran(idx) {
    if (!confirm('Hapus Lampiran ' + getRoman(idx) + '?')) return;
    skState.lampirans.splice(idx, 1);
    renderSKLampiransBuilder();
    updatePreview();
}

function moveSKLampiran(idx, delta) {
    var target = idx + delta;
    if (target < 0 || target >= skState.lampirans.length) return;
    var tmp = skState.lampirans[idx];
    skState.lampirans[idx] = skState.lampirans[target];
    skState.lampirans[target] = tmp;
    activePreviewFocusKey = 'sk-lamp-' + target;
    renderSKLampiransBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function renderSKLampiransBuilder() {
    var el = document.getElementById('skLampiransContainer');
    if (!el) return;
    var lamps = skState.lampirans || [];
    if (lamps.length === 0) {
        el.innerHTML = '<div class="help-text" style="font-style:italic; margin-bottom:6px;">Belum ada lampiran. Klik "+ Tambah Lampiran" untuk menambahkan.</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < lamps.length; i++) {
        var lp = lamps[i];
        var orient = normalizeOrientation(lp.orientation, false);
        var lbl = lamps.length === 1 ? 'LAMPIRAN' : ('LAMPIRAN ' + getRoman(i));
        var baseKey = 'sk-lamp-' + i;

        html += '<div class="builder-item">';
        html += '<div class="builder-item-header">';
        html += '<span>' + lbl + '</span>';
        html += '<div class="builder-actions">';
        html += '<select class="orient-select' + (orient === 'landscape' ? ' is-land' : '') + '" data-focus-target="' + baseKey + '" title="Orientasi Halaman Lampiran" onchange="setSKLampiranOrientation(' + i + ',this.value)">' +
            '<option value="portrait"' + (orient === 'portrait' ? ' selected' : '') + '>Portrait</option>' +
            '<option value="landscape"' + (orient === 'landscape' ? ' selected' : '') + '>Landscape</option>' +
            '</select>';
        if (i > 0) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveSKLampiran(' + i + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>';
        if (i < lamps.length - 1) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveSKLampiran(' + i + ',1)"><i class="fa-solid fa-arrow-down"></i></button>';
        html += '<button type="button" class="btn btn-xs btn-danger" onclick="removeSKLampiran(' + i + ')"><i class="fa-solid fa-trash"></i></button>';
        html += '</div></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Judul ' + lbl + '</label>' +
            '<input type="text" data-focus-target="' + baseKey + '" value="' + escapeHtml(lp.judul || '') + '" oninput="skState.lampirans[' + i + '].judul=this.value; updatePreview()"></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Pengantar / Narasi Lampiran (Opsional)</label>' +
            '<textarea rows="2" data-focus-target="' + baseKey + '-intro" placeholder="Uraian teks sebelum tabel..." oninput="skState.lampirans[' + i + '].intro=this.value; updatePreview()">' + escapeHtml(lp.intro || '') + '</textarea></div>';

        html += renderDynamicTablesHtml('sklamp', i, 0, lp.tables || []);

        html += '<button type="button" class="btn btn-xs btn-outline" style="width:100%; margin-top:6px;" onclick="addDynamicTable(\'sklamp\',' + i + ',0)">' +
            '<i class="fa-solid fa-table"></i> + Tambah Tabel pada ' + lbl + '</button>';

        html += '<div class="form-group" style="margin-top:6px; margin-bottom:0;"><label>Catatan / Uraian Penutup Lampiran (Opsional)</label>' +
            '<textarea rows="2" data-focus-target="' + baseKey + '-outro" placeholder="Catatan tambahan di bawah tabel..." oninput="skState.lampirans[' + i + '].outro=this.value; updatePreview()">' + escapeHtml(lp.outro || '') + '</textarea></div>';

        html += '</div>';
    }
    el.innerHTML = html;
}

// ==========================================================================
// BUILDER DINAMIS BAB, SUB-BAB, & LAMPIRAN BUKU (DENGAN FOCUS TARGET)
// ==========================================================================

function renderBookChaptersBuilder() {
    var el = document.getElementById('bookChaptersContainer');
    if (!el) return;
    var chapters = getActiveBook().chapters || [];
    var html = '';

    for (var i = 0; i < chapters.length; i++) {
        var ch = chapters[i];
        var chOrient = normalizeOrientation(ch.orientation, false);
        var babKey = 'book-bab-' + i;

        html += '<div class="builder-item">';
        html += '<div class="builder-item-header">';
        html += '<span>BAB ' + getRoman(i) + '</span>';
        html += '<div class="builder-actions">';
        html += '<select class="orient-select' + (chOrient === 'landscape' ? ' is-land' : '') + '" data-focus-target="' + babKey + '" title="Orientasi Halaman BAB" onchange="setBookChapterOrientation(' + i + ',this.value)">' +
            '<option value="portrait"' + (chOrient === 'portrait' ? ' selected' : '') + '>Portrait</option>' +
            '<option value="landscape"' + (chOrient === 'landscape' ? ' selected' : '') + '>Landscape</option>' +
            '</select>';
        if (i > 0) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveBookChapter(' + i + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>';
        if (i < chapters.length - 1) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveBookChapter(' + i + ',1)"><i class="fa-solid fa-arrow-down"></i></button>';
        html += '<button type="button" class="btn btn-xs btn-danger" onclick="removeBookChapter(' + i + ')"><i class="fa-solid fa-trash"></i></button>';
        html += '</div></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Judul BAB</label>' +
            '<input type="text" data-focus-target="' + babKey + '" value="' + escapeHtml(ch.judul || '') + '" oninput="getActiveBook().chapters[' + i + '].judul=this.value; updatePreview()"></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Isi / Narasi BAB (Langsung di bawah judul BAB)</label>' +
            '<textarea rows="3" data-focus-target="' + babKey + '-intro" placeholder="Tulis paragraf atau daftar bernomor..." oninput="getActiveBook().chapters[' + i + '].intro=this.value; updatePreview()">' + escapeHtml(ch.intro || '') + '</textarea></div>';

        var subs = ch.subs || [];
        for (var s = 0; s < subs.length; s++) {
            var sub = subs[s];
            if (!sub.tables) sub.tables = [];
            var subOrient = normalizeOrientation(sub.orientation, true);
            var subLetter = String.fromCharCode(65 + (s % 26));
            var effOrient = (subOrient === 'inherit') ? chOrient : subOrient;
            var subKey = 'book-sub-' + i + '-' + s;

            html += '<div class="subchapter-box">';
            html += '<div class="builder-item-header" style="margin-bottom:5px;">';
            html += '<span style="color:#1d4ed8;">Sub-BAB ' + subLetter + '.</span>';
            html += '<div class="builder-actions">';
            html += '<select class="orient-select' + (effOrient === 'landscape' ? ' is-land' : '') + '" data-focus-target="' + subKey + '" title="Orientasi Halaman Sub-BAB" onchange="setBookSubOrientation(' + i + ',' + s + ',this.value)">' +
                '<option value="inherit"' + (subOrient === 'inherit' ? ' selected' : '') + '>Ikuti BAB (' + (chOrient === 'landscape' ? 'L' : 'P') + ')</option>' +
                '<option value="portrait"' + (subOrient === 'portrait' ? ' selected' : '') + '>Portrait</option>' +
                '<option value="landscape"' + (subOrient === 'landscape' ? ' selected' : '') + '>Landscape</option>' +
                '</select>';
            html += '<button type="button" class="btn btn-xs btn-danger" onclick="removeBookSub(' + i + ',' + s + ')"><i class="fa-solid fa-xmark"></i></button>';
            html += '</div></div>';

            html += '<div class="form-group" style="margin-bottom:5px;"><label>Judul Sub-BAB</label>' +
                '<input type="text" data-focus-target="' + subKey + '" value="' + escapeHtml(sub.judul || '') + '" oninput="getActiveBook().chapters[' + i + '].subs[' + s + '].judul=this.value; updatePreview()"></div>';
            html += '<div class="form-group" style="margin-bottom:4px;"><label>Isi Sub-BAB</label>' +
                '<textarea rows="3" data-focus-target="' + subKey + '-isi" oninput="getActiveBook().chapters[' + i + '].subs[' + s + '].isi=this.value; updatePreview()">' + escapeHtml(sub.isi || '') + '</textarea></div>';

            html += renderDynamicTablesHtml('booksub', i, s, sub.tables);

            html += '<button type="button" class="btn btn-xs btn-outline" style="width:100%; margin-top:5px;" onclick="addDynamicTable(\'booksub\',' + i + ',' + s + ')">' +
                '<i class="fa-solid fa-table"></i> + Tambah Tabel di Sub-BAB ' + subLetter + '</button>';
            html += '</div>';
        }

        html += '<button type="button" class="btn btn-xs btn-ghost" style="width:100%; margin-top:7px;" onclick="addBookSub(' + i + ')">' +
            '<i class="fa-solid fa-plus"></i> Tambah Sub-BAB pada BAB ' + getRoman(i) + '</button>';
        html += '</div>';
    }

    el.innerHTML = html;
}

function addBookChapter() {
    var bk = getActiveBook();
    bk.chapters.push({ judul: 'BAB BARU', intro: '', orientation: 'portrait', subs: [] });
    activePreviewFocusKey = 'book-bab-' + (bk.chapters.length - 1);
    renderBookChaptersBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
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
    var tmp = arr[idx]; arr[idx] = arr[target]; arr[target] = tmp;
    activePreviewFocusKey = 'book-bab-' + target;
    renderBookChaptersBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function addBookSub(chIdx) {
    var ch = getActiveBook().chapters[chIdx];
    if (!ch.subs) ch.subs = [];
    ch.subs.push({ judul: 'Sub-BAB Baru', isi: '', orientation: 'inherit', tables: [] });
    activePreviewFocusKey = 'book-sub-' + chIdx + '-' + (ch.subs.length - 1);
    renderBookChaptersBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function removeBookSub(chIdx, subIdx) {
    getActiveBook().chapters[chIdx].subs.splice(subIdx, 1);
    renderBookChaptersBuilder();
    updatePreview();
}

function addBookLampiran() {
    var bk = getActiveBook();
    if (!bk.lampirans) bk.lampirans = [];
    bk.lampirans.push({
        judul: 'Formulir / Dokumen Lampiran ' + (bk.lampirans.length + 1),
        intro: '',
        orientation: 'portrait',
        tables: [],
        outro: ''
    });
    activePreviewFocusKey = 'book-lamp-' + (bk.lampirans.length - 1);
    renderBookLampiransBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function removeBookLampiran(idx) {
    if (!confirm('Hapus Lampiran ' + getRoman(idx) + '?')) return;
    getActiveBook().lampirans.splice(idx, 1);
    renderBookLampiransBuilder();
    updatePreview();
}

function moveBookLampiran(idx, delta) {
    var arr = getActiveBook().lampirans;
    var target = idx + delta;
    if (target < 0 || target >= arr.length) return;
    var tmp = arr[idx]; arr[idx] = arr[target]; arr[target] = tmp;
    activePreviewFocusKey = 'book-lamp-' + target;
    renderBookLampiransBuilder();
    updatePreview();
    applyPreviewFocusHighlight(true);
}

function renderBookLampiransBuilder() {
    var el = document.getElementById('bookLampiransContainer');
    if (!el) return;
    var lamps = getActiveBook().lampirans || [];
    if (lamps.length === 0) {
        el.innerHTML = '<div class="help-text" style="font-style:italic; margin-bottom:6px;">Belum ada lampiran. Klik "+ Tambah Lampiran" jika diperlukan.</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < lamps.length; i++) {
        var lp = lamps[i];
        var orient = normalizeOrientation(lp.orientation, false);
        var lbl = lamps.length === 1 ? 'LAMPIRAN' : ('LAMPIRAN ' + getRoman(i));
        var baseKey = 'book-lamp-' + i;

        html += '<div class="builder-item">';
        html += '<div class="builder-item-header">';
        html += '<span>' + lbl + '</span>';
        html += '<div class="builder-actions">';
        html += '<select class="orient-select' + (orient === 'landscape' ? ' is-land' : '') + '" data-focus-target="' + baseKey + '" title="Orientasi Halaman Lampiran" onchange="setBookLampiranOrientation(' + i + ',this.value)">' +
            '<option value="portrait"' + (orient === 'portrait' ? ' selected' : '') + '>Portrait</option>' +
            '<option value="landscape"' + (orient === 'landscape' ? ' selected' : '') + '>Landscape</option>' +
            '</select>';
        if (i > 0) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveBookLampiran(' + i + ',-1)"><i class="fa-solid fa-arrow-up"></i></button>';
        if (i < lamps.length - 1) html += '<button type="button" class="btn btn-xs btn-ghost" onclick="moveBookLampiran(' + i + ',1)"><i class="fa-solid fa-arrow-down"></i></button>';
        html += '<button type="button" class="btn btn-xs btn-danger" onclick="removeBookLampiran(' + i + ')"><i class="fa-solid fa-trash"></i></button>';
        html += '</div></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Judul ' + lbl + ' (Rata Kiri)</label>' +
            '<input type="text" data-focus-target="' + baseKey + '" value="' + escapeHtml(lp.judul || '') + '" oninput="getActiveBook().lampirans[' + i + '].judul=this.value; updatePreview()"></div>';

        html += '<div class="form-group" style="margin-bottom:6px;"><label>Isi / Narasi Lampiran (Opsional)</label>' +
            '<textarea rows="2" data-focus-target="' + baseKey + '-intro" placeholder="Teks pengantar atau isi lampiran..." oninput="getActiveBook().lampirans[' + i + '].intro=this.value; updatePreview()">' + escapeHtml(lp.intro || '') + '</textarea></div>';

        html += renderDynamicTablesHtml('booklamp', i, 0, lp.tables || []);

        html += '<button type="button" class="btn btn-xs btn-outline" style="width:100%; margin-top:6px;" onclick="addDynamicTable(\'booklamp\',' + i + ',0)">' +
            '<i class="fa-solid fa-table"></i> + Tambah Tabel pada ' + lbl + '</button>';

        html += '<div class="form-group" style="margin-top:6px; margin-bottom:0;"><label>Catatan Penutup Lampiran (Opsional)</label>' +
            '<textarea rows="2" data-focus-target="' + baseKey + '-outro" placeholder="Catatan tambahan di bawah tabel..." oninput="getActiveBook().lampirans[' + i + '].outro=this.value; updatePreview()">' + escapeHtml(lp.outro || '') + '</textarea></div>';

        html += '</div>';
    }
    el.innerHTML = html;
}

// ==========================================================================
// MODAL POP-UP AI ASSISTANT (ISI SAJA — KUNCI TATA LETAK & PATCH REVISI NYATA)
// ==========================================================================

function openAIModal(defaultTab) {
    var overlay = document.getElementById('aiModalOverlay');
    if (!overlay) return;

    var selType = document.getElementById('aiCreateDocType');
    if (selType) {
        if (currentDocMode === 'sk') {
            selType.value = 'sk';
        } else if (currentDocMode === 'panduan') {
            selType.value = 'panduan';
        } else {
            var isOrg = /PENGORGANISASIAN/i.test(pedomanState.judul || '') || (pedomanState.chapters && pedomanState.chapters.length >= 11);
            selType.value = isOrg ? 'pedoman-organisasi' : 'pedoman-pelayanan';
        }
    }

    refreshAICurrentDocSummary();
    setAIModalTab(defaultTab || aiCurrentModalTab || 'create');
    setAIStatus('', '');

    overlay.style.display = 'flex';
    document.body.classList.add('modal-open');
}

function closeAIModal() {
    if (aiBusy) return;
    var overlay = document.getElementById('aiModalOverlay');
    if (overlay) overlay.style.display = 'none';
    document.body.classList.remove('modal-open');
}

function onAIModalOverlayClick(event) {
    if (event.target && event.target.id === 'aiModalOverlay' && !aiBusy) {
        closeAIModal();
    }
}

function setAIModalTab(tabKey) {
    if (tabKey !== 'create' && tabKey !== 'revise') return;
    aiCurrentModalTab = tabKey;

    var tabBtns = document.querySelectorAll('.ai-tab-btn');
    for (var i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.toggle('active', tabBtns[i].getAttribute('data-tab') === tabKey);
    }

    var paneCreate = document.getElementById('aiTabCreate');
    var paneRevise = document.getElementById('aiTabRevise');
    if (paneCreate) paneCreate.style.display = (tabKey === 'create') ? 'block' : 'none';
    if (paneRevise) paneRevise.style.display = (tabKey === 'revise') ? 'block' : 'none';

    if (tabKey === 'revise') {
        refreshAICurrentDocSummary();
    }
}

function refreshAICurrentDocSummary() {
    var box = document.getElementById('aiCurrentDocSummary');
    if (!box) return;

    if (currentDocMode === 'sk') {
        var nomorSK = (skState.nomorLengkap || '').trim() || assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
        box.innerHTML =
            '<div class="doc-sum-title"><i class="fa-solid fa-gavel"></i> Dokumen Aktif: SK KEPALA PUSKESMAS</div>' +
            '<div>' + escapeHtml(skState.judul || '(Tanpa Judul)') + '</div>' +
            '<div class="doc-sum-meta">No: ' + escapeHtml(nomorSK) +
            ' &bull; Menimbang: ' + (skState.menimbang || []).length +
            ' &bull; Mengingat: ' + (skState.mengingat || []).length +
            ' &bull; Diktum: ' + (skState.diktum || []).length +
            ' &bull; Lampiran: ' + (skState.lampirans || []).length + '</div>';
    } else {
        var bk = getActiveBook();
        var nomorBk = (bk.nomorLengkap || '').trim() || assembleNomor(bk.kodeDepan, bk.noUrut, bk.kodeUnit, bk.tahun);
        var subCount = 0;
        for (var i = 0; i < (bk.chapters || []).length; i++) {
            subCount += (bk.chapters[i].subs || []).length;
        }
        box.innerHTML =
            '<div class="doc-sum-title"><i class="fa-solid ' + (currentDocMode === 'panduan' ? 'fa-book-open' : 'fa-book') + '"></i> Dokumen Aktif: ' + escapeHtml(bk.docKind) + '</div>' +
            '<div>' + escapeHtml(bk.judul || '(Tanpa Judul)') + '</div>' +
            '<div class="doc-sum-meta">No: ' + escapeHtml(nomorBk) +
            ' &bull; BAB: ' + (bk.chapters || []).length +
            ' &bull; Sub-BAB: ' + subCount +
            ' &bull; Lampiran: ' + (bk.lampirans || []).length + '</div>';
    }
}

function setAIStatus(type, msg) {
    var box = document.getElementById('aiStatusBox');
    if (!box) return;
    if (!msg) {
        box.style.display = 'none';
        box.textContent = '';
        return;
    }
    var iconHtml = '';
    if (type === 'loading') iconHtml = '<i class="fa-solid fa-spinner fa-spin"></i> ';
    else if (type === 'success') iconHtml = '<i class="fa-solid fa-circle-check"></i> ';
    else if (type === 'error') iconHtml = '<i class="fa-solid fa-triangle-exclamation"></i> ';
    else iconHtml = '<i class="fa-solid fa-circle-info"></i> ';

    box.className = 'ai-status-box is-' + (type || 'info');
    box.innerHTML = iconHtml + escapeHtml(msg);
    box.style.display = 'block';
}

function updateAIQuotaBadge(rl) {
    var badge = document.getElementById('aiQuotaBadge');
    if (!badge || !rl) return;
    if (typeof rl.remainingDay === 'number' && typeof rl.limitDay === 'number') {
        badge.textContent = 'Kuota: ' + rl.remainingDay + '/' + rl.limitDay;
        badge.title = 'Sisa menit ini: ' + rl.remainingMin + '/' + rl.limitMin +
            ' | Sisa hari ini (perangkat): ' + rl.remainingDay + '/' + rl.limitDay +
            ' | Sisa global harian: ' + rl.remainingGlobalDay + '/' + rl.limitGlobalDay;
    }
}

function setAIBusyState(isBusy) {
    aiBusy = !!isBusy;
    var ids = ['btnAIGenerateFull', 'btnAIRevise'];
    for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (el) el.disabled = aiBusy;
    }
}

function inferRefMimeType(file) {
    if (file.type) {
        if (file.type === 'application/vnd.ms-excel' && /\.csv$/i.test(file.name)) return 'text/csv';
        return file.type;
    }
    var name = (file.name || '').toLowerCase();
    if (name.endsWith('.pdf')) return 'application/pdf';
    if (name.endsWith('.csv')) return 'text/csv';
    if (name.endsWith('.md')) return 'text/markdown';
    if (name.endsWith('.txt')) return 'text/plain';
    if (name.endsWith('.png')) return 'image/png';
    if (name.endsWith('.jpg') || name.endsWith('.jpeg')) return 'image/jpeg';
    if (name.endsWith('.webp')) return 'image/webp';
    return 'text/plain';
}

function processAIRefFile(file) {
    if (!file) return;
    if (file.size > AI_MAX_REF_BYTES) {
        setAIStatus('error', 'Ukuran berkas melebihi batas maksimal 4 MB. Silakan pilih berkas yang lebih kecil.');
        return;
    }
    var mime = inferRefMimeType(file);
    var reader = new FileReader();
    reader.onload = function (e) {
        var result = String(e.target.result || '');
        var commaIdx = result.indexOf(',');
        var b64 = commaIdx >= 0 ? result.slice(commaIdx + 1) : '';
        aiRefFileState = {
            name: file.name,
            size: file.size,
            mimeType: mime,
            data: b64
        };
        var placeholder = document.getElementById('aiDropzonePlaceholder');
        var chip = document.getElementById('aiRefFileChip');
        var infoEl = document.getElementById('aiRefFileInfo');
        var kb = (file.size / 1024).toFixed(1);
        if (infoEl) infoEl.textContent = file.name + ' (' + kb + ' KB)';
        if (placeholder) placeholder.style.display = 'none';
        if (chip) chip.style.display = 'flex';
        setAIStatus('info', 'Berkas referensi "' + file.name + '" siap digunakan AI.');
    };
    reader.readAsDataURL(file);
}

function handleAIRefFileUpload(event) {
    var file = event.target.files && event.target.files[0];
    if (file) processAIRefFile(file);
}

function handleAIDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    var dz = document.getElementById('aiDropzone');
    if (dz) dz.classList.add('is-dragover');
}

function handleAIDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    var dz = document.getElementById('aiDropzone');
    if (dz) dz.classList.remove('is-dragover');
}

function handleAIDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    var dz = document.getElementById('aiDropzone');
    if (dz) dz.classList.remove('is-dragover');
    var file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) processAIRefFile(file);
}

function clearAIRefFile() {
    aiRefFileState = null;
    var inp = document.getElementById('inpAIRefFile');
    var placeholder = document.getElementById('aiDropzonePlaceholder');
    var chip = document.getElementById('aiRefFileChip');
    if (inp) inp.value = '';
    if (placeholder) placeholder.style.display = 'flex';
    if (chip) chip.style.display = 'none';
}

async function callGeminiWorker(systemInstruction, prompt, expectJson) {
    var payload = {
        prompt: prompt,
        systemInstruction: systemInstruction,
        expectJson: expectJson !== false,
        temperature: 0.25
    };
    if (aiRefFileState && aiRefFileState.data) {
        payload.fileData = {
            mimeType: aiRefFileState.mimeType,
            data: aiRefFileState.data
        };
    }

    var resp = await fetch(AI_WORKER_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-App-Token': AI_ACCESS_TOKEN
        },
        body: JSON.stringify(payload)
    });

    var data = await resp.json().catch(function () { return {}; });
    if (data.rateLimit) updateAIQuotaBadge(data.rateLimit);

    if (!resp.ok || !data.ok) {
        throw new Error(data.error || ('Gagal menghubungi layanan AI (HTTP ' + resp.status + ').'));
    }
    return data;
}

// Auto-unwrap jika AI membungkus objek JSON dalam key pembungkus (data / dokumen / revisi / result / patch)
function unwrapAIObject(obj) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj;
    var knownDirectKeys = [
        'judul', 'subjudul', 'kataPengantar', 'menimbang', 'mengingat', 'memperhatikan',
        'diktum', 'tembusan', 'chapters', 'lampirans', 'updateChapters', 'updateSubs',
        'addChapters', 'updateLampirans', 'addLampirans', 'updateMenimbang', 'updateMengingat',
        'updateDiktum', 'removeChapterIndices'
    ];
    for (var i = 0; i < knownDirectKeys.length; i++) {
        if (obj[knownDirectKeys[i]] !== undefined) return obj;
    }
    var wrapperKeys = ['dokumen', 'document', 'revisi', 'revision', 'patch', 'data', 'result', 'hasil', 'sk', 'pedoman', 'panduan'];
    for (var w = 0; w < wrapperKeys.length; w++) {
        var inner = obj[wrapperKeys[w]];
        if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
            return unwrapAIObject(inner);
        }
    }
    return obj;
}

function parseAIJson(rawText, finishReason) {
    var s = String(rawText || '').trim();
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    try {
        return unwrapAIObject(JSON.parse(s));
    } catch (e1) {
        var firstObj = s.indexOf('{');
        var lastObj = s.lastIndexOf('}');
        if (firstObj !== -1 && lastObj > firstObj) {
            try {
                return unwrapAIObject(JSON.parse(s.slice(firstObj, lastObj + 1)));
            } catch (e2) {}
        }
        if (finishReason === 'MAX_TOKENS') {
            throw new Error('Respons AI terpotong karena dokumen terlalu panjang. Sebutkan bagian/BAB spesifik yang ingin direvisi.');
        }
        throw new Error('Keluaran AI tidak berformat JSON yang valid. Silakan coba klik ulang.');
    }
}

// ==========================================================================
// PEMBERSIH TEKS POLOS & PENGUNCIAN FORMAT NASKAH (AI HANYA MENGUBAH ISI)
// ==========================================================================

function stripHtmlAndMarkdown(str) {
    return String(str === undefined || str === null ? '' : str)
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(?:p|div|li|tr|h[1-6])>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/__(.*?)__/g, '$1')
        .replace(/^\s*#+\s*/gm, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function cleanSKJudul(raw) {
    var s = stripHtmlAndMarkdown(raw).toUpperCase();
    s = s.replace(/^KEPUTUSAN\s+KEPALA\s+.*?\s+TENTANG\s+/i, '');
    s = s.replace(/^TENTANG\s+/i, '');
    s = s.replace(/\.+$/, '').trim();
    return s;
}

function cleanSKMenimbangItem(raw) {
    var s = stripHtmlAndMarkdown(raw);
    s = s.replace(/^(?:huruf\s+)?(?:[a-z]|[0-9]+)[.)]\s*/i, '').trim();
    if (!s) return '';
    if (!/^bahwa\b/i.test(s)) {
        s = 'bahwa ' + s.charAt(0).toLowerCase() + s.slice(1);
    } else {
        s = 'bahwa' + s.slice(5);
    }
    s = s.replace(/[.;:\s]+$/, '') + ';';
    return s;
}

function cleanSKListSemicolon(raw) {
    var s = stripHtmlAndMarkdown(raw);
    s = s.replace(/^(?:\d+|[a-zA-Z])[.)]\s*/, '').trim();
    if (!s) return '';
    s = s.replace(/[.;:\s]+$/, '') + ';';
    return s;
}

function cleanSKDiktumItem(raw) {
    var s = stripHtmlAndMarkdown(raw);
    s = s.replace(/^(?:DIKTUM\s+)?(?:KESATU|KEDUA|KETIGA|KEEMPAT|KELIMA|KEENAM|KETUJUH|KEDELAPAN|KESEMBILAN|KESEPULUH|KESEBELAS|KEDUABELAS|KETIGABELAS|KEEMPATBELAS|KELIMABELAS|KEENAMBELAS|KETUJUHBELAS|KEDELAPANBELAS|KESEMBILANBELAS|KEDUAPULUH|KE-\d+)\s*[:\-]?\s*/i, '');
    s = s.replace(/^\d+[.)]\s*/, '').trim();
    if (!s) return '';
    if (!/[.!?]$/.test(s)) s += '.';
    return s;
}

function cleanSKTembusanItem(raw) {
    var s = stripHtmlAndMarkdown(raw);
    s = s.replace(/^\d+[.)]\s*/, '').trim();
    return s;
}

function cleanLampiranJudul(raw) {
    var s = stripHtmlAndMarkdown(raw).toUpperCase();
    s = s.replace(/^LAMPIRAN(?:\s+[IVXLCDM]+|\s+\d+)?\s*[:\-]?\s*/i, '').trim();
    return s;
}

function cleanChapterJudul(raw) {
    var s = stripHtmlAndMarkdown(raw).toUpperCase();
    s = s.replace(/^BAB\s+[IVXLCDM0-9]+\s*[:\-]?\s*/i, '').trim();
    return s;
}

function cleanSubChapterJudul(raw) {
    var s = stripHtmlAndMarkdown(raw);
    s = s.replace(/^(?:[A-Z]\.|[0-9]+(?:\.[0-9]+)*\.?)\s+/, '').trim();
    return s;
}

function sanitizeTablesFromAI(rawTables) {
    if (!Array.isArray(rawTables)) return [];
    var out = [];
    for (var i = 0; i < rawTables.length; i++) {
        var t = rawTables[i];
        if (!t || !Array.isArray(t.cols) || t.cols.length === 0) continue;
        var cols = t.cols.map(function (c) { return stripHtmlAndMarkdown(c); }).filter(Boolean);
        if (cols.length === 0) continue;
        var rows = [];
        if (Array.isArray(t.rows)) {
            for (var r = 0; r < t.rows.length; r++) {
                if (!Array.isArray(t.rows[r])) continue;
                var rowFixed = [];
                for (var c = 0; c < cols.length; c++) {
                    rowFixed.push(t.rows[r][c] !== undefined && t.rows[r][c] !== null ? stripHtmlAndMarkdown(t.rows[r][c]) : '');
                }
                rows.push(rowFixed);
            }
        }
        out.push({
            judul: stripHtmlAndMarkdown(t.judul || ''),
            cols: cols,
            rows: rows
        });
    }
    return out;
}

// Terapkan hasil BUAT BARU SK (orientasi default portrait, tata letak & identitas tidak disentuh)
function applyNewSKJsonToState(parsed) {
    if (!parsed || typeof parsed !== 'object') {
        throw new Error('Struktur JSON SK tidak sesuai format.');
    }
    if (parsed.judul) {
        var cleanedJudul = cleanSKJudul(parsed.judul);
        if (cleanedJudul) skState.judul = cleanedJudul;
    }
    if (Array.isArray(parsed.menimbang)) {
        var mList = parsed.menimbang.map(cleanSKMenimbangItem).filter(Boolean);
        if (mList.length > 0) skState.menimbang = mList;
    }
    if (Array.isArray(parsed.mengingat)) {
        var gList = parsed.mengingat.map(cleanSKListSemicolon).filter(Boolean);
        if (gList.length > 0) skState.mengingat = gList;
    }
    if (Array.isArray(parsed.memperhatikan)) {
        skState.memperhatikan = parsed.memperhatikan.map(cleanSKListSemicolon).filter(Boolean);
    }
    if (Array.isArray(parsed.diktum)) {
        var dList = parsed.diktum.map(cleanSKDiktumItem).filter(Boolean);
        if (dList.length > 0) skState.diktum = dList;
    }
    if (Array.isArray(parsed.tembusan)) {
        skState.tembusan = parsed.tembusan.map(cleanSKTembusanItem).filter(Boolean);
    }
    if (Array.isArray(parsed.lampirans)) {
        skState.lampirans = parsed.lampirans.map(function (lp) {
            return {
                judul: cleanLampiranJudul(lp.judul || ''),
                intro: stripHtmlAndMarkdown(lp.intro || ''),
                orientation: 'portrait', // AI tidak mengubah orientasi; pengguna atur manual bila perlu
                tables: sanitizeTablesFromAI(lp.tables),
                outro: stripHtmlAndMarkdown(lp.outro || '')
            };
        });
    }
}

// Terapkan hasil BUAT BARU Pedoman/Panduan dengan penguncian sistematika BAB baku
function applyNewBookJsonToState(bk, parsed, docTypeKey) {
    if (!parsed || typeof parsed !== 'object') {
        throw new Error('Struktur JSON dokumen tidak sesuai format.');
    }
    if (parsed.judul) {
        var cleanJ = stripHtmlAndMarkdown(parsed.judul).toUpperCase();
        if (cleanJ) bk.judul = cleanJ;
    }
    if (parsed.subjudul !== undefined) {
        bk.subjudul = stripHtmlAndMarkdown(parsed.subjudul || '');
    }
    if (parsed.kataPengantar) {
        bk.kataPengantar = stripHtmlAndMarkdown(parsed.kataPengantar);
    }

    var stdTitles = STANDARD_BOOK_SYSTEMATICS[docTypeKey] || null;
    if (Array.isArray(parsed.chapters) && parsed.chapters.length > 0) {
        var rawChapters = parsed.chapters.filter(function (c) { return c && typeof c === 'object'; });
        var finalChapters = [];

        if (stdTitles && stdTitles.length > 0) {
            // Kunci jumlah & urutan judul BAB baku sesuai sistematika Kemenkes RI
            for (var si = 0; si < stdTitles.length; si++) {
                var stdTitle = stdTitles[si];
                var matched = rawChapters[si] || null;
                // Cari kecocokan judul bila AI menggeser urutan
                if (!matched || cleanChapterJudul(matched.judul || '').indexOf(stdTitle.split(' ')[0]) === -1) {
                    for (var rj = 0; rj < rawChapters.length; rj++) {
                        if (cleanChapterJudul(rawChapters[rj].judul || '') === stdTitle) {
                            matched = rawChapters[rj];
                            break;
                        }
                    }
                }
                var subs = [];
                if (matched && Array.isArray(matched.subs)) {
                    for (var s = 0; s < matched.subs.length; s++) {
                        var sb = matched.subs[s];
                        if (!sb || typeof sb !== 'object') continue;
                        subs.push({
                            judul: cleanSubChapterJudul(sb.judul || 'Sub-BAB'),
                            isi: stripHtmlAndMarkdown(sb.isi || ''),
                            orientation: 'inherit',
                            tables: sanitizeTablesFromAI(sb.tables)
                        });
                    }
                }
                finalChapters.push({
                    judul: stdTitle,
                    intro: matched ? stripHtmlAndMarkdown(matched.intro || '') : '',
                    orientation: 'portrait',
                    subs: subs
                });
            }
        } else {
            for (var i = 0; i < rawChapters.length; i++) {
                var ch = rawChapters[i];
                var subs2 = [];
                if (Array.isArray(ch.subs)) {
                    for (var s2 = 0; s2 < ch.subs.length; s2++) {
                        var sb2 = ch.subs[s2];
                        if (!sb2 || typeof sb2 !== 'object') continue;
                        subs2.push({
                            judul: cleanSubChapterJudul(sb2.judul || 'Sub-BAB'),
                            isi: stripHtmlAndMarkdown(sb2.isi || ''),
                            orientation: 'inherit',
                            tables: sanitizeTablesFromAI(sb2.tables)
                        });
                    }
                }
                finalChapters.push({
                    judul: cleanChapterJudul(ch.judul || ('BAB ' + getRoman(i))),
                    intro: stripHtmlAndMarkdown(ch.intro || ''),
                    orientation: 'portrait',
                    subs: subs2
                });
            }
        }

        if (finalChapters.length > 0) bk.chapters = finalChapters;
    }

    if (Array.isArray(parsed.lampirans)) {
        bk.lampirans = parsed.lampirans.map(function (lp, idx) {
            return {
                judul: cleanLampiranJudul(lp.judul || ('LAMPIRAN ' + (idx + 1))),
                intro: stripHtmlAndMarkdown(lp.intro || ''),
                orientation: 'portrait',
                tables: sanitizeTablesFromAI(lp.tables),
                outro: stripHtmlAndMarkdown(lp.outro || '')
            };
        });
    }
}

// Terapkan PATCH REVISI pada SK (mengubah HANYA isi yang diminta, mempertahankan orientasi & tata letak)
function applySKRevisionPatch(patch) {
    var changed = [];
    if (!patch || typeof patch !== 'object') return changed;

    if (typeof patch.judul === 'string' && patch.judul.trim()) {
        var newJ = cleanSKJudul(patch.judul);
        if (newJ && newJ !== skState.judul) {
            skState.judul = newJ;
            changed.push('Judul SK');
        }
    }

    if (Array.isArray(patch.menimbang) && patch.menimbang.length > 0) {
        var mList = patch.menimbang.map(cleanSKMenimbangItem).filter(Boolean);
        if (mList.length > 0 && JSON.stringify(mList) !== JSON.stringify(skState.menimbang)) {
            skState.menimbang = mList;
            changed.push('Menimbang');
        }
    }
    if (Array.isArray(patch.updateMenimbang)) {
        for (var um = 0; um < patch.updateMenimbang.length; um++) {
            var itemM = patch.updateMenimbang[um];
            if (!itemM || typeof itemM.index !== 'number') continue;
            var txtM = cleanSKMenimbangItem(itemM.text || itemM.isi || '');
            if (txtM && itemM.index >= 0 && itemM.index < skState.menimbang.length && skState.menimbang[itemM.index] !== txtM) {
                skState.menimbang[itemM.index] = txtM;
                changed.push('Menimbang (' + getAlphaLabel(itemM.index) + ')');
            }
        }
    }

    if (Array.isArray(patch.mengingat) && patch.mengingat.length > 0) {
        var gList = patch.mengingat.map(cleanSKListSemicolon).filter(Boolean);
        if (gList.length > 0 && JSON.stringify(gList) !== JSON.stringify(skState.mengingat)) {
            skState.mengingat = gList;
            changed.push('Mengingat');
        }
    }
    if (Array.isArray(patch.updateMengingat)) {
        for (var ug = 0; ug < patch.updateMengingat.length; ug++) {
            var itemG = patch.updateMengingat[ug];
            if (!itemG || typeof itemG.index !== 'number') continue;
            var txtG = cleanSKListSemicolon(itemG.text || itemG.isi || '');
            if (txtG && itemG.index >= 0 && itemG.index < skState.mengingat.length && skState.mengingat[itemG.index] !== txtG) {
                skState.mengingat[itemG.index] = txtG;
                changed.push('Mengingat (' + (itemG.index + 1) + ')');
            }
        }
    }

    if (Array.isArray(patch.memperhatikan)) {
        var mpList = patch.memperhatikan.map(cleanSKListSemicolon).filter(Boolean);
        if (JSON.stringify(mpList) !== JSON.stringify(skState.memperhatikan)) {
            skState.memperhatikan = mpList;
            changed.push('Memperhatikan');
        }
    }

    if (Array.isArray(patch.diktum) && patch.diktum.length > 0) {
        var dList = patch.diktum.map(cleanSKDiktumItem).filter(Boolean);
        if (dList.length > 0 && JSON.stringify(dList) !== JSON.stringify(skState.diktum)) {
            skState.diktum = dList;
            changed.push('Diktum');
        }
    }
    if (Array.isArray(patch.updateDiktum)) {
        for (var ud = 0; ud < patch.updateDiktum.length; ud++) {
            var itemD = patch.updateDiktum[ud];
            if (!itemD || typeof itemD.index !== 'number') continue;
            var txtD = cleanSKDiktumItem(itemD.text || itemD.isi || '');
            if (txtD && itemD.index >= 0 && itemD.index < skState.diktum.length && skState.diktum[itemD.index] !== txtD) {
                skState.diktum[itemD.index] = txtD;
                changed.push('Diktum ' + getDiktumLabel(itemD.index));
            }
        }
    }

    if (Array.isArray(patch.tembusan)) {
        var tList = patch.tembusan.map(cleanSKTembusanItem).filter(Boolean);
        if (JSON.stringify(tList) !== JSON.stringify(skState.tembusan)) {
            skState.tembusan = tList;
            changed.push('Tembusan');
        }
    }

    // Pembaruan lampiran per-indeks (mempertahankan orientasi halaman yang sudah ada)
    if (Array.isArray(patch.updateLampirans)) {
        for (var ul = 0; ul < patch.updateLampirans.length; ul++) {
            var lpPatch = patch.updateLampirans[ul];
            if (!lpPatch || typeof lpPatch.index !== 'number') continue;
            var targetLp = skState.lampirans[lpPatch.index];
            if (!targetLp) continue;
            var lpBefore = JSON.stringify(targetLp);
            if (lpPatch.judul !== undefined) targetLp.judul = cleanLampiranJudul(lpPatch.judul);
            if (lpPatch.intro !== undefined) targetLp.intro = stripHtmlAndMarkdown(lpPatch.intro);
            if (lpPatch.outro !== undefined) targetLp.outro = stripHtmlAndMarkdown(lpPatch.outro);
            if (Array.isArray(lpPatch.tables)) targetLp.tables = sanitizeTablesFromAI(lpPatch.tables);
            if (JSON.stringify(targetLp) !== lpBefore) {
                changed.push('Lampiran ' + getRoman(lpPatch.index));
            }
        }
    }

    if (Array.isArray(patch.addLampirans) && patch.addLampirans.length > 0) {
        for (var al = 0; al < patch.addLampirans.length; al++) {
            var newLp = patch.addLampirans[al];
            if (!newLp || typeof newLp !== 'object') continue;
            skState.lampirans.push({
                judul: cleanLampiranJudul(newLp.judul || 'LAMPIRAN TAMBAHAN'),
                intro: stripHtmlAndMarkdown(newLp.intro || ''),
                orientation: 'portrait',
                tables: sanitizeTablesFromAI(newLp.tables),
                outro: stripHtmlAndMarkdown(newLp.outro || '')
            });
            changed.push('Tambah Lampiran ' + getRoman(skState.lampirans.length - 1));
        }
    }

    // Fallback jika AI mengembalikan array penuh "lampirans" (tetap pertahankan orientasi lama!)
    if (Array.isArray(patch.lampirans)) {
        var oldLamps = skState.lampirans || [];
        var mappedLamps = patch.lampirans.map(function (lp, idx) {
            var keepOrient = (oldLamps[idx] && oldLamps[idx].orientation) ? oldLamps[idx].orientation : 'portrait';
            return {
                judul: cleanLampiranJudul(lp.judul || ''),
                intro: stripHtmlAndMarkdown(lp.intro || ''),
                orientation: keepOrient,
                tables: sanitizeTablesFromAI(lp.tables),
                outro: stripHtmlAndMarkdown(lp.outro || '')
            };
        });
        if (JSON.stringify(mappedLamps) !== JSON.stringify(oldLamps)) {
            skState.lampirans = mappedLamps;
            changed.push('Lampiran SK');
        }
    }

    return changed;
}

// Terapkan PATCH REVISI pada Pedoman/Panduan (mengubah HANYA isi yang diminta, mempertahankan orientasi & sistematika)
function applyBookRevisionPatch(bk, patch) {
    var changed = [];
    if (!patch || typeof patch !== 'object') return changed;

    if (typeof patch.judul === 'string' && patch.judul.trim()) {
        var newJ = stripHtmlAndMarkdown(patch.judul).toUpperCase();
        if (newJ && newJ !== bk.judul) {
            bk.judul = newJ;
            changed.push('Judul Dokumen');
        }
    }

    if (typeof patch.subjudul === 'string') {
        var newSubJ = stripHtmlAndMarkdown(patch.subjudul);
        if (newSubJ !== bk.subjudul) {
            bk.subjudul = newSubJ;
            changed.push('Subjudul');
        }
    }

    if (typeof patch.kataPengantar === 'string' && patch.kataPengantar.trim()) {
        var newKP = stripHtmlAndMarkdown(patch.kataPengantar);
        if (newKP && newKP !== bk.kataPengantar) {
            bk.kataPengantar = newKP;
            changed.push('Kata Pengantar');
        }
    }

    // 1. Patch spesifik per Sub-BAB (paling cepat & aman untuk dokumen panjang)
    if (Array.isArray(patch.updateSubs)) {
        for (var us = 0; us < patch.updateSubs.length; us++) {
            var sp = patch.updateSubs[us];
            if (!sp || typeof sp.chapterIndex !== 'number') continue;
            var chTarget = bk.chapters[sp.chapterIndex];
            if (!chTarget) continue;
            if (!chTarget.subs) chTarget.subs = [];

            var subIdx = (typeof sp.subIndex === 'number') ? sp.subIndex : -1;
            if (subIdx >= 0 && subIdx < chTarget.subs.length) {
                var sbObj = chTarget.subs[subIdx];
                var sbBefore = JSON.stringify(sbObj);
                if (sp.judul !== undefined) sbObj.judul = cleanSubChapterJudul(sp.judul);
                if (sp.isi !== undefined) sbObj.isi = stripHtmlAndMarkdown(sp.isi);
                if (Array.isArray(sp.tables)) sbObj.tables = sanitizeTablesFromAI(sp.tables);
                if (JSON.stringify(sbObj) !== sbBefore) {
                    changed.push('BAB ' + getRoman(sp.chapterIndex) + ' Sub-BAB ' + String.fromCharCode(65 + (subIdx % 26)));
                }
            } else if (sp.judul || sp.isi) {
                chTarget.subs.push({
                    judul: cleanSubChapterJudul(sp.judul || 'Sub-BAB Baru'),
                    isi: stripHtmlAndMarkdown(sp.isi || ''),
                    orientation: 'inherit',
                    tables: sanitizeTablesFromAI(sp.tables)
                });
                changed.push('Tambah Sub-BAB di BAB ' + getRoman(sp.chapterIndex));
            }
        }
    }

    // 2. Patch spesifik per BAB (mempertahankan orientasi BAB & Sub-BAB yang sudah ada)
    if (Array.isArray(patch.updateChapters)) {
        for (var uc = 0; uc < patch.updateChapters.length; uc++) {
            var cp = patch.updateChapters[uc];
            if (!cp || typeof cp.index !== 'number') continue;
            var chObj = bk.chapters[cp.index];
            if (!chObj) continue;
            var chBefore = JSON.stringify(chObj);

            if (cp.judul !== undefined && String(cp.judul).trim()) {
                chObj.judul = cleanChapterJudul(cp.judul);
            }
            if (cp.intro !== undefined) {
                chObj.intro = stripHtmlAndMarkdown(cp.intro);
            }
            if (Array.isArray(cp.subs)) {
                var oldSubs = chObj.subs || [];
                chObj.subs = cp.subs.filter(function (x) { return x && typeof x === 'object'; }).map(function (sb, sIdx) {
                    var keepSubOrient = (oldSubs[sIdx] && oldSubs[sIdx].orientation) ? oldSubs[sIdx].orientation : 'inherit';
                    return {
                        judul: cleanSubChapterJudul(sb.judul || 'Sub-BAB'),
                        isi: stripHtmlAndMarkdown(sb.isi || ''),
                        orientation: keepSubOrient,
                        tables: sanitizeTablesFromAI(sb.tables)
                    };
                });
            }
            if (JSON.stringify(chObj) !== chBefore) {
                changed.push('BAB ' + getRoman(cp.index) + ' (' + chObj.judul + ')');
            }
        }
    }

    // 3. Fallback jika AI mengembalikan seluruh array "chapters" (tetap kunci orientasi lama!)
    if (Array.isArray(patch.chapters) && patch.chapters.length > 0) {
        var oldChaps = bk.chapters || [];
        var mappedChaps = patch.chapters.filter(function (x) { return x && typeof x === 'object'; }).map(function (ch, idx) {
            var oldCh = oldChaps[idx] || {};
            var oldSubsList = oldCh.subs || [];
            var newSubs = Array.isArray(ch.subs) ? ch.subs.filter(function (x) { return x && typeof x === 'object'; }).map(function (sb, sIdx) {
                var keepSO = (oldSubsList[sIdx] && oldSubsList[sIdx].orientation) ? oldSubsList[sIdx].orientation : 'inherit';
                return {
                    judul: cleanSubChapterJudul(sb.judul || 'Sub-BAB'),
                    isi: stripHtmlAndMarkdown(sb.isi || ''),
                    orientation: keepSO,
                    tables: sanitizeTablesFromAI(sb.tables)
                };
            }) : [];
            return {
                judul: cleanChapterJudul(ch.judul || oldCh.judul || ('BAB ' + getRoman(idx))),
                intro: stripHtmlAndMarkdown(ch.intro || ''),
                orientation: oldCh.orientation || 'portrait',
                subs: newSubs
            };
        });
        if (mappedChaps.length > 0 && JSON.stringify(mappedChaps) !== JSON.stringify(oldChaps)) {
            bk.chapters = mappedChaps;
            changed.push('Isi BAB & Sub-BAB');
        }
    }

    // 4. Patch Lampiran per-indeks / Tambah Lampiran / Fallback array penuh
    if (Array.isArray(patch.updateLampirans)) {
        for (var ul = 0; ul < patch.updateLampirans.length; ul++) {
            var lpPatch = patch.updateLampirans[ul];
            if (!lpPatch || typeof lpPatch.index !== 'number') continue;
            var targetLp = bk.lampirans[lpPatch.index];
            if (!targetLp) continue;
            var lpBefore = JSON.stringify(targetLp);
            if (lpPatch.judul !== undefined) targetLp.judul = cleanLampiranJudul(lpPatch.judul);
            if (lpPatch.intro !== undefined) targetLp.intro = stripHtmlAndMarkdown(lpPatch.intro);
            if (lpPatch.outro !== undefined) targetLp.outro = stripHtmlAndMarkdown(lpPatch.outro);
            if (Array.isArray(lpPatch.tables)) targetLp.tables = sanitizeTablesFromAI(lpPatch.tables);
            if (JSON.stringify(targetLp) !== lpBefore) {
                changed.push('Lampiran ' + getRoman(lpPatch.index));
            }
        }
    }

    if (Array.isArray(patch.addLampirans) && patch.addLampirans.length > 0) {
        if (!bk.lampirans) bk.lampirans = [];
        for (var al = 0; al < patch.addLampirans.length; al++) {
            var newLp = patch.addLampirans[al];
            if (!newLp || typeof newLp !== 'object') continue;
            bk.lampirans.push({
                judul: cleanLampiranJudul(newLp.judul || 'LAMPIRAN TAMBAHAN'),
                intro: stripHtmlAndMarkdown(newLp.intro || ''),
                orientation: 'portrait',
                tables: sanitizeTablesFromAI(newLp.tables),
                outro: stripHtmlAndMarkdown(newLp.outro || '')
            });
            changed.push('Tambah Lampiran ' + getRoman(bk.lampirans.length - 1));
        }
    }

    if (Array.isArray(patch.lampirans)) {
        var oldBL = bk.lampirans || [];
        var mappedBL = patch.lampirans.map(function (lp, idx) {
            var keepO = (oldBL[idx] && oldBL[idx].orientation) ? oldBL[idx].orientation : 'portrait';
            return {
                judul: cleanLampiranJudul(lp.judul || ('LAMPIRAN ' + (idx + 1))),
                intro: stripHtmlAndMarkdown(lp.intro || ''),
                orientation: keepO,
                tables: sanitizeTablesFromAI(lp.tables),
                outro: stripHtmlAndMarkdown(lp.outro || '')
            };
        });
        if (JSON.stringify(mappedBL) !== JSON.stringify(oldBL)) {
            bk.lampirans = mappedBL;
            changed.push('Lampiran Dokumen');
        }
    }

    return changed;
}

function buildPuskesmasSystemPrompt() {
    var id = getIdentityData();
    return 'Anda adalah konsultan ahli penyusunan dokumen akreditasi Puskesmas dan Integrasi Layanan Primer (ILP) Indonesia untuk ' +
        id.puskesmas + ', ' + id.dinas + ', ' + id.pemda + '. ' +
        'TUGAS ANDA HANYA MENYUSUN/MEREVISI ISI TEKS DAN TABEL DALAM FORMAT JSON POLOS. ' +
        'DILARANG KERAS menyertakan tag HTML, atribut style/CSS, warna latar belakang, markdown (**, ##, *), atau properti tata letak halaman. ' +
        'Gunakan Bahasa Indonesia dinas/akademik yang formal, operasional, tidak hiperbolis, dan mengacu pada regulasi aktif terbaru ' +
        '(UU No. 17/2023 tentang Kesehatan, PP No. 28/2024, Permenkes No. 19/2024 tentang Penyelenggaraan Puskesmas / 5 Klaster ILP, ' +
        'Permenkes No. 34/2022 tentang Akreditasi Puskesmas, Permenkes No. 30/2022 tentang INM, Permenkes No. 24/2022 tentang RME, ' +
        'Permenkes No. 11/2017 tentang Keselamatan Pasien, Permenkes No. 27/2017 tentang PPI, Kepmenkes No. HK.01.07/MENKES/165/2023, dan Kepmenkes No. HK.01.07/MENKES/2015/2023). ' +
        'WAJIB mengembalikan HANYA 1 objek JSON valid tanpa teks pembuka atau penutup.';
}

var SK_CREATE_RULES =
    'ATURAN KETAT ISI SK KEPALA PUSKESMAS (UU 12/2011 & Permendagri 1/2023):\n' +
    '1. "judul": huruf kapital semua, HANYA isi judul setelah kata TENTANG (JANGAN tulis "KEPUTUSAN KEPALA..." atau "TENTANG").\n' +
    '2. "menimbang": array minimal 3 string (unsur filosofis, sosiologis, yuridis). TANPA huruf "a."/"b." di depan. Tiap item diawali "bahwa " (huruf kecil) dan diakhiri ";".\n' +
    '3. "mengingat": array 6-10 regulasi aktif terbaru berurutan hierarkis (UU -> PP -> Permenkes -> Kepmenkes). TANPA angka "1."/"2." di depan. Diakhiri ";".\n' +
    '4. "memperhatikan": array 0-2 dasar faktual operasional tanpa angka di depan, diakhiri ";".\n' +
    '5. "diktum": array 4-7 ketetapan lengkap (KESATU s.d. penutup berlaku & perbaikan kekeliruan). TANPA label "KESATU:"/"KEDUA:" di dalam teks. Diakhiri ".".\n' +
    '6. "tembusan": array kosong [] kecuali diminta khusus.\n' +
    '7. "lampirans": array 1-3 lampiran operasional. "judul" TANPA awalan "LAMPIRAN I". Setiap tabel wajib memiliki "judul", array "cols", dan array 2D "rows" yang jumlah sel tiap baris SAMA dengan panjang "cols".\n' +
    'SKEMA JSON WAJIB:\n' +
    '{"judul":"...","menimbang":["bahwa ...;"],"mengingat":["Undang-Undang ...;"],"memperhatikan":["...;"],"diktum":["Menetapkan ..."],"tembusan":[],"lampirans":[{"judul":"...","intro":"...","tables":[{"judul":"...","cols":["No","..."],"rows":[["1","..."]]}],"outro":"..."}]}';

var BOOK_CREATE_RULES =
    'ATURAN KETAT ISI PEDOMAN / PANDUAN AKREDITASI PUSKESMAS:\n' +
    '1. "judul": huruf kapital semua.\n' +
    '2. "subjudul": keterangan klaster/unit singkat.\n' +
    '3. "kataPengantar": 2-3 paragraf dipisahkan "\\n\\n" (tanpa judul KATA PENGANTAR & tanpa tanda tangan).\n' +
    '4. "chapters": array BAB berurutan persis sesuai daftar BAB baku yang diminta. "judul" BAB TANPA awalan "BAB I". "judul" Sub-BAB TANPA awalan "A."/"1.". Isi teks polos (boleh daftar bernomor "1. ", "a. " dipisahkan "\\n").\n' +
    '5. "tables": setiap tabel memuat "judul", array "cols", dan array 2D "rows" dengan jumlah kolom tiap baris SAMA PERSIS dengan panjang "cols".\n' +
    '6. "lampirans": array 1-3 lampiran operasional, "judul" TANPA awalan "LAMPIRAN I".\n' +
    'SKEMA JSON WAJIB:\n' +
    '{"judul":"...","subjudul":"...","kataPengantar":"...","chapters":[{"judul":"...","intro":"...","subs":[{"judul":"...","isi":"...","tables":[{"judul":"...","cols":["No","..."],"rows":[["1","..."]]}]}]}],"lampirans":[{"judul":"...","intro":"...","tables":[{"judul":"...","cols":["No","..."],"rows":[["1","..."]]}],"outro":"..."}]}';

// TAB 1: BUAT DOKUMEN BARU
async function aiGenerateFullDocument() {
    if (aiBusy) return;
    var docType = (document.getElementById('aiCreateDocType').value || 'sk');
    var titleInput = (document.getElementById('aiCreateTitle').value || '').trim();
    var extra = (document.getElementById('aiCreatePrompt').value || '').trim();
    var id = getIdentityData();

    if (!titleInput && !extra && !aiRefFileState) {
        setAIStatus('error', 'Mohon isi Judul/Topik Dokumen, instruksi, atau unggah berkas referensi terlebih dahulu.');
        return;
    }

    setAIBusyState(true);

    try {
        if (docType === 'sk') {
            setAIStatus('loading', 'AI sedang menyusun isi SK Kepala Puskesmas sesuai format baku...');
            var promptSK =
                'Buatkan isi LENGKAP Keputusan Kepala ' + id.puskesmas + ' Tahun ' + getDefaultYear() + ' dengan judul/topik: "' + (titleInput || 'Sesuaikan dengan berkas referensi/instruksi') + '".\n' +
                (extra ? 'Instruksi tambahan: ' + extra + '\n' : '') +
                '\n' + SK_CREATE_RULES;

            var resSK = await callGeminiWorker(buildPuskesmasSystemPrompt(), promptSK, true);
            var parsedSK = parseAIJson(resSK.text, resSK.finishReason);

            setDocMode('sk');
            applyNewSKJsonToState(parsedSK);
            loadSKFormFromState();
            clearPreviewFocusRing();
            updatePreview();
            refreshAICurrentDocSummary();
            setAIStatus('success', 'SK Kepala Puskesmas berhasil dibuat sesuai format & tata letak baku. Tutup modal untuk melihat hasil.');
        } else {
            var targetMode = (docType === 'panduan') ? 'panduan' : 'pedoman';
            var kindText = (docType === 'panduan') ? 'PANDUAN' : 'PEDOMAN';
            var babList = STANDARD_BOOK_SYSTEMATICS[docType] || STANDARD_BOOK_SYSTEMATICS.panduan;

            setAIStatus('loading', 'AI sedang menyusun isi ' + kindText + ' sesuai sistematika baku...');
            var promptBook =
                'Buatkan isi LENGKAP dokumen ' + kindText + ' Akreditasi Puskesmas Tahun ' + getDefaultYear() + ' untuk ' + id.puskesmas + ' dengan judul/topik: "' + (titleInput || 'Sesuaikan dengan berkas referensi/instruksi') + '".\n' +
                'WAJIB menyusun persis ' + babList.length + ' BAB dengan urutan judul baku berikut: ' + babList.join('; ') + '.\n' +
                (extra ? 'Instruksi tambahan: ' + extra + '\n' : '') +
                '\n' + BOOK_CREATE_RULES;

            var resBk = await callGeminiWorker(buildPuskesmasSystemPrompt(), promptBook, true);
            var parsedBk = parseAIJson(resBk.text, resBk.finishReason);

            setDocMode(targetMode);
            var bk = getActiveBook();
            applyNewBookJsonToState(bk, parsedBk, docType);
            loadBookFormFromState();
            clearPreviewFocusRing();
            updatePreview();
            refreshAICurrentDocSummary();
            setAIStatus('success', kindText + ' berhasil dibuat sesuai sistematika & tata letak baku. Tutup modal untuk melihat hasil.');
        }
    } catch (err) {
        setAIStatus('error', err.message || String(err));
    } finally {
        setAIBusyState(false);
    }
}

// Serialisasi aman & terindeks untuk konteks Revisi AI (tidak pernah memotong JSON jadi rusak)
function buildIndexedDocContextForRevision() {
    function clipText(str, maxLen) {
        var s = String(str || '');
        return s.length > maxLen ? (s.slice(0, maxLen) + ' ...[ringkas]') : s;
    }

    if (currentDocMode === 'sk') {
        return JSON.stringify({
            jenis: 'SK',
            judul: skState.judul,
            menimbang: (skState.menimbang || []).map(function (t, idx) { return { index: idx, text: t }; }),
            mengingat: (skState.mengingat || []).map(function (t, idx) { return { index: idx, text: t }; }),
            memperhatikan: (skState.memperhatikan || []).map(function (t, idx) { return { index: idx, text: t }; }),
            diktum: (skState.diktum || []).map(function (t, idx) { return { index: idx, text: t }; }),
            tembusan: skState.tembusan || [],
            lampirans: (skState.lampirans || []).map(function (lp, idx) {
                return {
                    index: idx,
                    judul: lp.judul || '',
                    intro: clipText(lp.intro, 1200),
                    tables: (lp.tables || []).map(function (tb) {
                        return { judul: tb.judul || '', cols: tb.cols || [], rows: (tb.rows || []).slice(0, 40) };
                    }),
                    outro: clipText(lp.outro, 800)
                };
            })
        });
    }

    var bk = getActiveBook();
    var buildBookObj = function (maxCharPerField, maxRowsPerTbl) {
        return {
            jenis: bk.docKind,
            judul: bk.judul,
            subjudul: bk.subjudul,
            kataPengantar: clipText(bk.kataPengantar, maxCharPerField),
            chapters: (bk.chapters || []).map(function (ch, cIdx) {
                return {
                    index: cIdx,
                    bab: 'BAB ' + getRoman(cIdx),
                    judul: ch.judul || '',
                    intro: clipText(ch.intro, maxCharPerField),
                    subs: (ch.subs || []).map(function (sb, sIdx) {
                        return {
                            subIndex: sIdx,
                            judul: sb.judul || '',
                            isi: clipText(sb.isi, maxCharPerField),
                            tables: (sb.tables || []).map(function (tb) {
                                return { judul: tb.judul || '', cols: tb.cols || [], rows: (tb.rows || []).slice(0, maxRowsPerTbl) };
                            })
                        };
                    })
                };
            }),
            lampirans: (bk.lampirans || []).map(function (lp, lIdx) {
                return {
                    index: lIdx,
                    judul: lp.judul || '',
                    intro: clipText(lp.intro, maxCharPerField),
                    tables: (lp.tables || []).map(function (tb) {
                        return { judul: tb.judul || '', cols: tb.cols || [], rows: (tb.rows || []).slice(0, maxRowsPerTbl) };
                    }),
                    outro: clipText(lp.outro, Math.floor(maxCharPerField / 2))
                };
            })
        };
    };

    var jsonStr = JSON.stringify(buildBookObj(2000, 30));
    if (jsonStr.length > 44000) {
        jsonStr = JSON.stringify(buildBookObj(900, 15));
    }
    if (jsonStr.length > 44000) {
        jsonStr = JSON.stringify(buildBookObj(450, 8));
    }
    return jsonStr;
}

function getCurrentDocSnapshotForDiff() {
    if (currentDocMode === 'sk') {
        return JSON.stringify({
            judul: skState.judul,
            menimbang: skState.menimbang,
            mengingat: skState.mengingat,
            memperhatikan: skState.memperhatikan,
            diktum: skState.diktum,
            tembusan: skState.tembusan,
            lampirans: skState.lampirans
        });
    }
    var bk = getActiveBook();
    return JSON.stringify({
        judul: bk.judul,
        subjudul: bk.subjudul,
        kataPengantar: bk.kataPengantar,
        chapters: bk.chapters,
        lampirans: bk.lampirans
    });
}

// TAB 2: REVISI DOKUMEN AKTIF (PATCH TERSTRUKTUR + VERIFIKASI PERUBAHAN NYATA)
async function aiReviseCurrentDocument() {
    if (aiBusy) return;
    var userInstr = (document.getElementById('aiRevisePrompt').value || '').trim();

    if (!userInstr && !aiRefFileState) {
        setAIStatus('error', 'Mohon tulis instruksi revisi atau unggah berkas referensi terlebih dahulu.');
        return;
    }

    var docContextJson = buildIndexedDocContextForRevision();
    var beforeSnapshot = getCurrentDocSnapshotForDiff();
    var docLabel = (currentDocMode === 'sk') ? 'SK Kepala Puskesmas' : getActiveBook().docKind;
    var prompt = '';

    if (currentDocMode === 'sk') {
        prompt =
            'Anda bertugas MEREVISI ISI dokumen SK Kepala Puskesmas aktif di bawah ini sesuai instruksi pengguna.\n' +
            'PENTING: Kembalikan JSON PATCH yang HANYA memuat bagian-bagian yang benar-benar berubah/ditambah sesuai instruksi (bagian yang tidak diubah tidak perlu ditulis ulang agar respons akurat dan tidak terpotong). ' +
            'WAJIB melakukan perubahan nyata sesuai instruksi pengguna!\n\n' +
            'DOKUMEN SK AKTIF SAAT INI:\n' + docContextJson + '\n\n' +
            'INSTRUKSI REVISI PENGGUNA:\n' + (userInstr || 'Sesuaikan isi SK dengan berkas referensi terlampir.') + '\n\n' +
            'ATURAN PENULISAN ISI SK:\n' +
            '- "judul": kapital semua, tanpa awalan "KEPUTUSAN KEPALA..." atau "TENTANG".\n' +
            '- "menimbang" / "updateMenimbang": diawali "bahwa " (huruf kecil), tanpa "a."/"b.", diakhiri ";".\n' +
            '- "mengingat" / "updateMengingat": tanpa angka "1.", diakhiri ";".\n' +
            '- "diktum" / "updateDiktum": tanpa label "KESATU:"/"KEDUA:", diakhiri ".".\n' +
            '- "updateLampirans" / "addLampirans": "judul" tanpa awalan "LAMPIRAN I", jumlah kolom di tiap baris tabel sama dengan panjang "cols".\n' +
            'SKEMA JSON PATCH (sertakan hanya properti yang berubah):\n' +
            '{"ringkasanPerubahan":"...","judul":"...","menimbang":["bahwa ...;"],"updateMenimbang":[{"index":0,"text":"bahwa ...;"}],"mengingat":["...;"],"updateMengingat":[{"index":0,"text":"...;"}],"memperhatikan":["...;"],"diktum":["..."],"updateDiktum":[{"index":0,"text":"..."}],"tembusan":[],"updateLampirans":[{"index":0,"judul":"...","intro":"...","tables":[{"judul":"...","cols":["No","..."],"rows":[["1","..."]]}],"outro":"..."}],"addLampirans":[{"judul":"...","intro":"...","tables":[],"outro":"..."}]}';
    } else {
        prompt =
            'Anda bertugas MEREVISI ISI dokumen ' + docLabel + ' aktif di bawah ini sesuai instruksi pengguna.\n' +
            'PENTING: Kembalikan JSON PATCH yang HANYA memuat bagian (BAB / Sub-BAB / Lampiran / Judul / Kata Pengantar) yang benar-benar berubah atau ditambah sesuai instruksi pengguna. ' +
            'JANGAN mengubah sistematika BAB yang tidak diminta dan JANGAN menulis ulang BAB yang tidak berubah agar respons cepat, lengkap, dan tidak terpotong. ' +
            'Gunakan nilai "index" (0-based) dan "subIndex" (0-based) persis seperti yang tertera pada dokumen aktif. WAJIB menghasilkan perubahan isi nyata!\n\n' +
            'DOKUMEN ' + docLabel + ' AKTIF SAAT INI:\n' + docContextJson + '\n\n' +
            'INSTRUKSI REVISI PENGGUNA:\n' + (userInstr || 'Sesuaikan isi dokumen dengan berkas referensi terlampir.') + '\n\n' +
            'ATURAN PENULISAN ISI:\n' +
            '- Gunakan teks polos tanpa HTML/CSS/markdown.\n' +
            '- "judul" BAB tanpa awalan "BAB I"; "judul" Sub-BAB tanpa awalan "A."/"1."; "judul" Lampiran tanpa awalan "LAMPIRAN I".\n' +
            '- Untuk revisi Sub-BAB tertentu, gunakan "updateSubs" dengan "chapterIndex" & "subIndex" yang tepat.\n' +
            '- Untuk revisi 1 BAB penuh, gunakan "updateChapters" dengan "index" BAB yang tepat.\n' +
            '- Untuk revisi/tambah Lampiran, gunakan "updateLampirans" atau "addLampirans".\n' +
            'SKEMA JSON PATCH (sertakan hanya properti yang berubah):\n' +
            '{"ringkasanPerubahan":"...","judul":"...","subjudul":"...","kataPengantar":"...","updateSubs":[{"chapterIndex":0,"subIndex":0,"judul":"...","isi":"...","tables":[{"judul":"...","cols":["No","..."],"rows":[["1","..."]]}]}],"updateChapters":[{"index":0,"judul":"...","intro":"...","subs":[{"judul":"...","isi":"...","tables":[]}]}],"updateLampirans":[{"index":0,"judul":"...","intro":"...","tables":[],"outro":"..."}],"addLampirans":[{"judul":"...","intro":"...","tables":[],"outro":"..."}]}';
    }

    setAIBusyState(true);
    setAIStatus('loading', 'AI sedang memproses revisi ' + docLabel + '...');
    try {
        var res = await callGeminiWorker(buildPuskesmasSystemPrompt(), prompt, true);
        var patch = parseAIJson(res.text, res.finishReason);

        var changedParts = [];
        if (currentDocMode === 'sk') {
            changedParts = applySKRevisionPatch(patch);
        } else {
            changedParts = applyBookRevisionPatch(getActiveBook(), patch);
        }

        var afterSnapshot = getCurrentDocSnapshotForDiff();
        if (afterSnapshot === beforeSnapshot || changedParts.length === 0) {
            throw new Error('AI tidak menghasilkan perubahan pada isi dokumen. Coba tulis instruksi lebih spesifik (misalnya sebutkan nama BAB/Sub-BAB/Diktum/Lampiran yang ingin diubah).');
        }

        if (currentDocMode === 'sk') {
            loadSKFormFromState();
        } else {
            loadBookFormFromState();
        }

        clearPreviewFocusRing();
        updatePreview();
        refreshAICurrentDocSummary();

        var summaryNote = (patch && patch.ringkasanPerubahan) ? (' — ' + stripHtmlAndMarkdown(patch.ringkasanPerubahan)) : '';
        setAIStatus('success', 'Revisi diterapkan pada: ' + changedParts.join(', ') + summaryNote + '. Tata letak & sistematika tetap terjaga.');
    } catch (err) {
        setAIStatus('error', err.message || String(err));
    } finally {
        setAIBusyState(false);
    }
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

function escapeHtmlWithBr(str) {
    return escapeHtml(str).replace(/\r?\n/g, '<br>');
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

function parseRichTextToBlocks(rawText, useIndent, orientation, previewKey) {
    if (!rawText || !rawText.trim()) return [];
    var orient = normalizeOrientation(orientation, false);
    var lines = rawText.replace(/\r\n/g, '\n').split('\n');
    var blocks = [];
    var i = 0;
    var keyAssigned = false;

    function takePreviewKey() {
        if (!previewKey || keyAssigned) return '';
        keyAssigned = true;
        return previewKey;
    }

    while (i < lines.length) {
        var line = lines[i].trim();
        if (!line) { i++; continue; }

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
                var cells = tableLines[t].slice(1, -1).split('|').map(function (c) { return c.trim(); });
                var isSep = cells.every(function (c) { return /^[-:\s]+$/.test(c); });
                if (!isSep) parsedRows.push(cells);
            }
            if (parsedRows.length > 0) {
                blocks.push({
                    isTable: true,
                    orientation: orient,
                    previewKey: takePreviewKey(),
                    tableTitle: '',
                    cols: parsedRows[0],
                    rows: parsedRows.slice(1)
                });
            }
            continue;
        }

        var listMatch = line.match(/^(\d+\.|[a-zA-Z]\.|-|•)\s+(.*)$/);
        if (listMatch) {
            var marker = listMatch[1] === '-' ? '•' : listMatch[1];
            blocks.push({
                orientation: orient,
                previewKey: takePreviewKey(),
                html: '<div class="doc-list-item"><span class="doc-list-num">' + escapeHtml(marker) + '</span><div class="doc-list-text">' + escapeHtml(listMatch[2]) + '</div></div>',
                keepWithNext: false
            });
            i++;
            continue;
        }

        blocks.push({
            orientation: orient,
            previewKey: takePreviewKey(),
            html: '<p class="doc-para' + (useIndent ? ' doc-para-indent' : '') + '">' + escapeHtml(line) + '</p>',
            keepWithNext: false
        });
        i++;
    }
    return blocks;
}

function appendDynamicTablesAsBlocks(blocks, tables, orientation, scopePrefix) {
    if (!tables || tables.length === 0) return;
    var orient = normalizeOrientation(orientation, false);
    for (var t = 0; t < tables.length; t++) {
        var tbl = tables[t];
        if (!tbl.cols || tbl.cols.length === 0) continue;
        blocks.push({
            isTable: true,
            orientation: orient,
            previewKey: scopePrefix ? (scopePrefix + '-tbl-' + t) : '',
            tableTitle: (tbl.judul || '').trim(),
            cols: tbl.cols,
            rows: tbl.rows || []
        });
    }
}

// ==========================================================================
// MESIN PAGINASI OTOMATIS MULTI-ORIENTASI (ANTI-TERPOTONG + DATA-PREVIEW-KEY)
// ==========================================================================

function createDocPageShell(options) {
    options = options || {};
    var isLand = (options.orientation === 'landscape');
    var page = document.createElement('div');
    page.className = 'doc-page' +
        (options.isCover ? ' cover-page' : '') +
        (options.isSK ? ' mode-sk' : '') +
        (isLand ? ' is-landscape' : '');
    page.setAttribute('data-orientation', isLand ? 'landscape' : 'portrait');
    if (options.previewKey) {
        page.setAttribute('data-preview-key', options.previewKey);
    }

    var innerHtml = '<div class="page-body"></div>';

    var bottomInner = '';
    if (options.isSK) {
        bottomInner += '<div class="sk-catchword">&nbsp;</div>';
    }
    if (options.footerHtml) {
        bottomInner += '<div class="page-running-footer' + (options.isBookFooter ? ' book-footer' : '') + '">' + options.footerHtml + '</div>';
    } else if (options.footerText) {
        bottomInner += '<div class="page-running-footer">' + escapeHtml(options.footerText) + '</div>';
    }

    if (bottomInner) {
        innerHtml += '<div class="page-bottom-meta">' + bottomInner + '</div>';
    }

    page.innerHTML = innerHtml;
    return page;
}

function getAvailableBodyHeight(pageEl) {
    var comp = window.getComputedStyle(pageEl);
    var padT = parseFloat(comp.paddingTop) || 0;
    var padB = parseFloat(comp.paddingBottom) || 0;
    var bottomMeta = pageEl.querySelector('.page-bottom-meta');
    var bottomH = bottomMeta ? Math.ceil(bottomMeta.getBoundingClientRect().height) : 0;
    return Math.floor(pageEl.clientHeight - padT - padB - bottomH) - 4;
}

function getCurrentBodyHeight(bodyEl) {
    return Math.ceil(bodyEl.getBoundingClientRect().height);
}

function createTableElementSkeleton(cols, previewKey) {
    var tbl = document.createElement('table');
    tbl.className = 'doc-content-table';
    if (previewKey) tbl.setAttribute('data-preview-key', previewKey);
    var thead = '<thead><tr>';
    for (var c = 0; c < cols.length; c++) {
        thead += '<th>' + escapeHtml(cols[c]) + '</th>';
    }
    thead += '</tr></thead><tbody></tbody>';
    tbl.innerHTML = thead;
    return tbl;
}

function createTableRowElement(rowCells, colCount) {
    var tr = document.createElement('tr');
    var html = '';
    for (var c = 0; c < colCount; c++) {
        var val = (rowCells && rowCells[c] !== undefined) ? rowCells[c] : '';
        var align = (c === 0) ? ' style="text-align:center;"' : '';
        html += '<td' + align + '>' + escapeHtmlWithBr(val) + '</td>';
    }
    tr.innerHTML = html;
    return tr;
}

function setPageOrientationState(pageEl, orient) {
    var isLand = (orient === 'landscape');
    pageEl.classList.toggle('is-landscape', isLand);
    pageEl.setAttribute('data-orientation', isLand ? 'landscape' : 'portrait');
}

function paginateFlowBlocks(container, blocks, pageFactory) {
    var pages = [];
    var currentPage = null;
    var currentBody = null;
    var maxH = 0;
    var sectionCounter = 0;
    var currentOrient = (blocks.length > 0 && blocks[0].orientation === 'landscape') ? 'landscape' : 'portrait';
    var anchorPageMap = {};

    function openNewPage(secId, orient) {
        currentOrient = (orient === 'landscape') ? 'landscape' : 'portrait';
        currentPage = pageFactory(pages.length, currentOrient);
        setPageOrientationState(currentPage, currentOrient);
        currentPage.setAttribute('data-section-id', String(secId));
        container.appendChild(currentPage);
        currentBody = currentPage.querySelector('.page-body');
        maxH = getAvailableBodyHeight(currentPage);
        pages.push(currentPage);
    }

    openNewPage(sectionCounter, currentOrient);

    for (var i = 0; i < blocks.length; i++) {
        var blk = blocks[i];
        var blkOrient = (blk.orientation === 'landscape' || blk.orientation === 'portrait') ? blk.orientation : currentOrient;
        var orientChanged = (blkOrient !== currentOrient);

        if (blk.pageBreakBefore || orientChanged) {
            if (blk.pageBreakBefore) sectionCounter++;
            if (currentBody.children.length > 0) {
                openNewPage(sectionCounter, blkOrient);
            } else {
                currentOrient = blkOrient;
                setPageOrientationState(currentPage, currentOrient);
                currentPage.setAttribute('data-section-id', String(sectionCounter));
                maxH = getAvailableBodyHeight(currentPage);
            }
        }

        if (blk.isTable) {
            var cols = blk.cols || [];
            var rows = blk.rows || [];
            if (cols.length === 0) continue;

            var capNode = null;
            if (blk.tableTitle) {
                capNode = document.createElement('div');
                capNode.className = 'doc-table-caption';
                capNode.textContent = blk.tableTitle;
                currentBody.appendChild(capNode);
            }

            var tblEl = createTableElementSkeleton(cols, blk.previewKey || '');
            var tbodyEl = tblEl.querySelector('tbody');
            currentBody.appendChild(tblEl);

            if (rows.length === 0) {
                if (getCurrentBodyHeight(currentBody) > maxH && currentBody.children.length > (capNode ? 2 : 1)) {
                    if (capNode) currentBody.removeChild(capNode);
                    currentBody.removeChild(tblEl);
                    openNewPage(sectionCounter, currentOrient);
                    if (capNode) currentBody.appendChild(capNode);
                    currentBody.appendChild(tblEl);
                }
                continue;
            }

            for (var r = 0; r < rows.length; r++) {
                var tr = createTableRowElement(rows[r], cols.length);
                tbodyEl.appendChild(tr);

                if (getCurrentBodyHeight(currentBody) > maxH) {
                    if (tbodyEl.children.length === 1) {
                        var prevSiblingCount = currentBody.children.length - (capNode ? 2 : 1);
                        if (prevSiblingCount > 0) {
                            if (capNode) currentBody.removeChild(capNode);
                            currentBody.removeChild(tblEl);
                            openNewPage(sectionCounter, currentOrient);
                            if (capNode) currentBody.appendChild(capNode);
                            currentBody.appendChild(tblEl);
                        }
                    } else {
                        tbodyEl.removeChild(tr);
                        openNewPage(sectionCounter, currentOrient);
                        tblEl = createTableElementSkeleton(cols, '');
                        tbodyEl = tblEl.querySelector('tbody');
                        tbodyEl.appendChild(tr);
                        currentBody.appendChild(tblEl);
                    }
                }
            }
            continue;
        }

        var groupEnd = i;
        while (
            blocks[groupEnd].keepWithNext &&
            groupEnd + 1 < blocks.length &&
            !blocks[groupEnd + 1].pageBreakBefore &&
            !blocks[groupEnd + 1].isTable &&
            ((blocks[groupEnd + 1].orientation || currentOrient) === currentOrient)
        ) {
            groupEnd++;
            if (groupEnd - i >= 2) break;
        }

        var insertedNodes = [];
        for (var g = i; g <= groupEnd; g++) {
            var wrap = document.createElement('div');
            wrap.innerHTML = blocks[g].html;
            var node = wrap.firstElementChild || wrap;
            if (blocks[g].previewKey) {
                node.setAttribute('data-preview-key', blocks[g].previewKey);
            }
            if (currentBody.children.length === 0 && node.classList &&
                (node.classList.contains('book-bab-header') || node.classList.contains('book-sub-header'))) {
                node.classList.add('is-first-on-page');
            }
            currentBody.appendChild(node);
            insertedNodes.push({ node: node, blk: blocks[g] });
        }

        if (getCurrentBodyHeight(currentBody) > maxH && currentBody.children.length > insertedNodes.length) {
            for (var rm = 0; rm < insertedNodes.length; rm++) {
                currentBody.removeChild(insertedNodes[rm].node);
            }
            openNewPage(sectionCounter, currentOrient);
            for (var ad = 0; ad < insertedNodes.length; ad++) {
                var n2 = insertedNodes[ad].node;
                if (ad === 0 && n2.classList &&
                    (n2.classList.contains('book-bab-header') || n2.classList.contains('book-sub-header'))) {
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
// RENDER 1: SK KEPALA PUSKESMAS (CATCHWORD KATA PERTAMA HALAMAN BERIKUTNYA)
// ==========================================================================

function isNumberingToken(tok) {
    if (!tok) return false;
    return /^\(?\d{1,3}[a-zA-Z]?\)?[.)]?$/.test(tok) || /^\(?[a-zA-Z]\)?[.)]$/.test(tok);
}

function cleanCatchwordWord(tok) {
    return String(tok || '').replace(/^[\(\[\{"'“‘]+|[\.,;:!\?\)\]\}""'’]+$/g, '');
}

function extractFirstWordForCatchword(nextPageBodyEl) {
    if (!nextPageBodyEl) return '';
    var txt = (nextPageBodyEl.innerText || nextPageBodyEl.textContent || '').trim();
    if (!txt) return '';

    var rawTokens = txt.split(/\s+/);
    var tokens = [];
    for (var i = 0; i < rawTokens.length; i++) {
        var t = rawTokens[i].trim();
        if (!t) continue;
        if (!/[A-Za-z0-9\u00C0-\u024F]/.test(t)) continue;
        tokens.push(t);
    }
    if (tokens.length === 0) return '';

    var firstTok = tokens[0];
    if (isNumberingToken(firstTok)) {
        if (tokens.length >= 2) {
            var nextWord = cleanCatchwordWord(tokens[1]) || tokens[1];
            return firstTok + ' ' + nextWord + '...';
        }
        return firstTok + '...';
    }

    var firstWord = cleanCatchwordWord(firstTok) || firstTok;
    return firstWord + '...';
}

function buildSKBlocks(idData) {
    var blocks = [];
    var nomor = (skState.nomorLengkap || '').trim() || assembleNomor(skState.kodeDepan, skState.noUrut, skState.kodeUnit, skState.tahun);
    var judulUpper = (skState.judul || '').trim().toUpperCase();
    var puskUpper = idData.puskesmas.toUpperCase();

    if (skState.showKop) {
        var addrHtml = '';
        if (idData.alamat1) addrHtml += '<div class="sk-kop-addr">' + escapeHtml(idData.alamat1) + '</div>';
        if (idData.alamat2) addrHtml += '<div class="sk-kop-addr">' + escapeHtml(idData.alamat2) + '</div>';

        blocks.push({
            orientation: 'portrait',
            previewKey: 'sk-kop',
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

    var nomorPrefix = skState.nomorColon ? 'NOMOR : ' : 'NOMOR ';
    var rahmatHtml = skState.showRahmat
        ? '<div class="sk-title-gap-extra"></div><div class="sk-title-line">DENGAN RAHMAT TUHAN YANG MAHA ESA</div>'
        : '';

    blocks.push({
        orientation: 'portrait',
        previewKey: 'sk-title',
        html: '<div class="sk-title-block">' +
            '<div class="sk-title-line">KEPUTUSAN KEPALA ' + escapeHtml(puskUpper) + '</div>' +
            '<div class="sk-title-line">' + nomorPrefix + escapeHtml(nomor) + '</div>' +
            '<div class="sk-title-gap-extra"></div>' +
            '<div class="sk-title-line">TENTANG</div>' +
            '<div class="sk-title-line">' + escapeHtml(judulUpper) + '</div>' +
            rahmatHtml +
            '<div class="sk-title-gap"></div>' +
            '<div class="sk-title-line">KEPALA ' + escapeHtml(puskUpper) + ',</div>' +
        '</div>',
        keepWithNext: false
    });

    for (var m = 0; m < skState.menimbang.length; m++) {
        var mText = (skState.menimbang[m] || '').trim();
        if (!mText) continue;
        blocks.push({
            orientation: 'portrait',
            previewKey: 'sk-menimbang-' + m,
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + (m === 0 ? 'Menimbang' : '') + '</td>' +
                '<td class="sk-col-colon">' + (m === 0 ? ':' : '') + '</td>' +
                '<td class="sk-col-num">' + getAlphaLabel(m) + '.</td>' +
                '<td class="sk-col-val">' + escapeHtml(mText) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
    }

    for (var g = 0; g < skState.mengingat.length; g++) {
        var gText = (skState.mengingat[g] || '').trim();
        if (!gText) continue;
        blocks.push({
            orientation: 'portrait',
            previewKey: 'sk-mengingat-' + g,
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + (g === 0 ? 'Mengingat' : '') + '</td>' +
                '<td class="sk-col-colon">' + (g === 0 ? ':' : '') + '</td>' +
                '<td class="sk-col-num">' + (g + 1) + '.</td>' +
                '<td class="sk-col-val">' + escapeHtml(gText) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
    }

    var mpRendered = 0;
    for (var mp = 0; mp < skState.memperhatikan.length; mp++) {
        var mpText = (skState.memperhatikan[mp] || '').trim();
        if (!mpText) continue;
        blocks.push({
            orientation: 'portrait',
            previewKey: 'sk-memperhatikan-' + mp,
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + (mpRendered === 0 ? 'Memperhatikan' : '') + '</td>' +
                '<td class="sk-col-colon">' + (mpRendered === 0 ? ':' : '') + '</td>' +
                '<td class="sk-col-num">' + (mpRendered + 1) + '.</td>' +
                '<td class="sk-col-val">' + escapeHtml(mpText) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
        mpRendered++;
    }

    blocks.push({
        orientation: 'portrait',
        html: '<div class="sk-memutuskan">MEMUTUSKAN:</div>',
        keepWithNext: true
    });

    blocks.push({
        orientation: 'portrait',
        html: '<table class="sk-row-table"><tr>' +
            '<td class="sk-col-lbl">Menetapkan</td>' +
            '<td class="sk-col-colon">:</td>' +
            '<td class="sk-col-val" style="font-weight:bold;">KEPUTUSAN KEPALA ' + escapeHtml(puskUpper) + ' TENTANG ' + escapeHtml(judulUpper) + '.</td>' +
        '</tr></table>',
        keepWithNext: false
    });

    var dRendered = 0;
    for (var d = 0; d < skState.diktum.length; d++) {
        var dText = (skState.diktum[d] || '').trim();
        if (!dText) continue;
        blocks.push({
            orientation: 'portrait',
            previewKey: 'sk-diktum-' + d,
            html: '<table class="sk-row-table"><tr>' +
                '<td class="sk-col-lbl">' + getDiktumLabel(dRendered) + '</td>' +
                '<td class="sk-col-colon">:</td>' +
                '<td class="sk-col-val">' + escapeHtml(dText) + '</td>' +
            '</tr></table>',
            keepWithNext: false
        });
        dRendered++;
    }

    blocks.push({
        orientation: 'portrait',
        previewKey: 'sk-sig',
        html: '<div class="sk-sig-wrap">' +
            '<div class="sk-sig-box">' +
                '<table class="sk-sig-meta-table">' +
                    '<tr><td style="width:29mm;">Ditetapkan di</td><td>' + escapeHtml(idData.kota) + '</td></tr>' +
                    '<tr><td>pada tanggal</td><td>' + escapeHtml(formatTanggalIndo(skState.tanggal)) + '</td></tr>' +
                '</table>' +
                '<div class="sk-sig-jabatan">KEPALA ' + escapeHtml(puskUpper) + ',</div>' +
                '<div class="sk-sig-space"></div>' +
                '<div class="sk-sig-nama-lex">' + escapeHtml(idData.namaSK || 'NAMA PEJABAT') + '</div>' +
            '</div>' +
        '</div>',
        keepWithNext: false
    });

    var validTemb = [];
    for (var ti = 0; ti < skState.tembusan.length; ti++) {
        var tt = (skState.tembusan[ti] || '').trim();
        if (tt) validTemb.push({ idx: ti, text: tt });
    }
    if (validTemb.length > 0) {
        var tItems = validTemb.map(function (t) {
            return '<li data-preview-key="sk-tembusan-' + t.idx + '">' + escapeHtml(t.text) + '</li>';
        }).join('');
        blocks.push({
            orientation: 'portrait',
            previewKey: 'sk-tembusan-0',
            html: '<div class="sk-tembusan-wrap">' +
                '<div class="sk-tembusan-title">Tembusan disampaikan kepada Yth.:</div>' +
                '<ol class="sk-tembusan-list">' + tItems + '</ol>' +
            '</div>',
            keepWithNext: false
        });
    }

    var lamps = skState.lampirans || [];
    for (var li = 0; li < lamps.length; li++) {
        var lp = lamps[li];
        var lpOrient = normalizeOrientation(lp.orientation, false);
        var lampLbl = lamps.length === 1 ? 'LAMPIRAN' : ('LAMPIRAN ' + getRoman(li));
        var lampKey = 'sk-lamp-' + li;

        blocks.push({
            pageBreakBefore: true,
            orientation: lpOrient,
            previewKey: lampKey,
            keepWithNext: true,
            html: '<div class="sk-lamp-header-wrap">' +
                '<div class="sk-lamp-header-box">' +
                    '<table class="sk-lamp-header-table">' +
                        '<tr><td colspan="3" style="font-weight:bold;">' + lampLbl + '</td></tr>' +
                        '<tr><td colspan="3">KEPUTUSAN KEPALA ' + escapeHtml(puskUpper) + '</td></tr>' +
                        '<tr><td style="width:22mm;">NOMOR</td><td style="width:4mm;">:</td><td>' + escapeHtml(nomor) + '</td></tr>' +
                        '<tr><td>TENTANG</td><td>:</td><td>' + escapeHtml(judulUpper) + '</td></tr>' +
                    '</table>' +
                '</div>' +
            '</div>'
        });

        if ((lp.judul || '').trim()) {
            blocks.push({
                orientation: lpOrient,
                html: '<div class="sk-lamp-title">' + escapeHtml(lp.judul.trim().toUpperCase()) + '</div>',
                keepWithNext: false
            });
        }

        var introBlocks = parseRichTextToBlocks(lp.intro, false, lpOrient, lampKey + '-intro');
        for (var ib = 0; ib < introBlocks.length; ib++) blocks.push(introBlocks[ib]);

        appendDynamicTablesAsBlocks(blocks, lp.tables || [], lpOrient, lampKey);

        var outroBlocks = parseRichTextToBlocks(lp.outro, false, lpOrient, lampKey + '-outro');
        for (var ob = 0; ob < outroBlocks.length; ob++) blocks.push(outroBlocks[ob]);

        blocks.push({
            orientation: lpOrient,
            html: '<div class="sk-sig-wrap" style="margin-top:14px;">' +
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
    var result = paginateFlowBlocks(container, blocks, function (pageIdx, orient) {
        return createDocPageShell({
            isSK: true,
            orientation: orient,
            footerText: pageIdx > 0 ? ('- ' + (pageIdx + 1) + ' -') : ''
        });
    });

    var pages = result.pages;
    for (var p = 0; p < pages.length; p++) {
        var catchEl = pages[p].querySelector('.sk-catchword');
        if (!catchEl) continue;
        var hasNextSameSection = (p < pages.length - 1) &&
            (pages[p].getAttribute('data-section-id') === pages[p + 1].getAttribute('data-section-id'));
        if (hasNextSameSection) {
            catchEl.textContent = extractFirstWordForCatchword(pages[p + 1].querySelector('.page-body'));
        } else {
            catchEl.innerHTML = '&nbsp;';
        }
    }

    return pages.length;
}

// ==========================================================================
// RENDER 2 & 3: PEDOMAN & PANDUAN AKREDITASI (DAFTAR ISI MULTI-HAL + FOCUS KEYS)
// ==========================================================================

function buildCoverPage(book, idData) {
    var nomor = (book.nomorLengkap || '').trim() || assembleNomor(book.kodeDepan, book.noUrut, book.kodeUnit, book.tahun);
    var page = createDocPageShell({ isCover: true, orientation: 'portrait', previewKey: 'book-cover' });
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
    var page = createDocPageShell({ orientation: 'portrait', footerText: romanPageLabel, previewKey: 'book-pengesahan' });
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
                '<td>Disiapkan Oleh,</td>' +
                '<td>' + escapeHtml(idData.kota) + ', ' + escapeHtml(formatTanggalIndo(book.tanggal)) + '</td>' +
            '</tr>' +
            '<tr>' +
                '<td style="font-weight:bold;">' + escapeHtml(book.jabatanPenyusun || 'Tim Penyusun') + '</td>' +
                '<td style="font-weight:bold;">Kepala ' + escapeHtml(idData.puskesmas) + '</td>' +
            '</tr>' +
            '<tr>' +
                '<td class="pengesahan-sig-space"></td>' +
                '<td class="pengesahan-sig-space"></td>' +
            '</tr>' +
            '<tr>' +
                '<td class="pengesahan-sig-nama">' + escapeHtml(book.namaPenyusun || '-') + '</td>' +
                '<td class="pengesahan-sig-nama">' + escapeHtml(idData.kaPuskesmas) + '</td>' +
            '</tr>' +
            '<tr>' +
                '<td>' + (book.nipPenyusun ? 'NIP. ' + escapeHtml(book.nipPenyusun) : '') + '</td>' +
                '<td>NIP. ' + escapeHtml(idData.nipKa) + '</td>' +
            '</tr>' +
        '</table>';

    return page;
}

function renderKataPengantarPages(container, book, idData, startRomanNum) {
    var blocks = [{
        orientation: 'portrait',
        previewKey: 'book-katapengantar',
        keepWithNext: true,
        html: '<div class="front-section-title">KATA PENGANTAR</div>'
    }];

    var paraBlocks = parseRichTextToBlocks(book.kataPengantar, true, 'portrait');
    for (var i = 0; i < paraBlocks.length; i++) blocks.push(paraBlocks[i]);

    blocks.push({
        orientation: 'portrait',
        keepWithNext: false,
        html: '<div style="margin-top:12mm; display:flex; justify-content:flex-end;">' +
            '<div style="width:76mm; text-align:center; line-height:1.38;">' +
                '<div>' + escapeHtml(idData.kota) + ', ' + escapeHtml(formatTanggalIndo(book.tanggal)) + '</div>' +
                '<div style="font-weight:bold;">Kepala ' + escapeHtml(idData.puskesmas) + '</div>' +
                '<div style="height:18mm;"></div>' +
                '<div class="pengesahan-sig-nama">' + escapeHtml(idData.kaPuskesmas) + '</div>' +
                '<div>NIP. ' + escapeHtml(idData.nipKa) + '</div>' +
            '</div>' +
        '</div>'
    });

    var res = paginateFlowBlocks(container, blocks, function (idx) {
        return createDocPageShell({
            orientation: 'portrait',
            footerText: toSmallRoman(startRomanNum + idx)
        });
    });

    return res.pages.length;
}

function insertPaginatedTOCPages(container, insertBeforeNode, tocEntries, startRomanNum) {
    var createdCount = 0;
    var currentPage = null;
    var currentBody = null;
    var currentTbody = null;
    var maxH = 0;

    function openTOCPage(isFirst) {
        var romLabel = toSmallRoman(startRomanNum + createdCount);
        currentPage = createDocPageShell({
            orientation: 'portrait',
            footerText: romLabel,
            previewKey: isFirst ? 'book-toc' : ''
        });
        if (insertBeforeNode) {
            container.insertBefore(currentPage, insertBeforeNode);
        } else {
            container.appendChild(currentPage);
        }
        currentBody = currentPage.querySelector('.page-body');
        maxH = getAvailableBodyHeight(currentPage);

        if (isFirst) {
            var titleDiv = document.createElement('div');
            titleDiv.className = 'front-section-title';
            titleDiv.textContent = 'DAFTAR ISI';
            currentBody.appendChild(titleDiv);
        }

        var tbl = document.createElement('table');
        tbl.className = 'toc-table';
        tbl.innerHTML = '<tbody></tbody>';
        currentBody.appendChild(tbl);
        currentTbody = tbl.querySelector('tbody');
        createdCount++;
    }

    openTOCPage(true);

    for (var i = 0; i < tocEntries.length; i++) {
        var item = tocEntries[i];
        var tr = document.createElement('tr');
        tr.className = item.rowClass;
        tr.innerHTML = '<td>' + item.titleHtml + '</td><td class="toc-page-cell">' + escapeHtml(item.pageText) + '</td>';
        currentTbody.appendChild(tr);

        if (getCurrentBodyHeight(currentBody) > maxH && currentTbody.children.length > 1) {
            currentTbody.removeChild(tr);
            openTOCPage(false);
            currentTbody.appendChild(tr);
        }
    }

    return createdCount;
}

function buildBookBodyBlocks(book) {
    var blocks = [];
    var chapters = book.chapters || [];

    for (var i = 0; i < chapters.length; i++) {
        var ch = chapters[i];
        var chOrient = normalizeOrientation(ch.orientation, false);
        var rom = getRoman(i);
        var babKey = 'book-bab-' + i;

        blocks.push({
            anchorId: 'bab-' + i,
            previewKey: babKey,
            orientation: chOrient,
            pageBreakBefore: (i > 0 && !!book.babNewPage),
            keepWithNext: true,
            html: '<div class="book-bab-header">BAB ' + rom + '<br>' + escapeHtml((ch.judul || '').trim().toUpperCase()) + '</div>'
        });

        var introBlocks = parseRichTextToBlocks(ch.intro, true, chOrient, babKey + '-intro');
        for (var ib = 0; ib < introBlocks.length; ib++) blocks.push(introBlocks[ib]);

        var subs = ch.subs || [];
        for (var s = 0; s < subs.length; s++) {
            var sub = subs[s];
            var subRawOrient = normalizeOrientation(sub.orientation, true);
            var subOrient = (subRawOrient === 'inherit') ? chOrient : subRawOrient;
            var letter = String.fromCharCode(65 + (s % 26));
            var subKey = 'book-sub-' + i + '-' + s;

            blocks.push({
                anchorId: 'sub-' + i + '-' + s,
                previewKey: subKey,
                orientation: subOrient,
                keepWithNext: true,
                html: '<div class="book-sub-header">' + letter + '. ' + escapeHtml((sub.judul || '').trim()) + '</div>'
            });

            var subBlocks = parseRichTextToBlocks(sub.isi, true, subOrient, subKey + '-isi');
            for (var sb = 0; sb < subBlocks.length; sb++) blocks.push(subBlocks[sb]);

            appendDynamicTablesAsBlocks(blocks, sub.tables || [], subOrient, subKey);
        }
    }

    var lamps = book.lampirans || [];
    for (var li = 0; li < lamps.length; li++) {
        var lp = lamps[li];
        var lpOrient = normalizeOrientation(lp.orientation, false);
        var lampLbl = lamps.length === 1 ? 'LAMPIRAN' : ('LAMPIRAN ' + getRoman(li));
        var lampTitleClean = (lp.judul || '').trim().toUpperCase();
        var lampHeaderHtml = lampTitleClean
            ? (lampLbl + '<br>' + escapeHtml(lampTitleClean))
            : lampLbl;
        var lampKey = 'book-lamp-' + li;

        blocks.push({
            anchorId: 'lamp-' + li,
            previewKey: lampKey,
            orientation: lpOrient,
            pageBreakBefore: true,
            keepWithNext: true,
            html: '<div class="book-lamp-header">' + lampHeaderHtml + '</div>'
        });

        var lIntro = parseRichTextToBlocks(lp.intro, false, lpOrient, lampKey + '-intro');
        for (var k = 0; k < lIntro.length; k++) blocks.push(lIntro[k]);

        appendDynamicTablesAsBlocks(blocks, lp.tables || [], lpOrient, lampKey);

        var lOutro = parseRichTextToBlocks(lp.outro, false, lpOrient, lampKey + '-outro');
        for (var k2 = 0; k2 < lOutro.length; k2++) blocks.push(lOutro[k2]);
    }

    return blocks;
}

function renderBookPreview(container, book, idData) {
    var nomor = (book.nomorLengkap || '').trim() || assembleNomor(book.kodeDepan, book.noUrut, book.kodeUnit, book.tahun);
    var pageCount = 0;

    container.appendChild(buildCoverPage(book, idData));
    pageCount++;

    var frontEntries = [];
    var romanCounter = 1;

    if (book.showPengesahan) {
        var pLabel = toSmallRoman(romanCounter++);
        container.appendChild(buildPengesahanPage(book, idData, pLabel));
        frontEntries.push({ rowClass: 'toc-row-bab', titleHtml: 'LEMBAR PENGESAHAN', pageText: pLabel });
        pageCount++;
    }

    if (book.showKataPengantar) {
        var kpStartLabel = toSmallRoman(romanCounter);
        var kpPagesCount = renderKataPengantarPages(container, book, idData, romanCounter);
        frontEntries.push({ rowClass: 'toc-row-bab', titleHtml: 'KATA PENGANTAR', pageText: kpStartLabel });
        romanCounter += kpPagesCount;
        pageCount += kpPagesCount;
    }

    var tocStartRoman = romanCounter;
    if (book.showDaftarIsi) {
        frontEntries.push({ rowClass: 'toc-row-bab', titleHtml: 'DAFTAR ISI', pageText: toSmallRoman(tocStartRoman) });
    }

    var judulUpper = escapeHtml((book.judul || '').trim().toUpperCase());
    var nomorSafe = escapeHtml(nomor);
    var bodyBlocks = buildBookBodyBlocks(book);
    var bodyResult = paginateFlowBlocks(container, bodyBlocks, function (idx, orient) {
        if (book.showFooter) {
            return createDocPageShell({
                orientation: orient,
                isBookFooter: true,
                footerHtml:
                    '<span class="footer-doc-title">' + judulUpper + '</span>' +
                    '<span class="footer-doc-right">' +
                        '<span class="footer-doc-nomor">No. ' + nomorSafe + '</span>' +
                        '<span class="footer-page-num">' + (idx + 1) + '</span>' +
                    '</span>'
            });
        }
        return createDocPageShell({ orientation: orient });
    });

    pageCount += bodyResult.pages.length;

    if (book.showDaftarIsi) {
        var allTocEntries = frontEntries.slice();
        var chapters = book.chapters || [];
        for (var i = 0; i < chapters.length; i++) {
            var ch = chapters[i];
            var babPage = bodyResult.anchorPageMap['bab-' + i] || 1;
            allTocEntries.push({
                rowClass: 'toc-row-bab',
                titleHtml: 'BAB ' + getRoman(i) + ' &nbsp; ' + escapeHtml((ch.judul || '').trim().toUpperCase()),
                pageText: String(babPage)
            });

            var subs = ch.subs || [];
            for (var s = 0; s < subs.length; s++) {
                var letter = String.fromCharCode(65 + (s % 26));
                var subPage = bodyResult.anchorPageMap['sub-' + i + '-' + s] || babPage;
                allTocEntries.push({
                    rowClass: 'toc-row-sub',
                    titleHtml: letter + '. ' + escapeHtml((subs[s].judul || '').trim()),
                    pageText: String(subPage)
                });
            }
        }
        var lamps = book.lampirans || [];
        for (var li = 0; li < lamps.length; li++) {
            var lampLbl = lamps.length === 1 ? 'LAMPIRAN' : ('LAMPIRAN ' + getRoman(li));
            var lpTitle = (lamps[li].judul || '').trim().toUpperCase();
            var lpPage = bodyResult.anchorPageMap['lamp-' + li] || 1;
            allTocEntries.push({
                rowClass: 'toc-row-bab',
                titleHtml: lampLbl + (lpTitle ? ' &nbsp; ' + escapeHtml(lpTitle) : ''),
                pageText: String(lpPage)
            });
        }

        var firstBodyPage = bodyResult.pages.length > 0 ? bodyResult.pages[0] : null;
        var tocPagesCount = insertPaginatedTOCPages(container, firstBodyPage, allTocEntries, tocStartRoman);
        pageCount += tocPagesCount;
    }

    return pageCount;
}

// ==========================================================================
// RENDER UTAMA PREVIEW + ZOOM + AUTO-SCROLL HALAMAN AKTIF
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

    var landCount = container.querySelectorAll('.doc-page.is-landscape').length;
    applyPreviewZoomLayout();

    if (activePreviewFocusKey) {
        applyPreviewFocusHighlight(false);
    }

    var badgeEl = document.getElementById('pageSummaryBadge');
    if (badgeEl) {
        var modeTitle = currentDocMode === 'sk' ? 'SK' : (currentDocMode === 'pedoman' ? 'Pedoman' : 'Panduan');
        var fontInfo = FONT_FAMILIES[currentFontFamily].label + ' ' + currentFontSize + 'pt';
        var landInfo = landCount > 0 ? (' • ' + landCount + ' Land.') : '';
        var extra = currentDocMode === 'sk' ? (' • Spasi ' + skState.lineSpacing.replace('.', ',')) : '';
        badgeEl.innerHTML = '<i class="fa-solid fa-layer-group"></i> ' + totalRenderedPages +
            ' Hal. (' + modeTitle + ' • ' + PAPER_SIZES[currentPaperSize].label + landInfo + ' • ' + fontInfo + extra + ')';
    }
}

// ==========================================================================
// SIMPAN & UPLOAD CSV TERSTRUKTUR v2.7 (KOMPATIBEL PENUH v2.1 s.d. v2.7)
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
    lines.push(csvRow(['TIPE', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8']));

    var metaPairs = [
        ['app', 'DokumenAkreditasiBuilderPro_v2.7'],
        ['docMode', currentDocMode],
        ['paperSize', currentPaperSize],
        ['paperMode', currentPaperSize + '-portrait'],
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
            ['lineSpacing', skState.lineSpacing || '1'],
            ['showKop', skState.showKop ? '1' : '0'],
            ['showRahmat', skState.showRahmat ? '1' : '0'],
            ['nomorColon', skState.nomorColon ? '1' : '0']
        ];
        for (var sm = 0; sm < skMeta.length; sm++) lines.push(csvRow(['SK_META', skMeta[sm][0], skMeta[sm][1]]));
        for (var a = 0; a < skState.menimbang.length; a++) lines.push(csvRow(['SK_MENIMBANG', skState.menimbang[a]]));
        for (var b = 0; b < skState.mengingat.length; b++) lines.push(csvRow(['SK_MENGINGAT', skState.mengingat[b]]));
        for (var c = 0; c < skState.memperhatikan.length; c++) lines.push(csvRow(['SK_MEMPERHATIKAN', skState.memperhatikan[c]]));
        for (var d = 0; d < skState.diktum.length; d++) lines.push(csvRow(['SK_DIKTUM', skState.diktum[d]]));
        for (var e = 0; e < skState.tembusan.length; e++) lines.push(csvRow(['SK_TEMBUSAN', skState.tembusan[e]]));

        var skLamps = skState.lampirans || [];
        for (var li = 0; li < skLamps.length; li++) {
            var lp = skLamps[li];
            lines.push(csvRow(['SK_LAMP', String(li), lp.judul || '', lp.intro || '', lp.outro || '', normalizeOrientation(lp.orientation, false)]));
            var tbls = lp.tables || [];
            for (var ti = 0; ti < tbls.length; ti++) {
                var tb = tbls[ti];
                lines.push(csvRow(['SK_LAMP_TBL_HEAD', String(li), String(ti), tb.judul || ''].concat(tb.cols || [])));
                var tRows = tb.rows || [];
                for (var ri = 0; ri < tRows.length; ri++) {
                    lines.push(csvRow(['SK_LAMP_TBL_ROW', String(li), String(ti), ''].concat(tRows[ri] || [])));
                }
            }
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
            ['showFooter', bk.showFooter ? '1' : '0'],
            ['jabatanPenyusun', bk.jabatanPenyusun],
            ['namaPenyusun', bk.namaPenyusun],
            ['nipPenyusun', bk.nipPenyusun],
            ['kataPengantar', bk.kataPengantar]
        ];
        for (var bm = 0; bm < bkMeta.length; bm++) lines.push(csvRow(['BOOK_META', bkMeta[bm][0], bkMeta[bm][1]]));

        for (var chIdx = 0; chIdx < bk.chapters.length; chIdx++) {
            var ch = bk.chapters[chIdx];
            lines.push(csvRow(['BOOK_BAB', String(chIdx), ch.judul || '', ch.intro || '', normalizeOrientation(ch.orientation, false)]));
            var subs = ch.subs || [];
            for (var sIdx = 0; sIdx < subs.length; sIdx++) {
                var sb = subs[sIdx];
                lines.push(csvRow(['BOOK_SUB', String(chIdx), String(sIdx), sb.judul || '', sb.isi || '', normalizeOrientation(sb.orientation, true)]));
                var sTbls = sb.tables || [];
                for (var st = 0; st < sTbls.length; st++) {
                    var stb = sTbls[st];
                    lines.push(csvRow(['BOOK_SUB_TBL_HEAD', String(chIdx), String(sIdx), String(st), stb.judul || ''].concat(stb.cols || [])));
                    var sRows = stb.rows || [];
                    for (var sr = 0; sr < sRows.length; sr++) {
                        lines.push(csvRow(['BOOK_SUB_TBL_ROW', String(chIdx), String(sIdx), String(st), ''].concat(sRows[sr] || [])));
                    }
                }
            }
        }

        var bLamps = bk.lampirans || [];
        for (var bli = 0; bli < bLamps.length; bli++) {
            var blp = bLamps[bli];
            lines.push(csvRow(['BOOK_LAMP', String(bli), blp.judul || '', blp.intro || '', blp.outro || '', normalizeOrientation(blp.orientation, false)]));
            var bTbls = blp.tables || [];
            for (var bti = 0; bti < bTbls.length; bti++) {
                var btb = bTbls[bti];
                lines.push(csvRow(['BOOK_LAMP_TBL_HEAD', String(bli), String(bti), btb.judul || ''].concat(btb.cols || [])));
                var btRows = btb.rows || [];
                for (var bri = 0; bri < btRows.length; bri++) {
                    lines.push(csvRow(['BOOK_LAMP_TBL_ROW', String(bli), String(bti), ''].concat(btRows[bri] || [])));
                }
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

function trimTrailingEmpty(arr, minLen) {
    var out = arr.slice();
    while (out.length > minLen && out[out.length - 1] === '') out.pop();
    return out;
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
            var menimbang = [], mengingat = [], memperhatikan = [], diktum = [], tembusan = [];
            var skLampMap = {}, skLampOrder = [];
            var legacyLampRows = [];
            var babMap = {}, babOrder = [];
            var bookLampMap = {}, bookLampOrder = [];
            var valid = false;

            function ensureSKLamp(key) {
                if (!skLampMap[key]) {
                    skLampMap[key] = { judul: '', intro: '', outro: '', orientation: 'portrait', tablesMap: {}, tablesOrder: [] };
                    skLampOrder.push(key);
                }
                return skLampMap[key];
            }

            function ensureBookLamp(key) {
                if (!bookLampMap[key]) {
                    bookLampMap[key] = { judul: '', intro: '', outro: '', orientation: 'portrait', tablesMap: {}, tablesOrder: [] };
                    bookLampOrder.push(key);
                }
                return bookLampMap[key];
            }

            function ensureTable(holder, tKey) {
                if (!holder.tablesMap[tKey]) {
                    holder.tablesMap[tKey] = { judul: '', cols: [], rows: [] };
                    holder.tablesOrder.push(tKey);
                }
                return holder.tablesMap[tKey];
            }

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
                else if (tipe === 'SK_LAMP') {
                    var sl = ensureSKLamp(c[1] || String(skLampOrder.length));
                    sl.judul = c[2] || ''; sl.intro = c[3] || ''; sl.outro = c[4] || '';
                    sl.orientation = normalizeOrientation(c[5], false);
                    valid = true;
                }
                else if (tipe === 'SK_LAMP_TBL_HEAD') {
                    var slH = ensureSKLamp(c[1] || '0');
                    var tbH = ensureTable(slH, c[2] || '0');
                    tbH.judul = c[3] || '';
                    tbH.cols = trimTrailingEmpty(c.slice(4), 1);
                    valid = true;
                }
                else if (tipe === 'SK_LAMP_TBL_ROW') {
                    var slR = ensureSKLamp(c[1] || '0');
                    var tbR = ensureTable(slR, c[2] || '0');
                    var colLen = Math.max(1, tbR.cols.length);
                    tbR.rows.push(c.slice(4, 4 + colLen));
                    valid = true;
                }
                else if (tipe === 'SK_LAMP_ROW' && c[1]) {
                    try { legacyLampRows.push(JSON.parse(c[1])); } catch (ex) {}
                    valid = true;
                }
                else if (tipe === 'BOOK_META' && c[1]) { bkMeta[c[1]] = c[2] !== undefined ? c[2] : ''; valid = true; }
                else if (tipe === 'BOOK_BAB') {
                    var bKey = c[1] || String(babOrder.length);
                    babMap[bKey] = {
                        judul: c[2] || '',
                        intro: c[3] || '',
                        orientation: normalizeOrientation(c[4], false),
                        subsMap: {},
                        subsOrder: []
                    };
                    babOrder.push(bKey);
                    valid = true;
                }
                else if (tipe === 'BOOK_SUB') {
                    var parentBab = babMap[c[1]];
                    if (parentBab) {
                        var isV2 = (c.length >= 5 && /^\d+$/.test((c[2] || '').trim()));
                        var sKey = isV2 ? c[2].trim() : String(parentBab.subsOrder.length);
                        parentBab.subsMap[sKey] = {
                            judul: isV2 ? (c[3] || '') : (c[2] || ''),
                            isi: isV2 ? (c[4] || '') : (c[3] || ''),
                            orientation: isV2 ? normalizeOrientation(c[5], true) : 'inherit',
                            tablesMap: {},
                            tablesOrder: []
                        };
                        parentBab.subsOrder.push(sKey);
                    }
                    valid = true;
                }
                else if (tipe === 'BOOK_SUB_TBL_HEAD') {
                    var pBabH = babMap[c[1]];
                    var pSubH = pBabH && pBabH.subsMap[c[2]];
                    if (pSubH) {
                        var stbH = ensureTable(pSubH, c[3] || '0');
                        stbH.judul = c[4] || '';
                        stbH.cols = trimTrailingEmpty(c.slice(5), 1);
                    }
                    valid = true;
                }
                else if (tipe === 'BOOK_SUB_TBL_ROW') {
                    var pBabR = babMap[c[1]];
                    var pSubR = pBabR && pBabR.subsMap[c[2]];
                    if (pSubR) {
                        var stbR = ensureTable(pSubR, c[3] || '0');
                        var sColLen = Math.max(1, stbR.cols.length);
                        stbR.rows.push(c.slice(5, 5 + sColLen));
                    }
                    valid = true;
                }
                else if (tipe === 'BOOK_LAMP') {
                    var bl = ensureBookLamp(c[1] || String(bookLampOrder.length));
                    bl.judul = c[2] || ''; bl.intro = c[3] || ''; bl.outro = c[4] || '';
                    bl.orientation = normalizeOrientation(c[5], false);
                    valid = true;
                }
                else if (tipe === 'BOOK_LAMP_TBL_HEAD') {
                    var blH = ensureBookLamp(c[1] || '0');
                    var btbH = ensureTable(blH, c[2] || '0');
                    btbH.judul = c[3] || '';
                    btbH.cols = trimTrailingEmpty(c.slice(4), 1);
                    valid = true;
                }
                else if (tipe === 'BOOK_LAMP_TBL_ROW') {
                    var blR = ensureBookLamp(c[1] || '0');
                    var btbR = ensureTable(blR, c[2] || '0');
                    var bColLen = Math.max(1, btbR.cols.length);
                    btbR.rows.push(c.slice(4, 4 + bColLen));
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

            if (meta.docMode === 'sk' || meta.docMode === 'pedoman' || meta.docMode === 'panduan') currentDocMode = meta.docMode;

            var loadedSize = '';
            if (meta.paperSize && PAPER_SIZES[meta.paperSize]) {
                loadedSize = meta.paperSize;
            } else if (meta.paperMode) {
                loadedSize = (meta.paperMode.indexOf('f4') === 0) ? 'f4' : 'a4';
            }
            if (loadedSize) {
                currentPaperSize = loadedSize;
                applyPaperSizeStyles(currentPaperSize);
                var pBtns = document.querySelectorAll('.paper-btn');
                for (var pb = 0; pb < pBtns.length; pb++) {
                    pBtns[pb].classList.toggle('active', pBtns[pb].getAttribute('data-size') === currentPaperSize);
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
                skState.lineSpacing = (skMeta.lineSpacing === '1.5') ? '1.5' : '1';
                skState.showKop = (skMeta.showKop !== '0');
                skState.showRahmat = (skMeta.showRahmat !== '0');
                skState.nomorColon = (skMeta.nomorColon === '1');
                skState.menimbang = menimbang;
                skState.mengingat = mengingat;
                skState.memperhatikan = memperhatikan;
                skState.diktum = diktum;
                skState.tembusan = tembusan;

                if (skLampOrder.length > 0) {
                    skState.lampirans = skLampOrder.map(function (k) {
                        var item = skLampMap[k];
                        return {
                            judul: item.judul,
                            intro: item.intro,
                            outro: item.outro,
                            orientation: item.orientation || 'portrait',
                            tables: item.tablesOrder.map(function (tk) { return item.tablesMap[tk]; })
                        };
                    });
                } else if (skMeta.showLampiran === '1') {
                    var legCols = skMeta.lampCols ? skMeta.lampCols.split('|').filter(Boolean) : [];
                    skState.lampirans = [{
                        judul: skMeta.lampJudul || '',
                        intro: skMeta.lampIntro || '',
                        outro: skMeta.lampOutro || '',
                        orientation: 'portrait',
                        tables: legCols.length ? [{ judul: '', cols: legCols, rows: legacyLampRows }] : []
                    }];
                } else {
                    skState.lampirans = [];
                }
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
                bk.babNewPage = (bkMeta.babNewPage !== '0');
                bk.showFooter = (bkMeta.showFooter !== '0' && bkMeta.showRunningHeader !== '0');
                bk.jabatanPenyusun = bkMeta.jabatanPenyusun || '';
                bk.namaPenyusun = bkMeta.namaPenyusun || '';
                bk.nipPenyusun = bkMeta.nipPenyusun || '';
                bk.kataPengantar = bkMeta.kataPengantar || '';

                bk.chapters = babOrder.map(function (bKey) {
                    var bObj = babMap[bKey];
                    return {
                        judul: bObj.judul,
                        intro: bObj.intro,
                        orientation: bObj.orientation || 'portrait',
                        subs: bObj.subsOrder.map(function (sKey) {
                            var sObj = bObj.subsMap[sKey];
                            return {
                                judul: sObj.judul,
                                isi: sObj.isi,
                                orientation: sObj.orientation || 'inherit',
                                tables: sObj.tablesOrder.map(function (tk) { return sObj.tablesMap[tk]; })
                            };
                        })
                    };
                });

                bk.lampirans = bookLampOrder.map(function (lk) {
                    var lObj = bookLampMap[lk];
                    return {
                        judul: lObj.judul,
                        intro: lObj.intro,
                        outro: lObj.outro,
                        orientation: lObj.orientation || 'portrait',
                        tables: lObj.tablesOrder.map(function (tk) { return lObj.tablesMap[tk]; })
                    };
                });
            }

            clearPreviewFocusRing();
            syncUIForCurrentMode();
            updatePreview();
        } catch (err) {
            alert('Gagal membaca berkas CSV: ' + err.message);
        }
    };
    reader.readAsText(file, 'UTF-8');
    event.target.value = '';
}
