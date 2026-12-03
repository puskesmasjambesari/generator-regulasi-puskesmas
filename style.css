:root {
    --primary: #0f172a;
    --brand: #2563eb;
    --brand-hover: #1d4ed8;
    --bg: #f8fafc;
    --card: #ffffff;
    --border: #e2e8f0;
    --text: #334155;
    --muted: #64748b;
    --success: #10b981;
    --success-hover: #059669;
    --danger: #ef4444;

    /* Dimensi kertas aktif (diatur otomatis oleh JS) */
    --page-w: 210mm;
    --page-h: 297mm;

    /* Margin dokumen resmi Indonesia */
    --doc-pad-top: 16mm;
    --doc-pad-right: 20mm;
    --doc-pad-bottom: 18mm;
    --doc-pad-left: 25mm;

    /* Tipografi dokumen aktif */
    --doc-font-family: "Bookman Old Style", Georgia, "Times New Roman", serif;
    --doc-font-size: 12pt;
    --doc-line-height: 1.42;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Inter', sans-serif;
}

body {
    background: var(--bg);
    color: var(--text);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

/* NAVBAR & SWITCHER */
.navbar {
    background: #fff;
    border-bottom: 1px solid var(--border);
    padding: 0.65rem 1.25rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 0;
    z-index: 100;
}

.brand {
    display: flex;
    align-items: center;
    gap: 10px;
}

.brand i {
    font-size: 1.6rem;
    color: var(--brand);
}

.brand-title {
    font-size: 1.02rem;
    font-weight: 700;
    color: var(--primary);
}

.brand-sub {
    font-size: 0.72rem;
    color: var(--muted);
    display: block;
}

.navbar-controls {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
}

.paper-switcher {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 3px;
    background: #f1f5f9;
    padding: 3px;
    border-radius: 8px;
    border: 1px solid var(--border);
}

.doc-switcher {
    background: #eff6ff;
    border-color: #bfdbfe;
}

.switcher-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--muted);
    padding: 0 5px;
}

.doc-btn,
.paper-btn,
.font-btn {
    border: 1px solid transparent;
    background: transparent;
    color: var(--text);
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 0.73rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    transition: all 0.15s ease;
}

.doc-btn:hover,
.paper-btn:hover,
.font-btn:hover {
    background: #e2e8f0;
    color: var(--primary);
}

.doc-btn.active,
.paper-btn.active,
.font-btn.active {
    background: var(--brand);
    color: #fff;
    box-shadow: 0 1px 2px rgba(37, 99, 235, 0.25);
}

.nav-font-select {
    width: auto !important;
    padding: 3px 6px !important;
    font-size: 0.73rem !important;
    font-weight: 600;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background: #fff;
    color: var(--primary);
    cursor: pointer;
}

.badge {
    background: #eff6ff;
    color: var(--brand);
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 0.73rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 5px;
}

.nav-file-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
}

.btn-outline {
    background: #ffffff;
    color: var(--primary);
    border: 1px solid #cbd5e1 !important;
}

.btn-outline:hover {
    background: #f1f5f9;
    border-color: var(--brand) !important;
    color: var(--brand);
}

.btn-nav-action {
    width: auto !important;
    margin-top: 0 !important;
    padding: 0.4rem 0.7rem !important;
    font-size: 0.75rem !important;
}

.btn-nav-print {
    width: auto !important;
    margin-top: 0 !important;
    padding: 0.42rem 0.85rem !important;
    font-size: 0.77rem !important;
}

/* LAYOUT UTAMA */
.main-container {
    display: grid;
    grid-template-columns: 455px 1fr;
    gap: 1.5rem;
    padding: 1.5rem;
    max-width: 1920px;
    margin: 0 auto;
    width: 100%;
    align-items: start;
}

.sidebar {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    max-height: calc(100vh - 90px);
    position: sticky;
    top: 76px;
    overflow-y: auto;
    padding-right: 6px;
}

.sidebar::-webkit-scrollbar { width: 6px; }
.sidebar::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 4px; }
.sidebar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }

.card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
    overflow: hidden;
    flex-shrink: 0;
}

.card-header {
    background: #f1f5f9;
    padding: 0.7rem 1.1rem;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 0.88rem;
    color: var(--primary);
}

.card-body { padding: 1.05rem; }
.form-group { margin-bottom: 0.8rem; }
.form-group label { display: block; font-size: 0.78rem; font-weight: 600; margin-bottom: 0.25rem; color: var(--text); }
.help-text { display: block; margin-top: 4px; font-size: 0.7rem; color: var(--muted); line-height: 1.38; }

.lex-notice {
    display: flex;
    gap: 8px;
    align-items: flex-start;
    background: #fefce8;
    border: 1px solid #fde047;
    color: #854d0e;
    border-radius: 7px;
    padding: 8px 10px;
    font-size: 0.72rem;
    line-height: 1.4;
    margin-bottom: 0.8rem;
}

.lex-notice i {
    margin-top: 2px;
    color: #ca8a04;
    flex-shrink: 0;
}

input, select, textarea {
    width: 100%;
    padding: 0.46rem 0.6rem;
    border: 1px solid var(--border);
    border-radius: 6px;
    font-size: 0.81rem;
    background: #fff;
}

input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: var(--brand);
}

.nomor-input-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 6px;
    table-layout: fixed;
}

.nomor-input-table th {
    background: #f1f5f9;
    border: 1px solid var(--border);
    font-size: 0.68rem;
    font-weight: 600;
    color: var(--muted);
    padding: 3px 4px;
    text-align: center;
}

.nomor-input-table td {
    border: 1px solid var(--border);
    padding: 3px;
    background: #fff;
}

.nomor-input-table input {
    border: none;
    padding: 3px 4px;
    font-size: 0.76rem;
    text-align: center;
    border-radius: 3px;
}

.nomor-input-table input:focus { background: #eff6ff; }

.nomor-final-wrap {
    display: flex;
    gap: 5px;
    align-items: center;
}

.nomor-final-wrap input {
    font-weight: 600;
    color: var(--primary);
    background: #f8fafc;
}

.checkbox-stack {
    display: flex;
    flex-direction: column;
    gap: 6px;
    background: #f8fafc;
    border: 1px solid var(--border);
    border-radius: 7px;
    padding: 8px 10px;
    margin-bottom: 0.7rem;
}

.check-option {
    display: flex !important;
    align-items: center;
    gap: 8px;
    font-size: 0.78rem !important;
    font-weight: 500 !important;
    color: var(--primary);
    cursor: pointer;
    margin-bottom: 0 !important;
}

.check-option input[type="checkbox"] {
    width: auto;
    cursor: pointer;
}

.radio-group {
    display: flex;
    gap: 14px;
    align-items: center;
    padding: 6px 10px;
    background: #f8fafc;
    border: 1px solid var(--border);
    border-radius: 6px;
}

.radio-option {
    display: inline-flex !important;
    align-items: center;
    gap: 6px;
    margin-bottom: 0 !important;
    cursor: pointer;
    font-size: 0.8rem !important;
    font-weight: 600;
    color: var(--primary);
}

.radio-option input[type="radio"] {
    width: auto;
    cursor: pointer;
}

.preset-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 0.85rem;
}

.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7rem; }
.divider { border: 0; border-top: 1px solid var(--border); margin: 0.9rem 0; }
.section-label { font-weight: 700; margin-bottom: 6px; display: block; font-size: 0.82rem; color: var(--primary); }

.section-head-inline {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
}

.section-head-inline .section-label { margin-bottom: 0; }

.btn {
    padding: 0.56rem 0.9rem;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    font-size: 0.81rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: background 0.15s ease;
}

.btn-primary { background: var(--brand); color: #fff; width: 100%; }
.btn-primary:hover { background: var(--brand-hover); }
.btn-success { background: var(--success); color: #fff; width: 100%; margin-top: 0.75rem; font-size: 0.9rem; }
.btn-success:hover { background: var(--success-hover); }
.btn-sm { padding: 0.3rem 0.55rem; font-size: 0.73rem; }
.btn-danger { background: var(--danger); color: #fff; }
.btn-ghost { background: #e2e8f0; color: var(--primary); }
.btn-ghost:hover { background: #cbd5e1; }

.builder-item {
    background: #f8fafc;
    border: 1px solid var(--border);
    padding: 9px;
    border-radius: 8px;
    margin-bottom: 8px;
}

.builder-item-header {
    font-size: 0.79rem;
    font-weight: 700;
    margin-bottom: 6px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--primary);
}

.builder-actions {
    display: flex;
    gap: 4px;
}

.subchapter-box {
    background: #ffffff;
    border: 1px dashed #cbd5e1;
    border-radius: 6px;
    padding: 8px;
    margin-top: 7px;
}

/* AREA PREVIEW */
.preview-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow-x: auto;
    background: #cbd5e1;
    padding: 1.75rem;
    border-radius: 12px;
    gap: 1.75rem;
    min-height: calc(100vh - 110px);
}

/* LEMBAR DOKUMEN PRESISI CETAK */
.doc-page {
    background: #ffffff;
    width: var(--page-w);
    height: var(--page-h);
    min-width: var(--page-w);
    padding: var(--doc-pad-top) var(--doc-pad-right) var(--doc-pad-bottom) var(--doc-pad-left);
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.18);
    position: relative;
    color: #000000;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    overflow: hidden;
    box-sizing: border-box;
    flex-shrink: 0;
}

.doc-page,
.doc-page * {
    font-family: var(--doc-font-family);
    color: #000000;
}

.doc-page.cover-page {
    padding: 18mm 20mm 18mm 24mm;
}

.page-running-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    border-bottom: 0.75pt solid #444;
    padding-bottom: 2.5mm;
    margin-bottom: 4mm;
    font-size: 8.5pt;
    color: #333;
    flex-shrink: 0;
}

.page-running-header span { color: #333; }

.page-body {
    width: 100%;
    flex: 1 1 auto;
    font-size: var(--doc-font-size);
    line-height: var(--doc-line-height);
}

.page-running-footer {
    margin-top: auto;
    padding-top: 3mm;
    text-align: center;
    font-size: 10pt;
    flex-shrink: 0;
}

/* ============================================================ */
/* GAYA KHUSUS SK KEPALA PUSKESMAS (LEX SPECIALIS)              */
/* ============================================================ */
.sk-kop-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 6px;
    border-bottom: 2.4pt solid #000;
    margin-bottom: 2px;
}

.sk-kop-double-line {
    border-bottom: 0.8pt solid #000;
    margin-bottom: 12px;
}

.sk-kop-logo {
    width: 21mm;
    height: 24mm;
    object-fit: contain;
    flex-shrink: 0;
}

.sk-kop-text {
    flex: 1;
    text-align: center;
    line-height: 1.2;
}

.sk-kop-pemda {
    font-size: 12pt;
    font-weight: bold;
    text-transform: uppercase;
}

.sk-kop-dinas {
    font-size: 13pt;
    font-weight: bold;
    text-transform: uppercase;
}

.sk-kop-pusk {
    font-size: 14pt;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.3px;
}

.sk-kop-addr {
    font-size: 8.8pt;
    margin-top: 2px;
    line-height: 1.25;
}

.sk-title-block {
    text-align: center;
    margin-bottom: 12px;
    line-height: 1.32;
}

.sk-title-line {
    font-weight: bold;
    text-transform: uppercase;
    font-size: var(--doc-font-size);
}

.sk-title-gap {
    height: 7px;
}

.sk-row-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    margin-bottom: 4px;
}

.sk-row-table td {
    vertical-align: top;
    font-size: var(--doc-font-size);
    line-height: var(--doc-line-height);
    padding: 1.5px 0;
}

.sk-col-lbl {
    width: 31mm;
    text-align: left;
}

.sk-col-colon {
    width: 5mm;
    text-align: center;
}

.sk-col-num {
    width: 7mm;
    text-align: left;
}

.sk-col-val {
    text-align: justify;
    word-wrap: break-word;
    overflow-wrap: break-word;
}

.sk-memutuskan {
    text-align: center;
    font-weight: bold;
    letter-spacing: 1px;
    margin: 10px 0 6px 0;
    font-size: var(--doc-font-size);
}

.sk-sig-wrap {
    margin-top: 14px;
    width: 100%;
    display: flex;
    justify-content: flex-end;
}

.sk-sig-box {
    width: 82mm;
    font-size: var(--doc-font-size);
    line-height: 1.3;
}

.sk-sig-meta-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 8px;
}

.sk-sig-meta-table td {
    padding: 1px 0;
    vertical-align: top;
    font-size: var(--doc-font-size);
}

.sk-sig-jabatan {
    text-align: center;
    font-weight: bold;
    text-transform: uppercase;
}

.sk-sig-space {
    height: 19mm;
}

/* LEX SPECIALIS: NAMA PEJABAT SK HURUF KAPITAL, TANPA GELAR, TANPA NIP, TANPA GARIS BAWAH */
.sk-sig-nama-lex {
    text-align: center;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.2px;
}

.sk-tembusan-wrap {
    margin-top: 14px;
    font-size: calc(var(--doc-font-size) - 1pt);
    line-height: 1.35;
}

.sk-tembusan-title {
    margin-bottom: 2px;
}

.sk-tembusan-list {
    margin-left: 18px;
}

/* LAMPIRAN SK */
.sk-lamp-header-wrap {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 14px;
}

.sk-lamp-header-box {
    width: 108mm;
    font-size: calc(var(--doc-font-size) - 1pt);
    line-height: 1.28;
}

.sk-lamp-header-table {
    width: 100%;
    border-collapse: collapse;
}

.sk-lamp-header-table td {
    vertical-align: top;
    padding: 1px 0;
}

.sk-lamp-title {
    text-align: center;
    font-weight: bold;
    text-transform: uppercase;
    margin-bottom: 12px;
    font-size: var(--doc-font-size);
    line-height: 1.35;
}

/* ============================================================ */
/* GAYA KHUSUS COVER & ISI PEDOMAN / PANDUAN AKREDITASI         */
/* ============================================================ */
.book-cover-frame {
    width: 100%;
    height: 100%;
    border: 2.2pt solid #000000;
    padding: 3.5px;
    display: flex;
    flex-direction: column;
}

.book-cover-inner {
    width: 100%;
    height: 100%;
    border: 0.8pt solid #000000;
    padding: 18mm 14mm 16mm 14mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    text-align: center;
}

.cover-top {
    width: 100%;
}

.cover-doc-type {
    font-size: 16pt;
    font-weight: bold;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin-bottom: 5mm;
}

.cover-doc-title {
    font-size: 16pt;
    font-weight: bold;
    text-transform: uppercase;
    line-height: 1.35;
    margin-bottom: 4mm;
}

.cover-doc-subtitle {
    font-size: 12pt;
    font-weight: normal;
    line-height: 1.35;
    margin-bottom: 5mm;
}

.cover-doc-nomor {
    display: inline-block;
    font-size: 11.5pt;
    font-weight: bold;
    border-top: 1pt solid #000;
    border-bottom: 1pt solid #000;
    padding: 2mm 6mm;
    margin-top: 2mm;
}

.cover-middle {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 6mm 0;
}

.cover-logo {
    width: 44mm;
    height: 48mm;
    object-fit: contain;
    margin-bottom: 8mm;
}

.cover-penyusun-lbl {
    font-size: 11pt;
    margin-bottom: 2mm;
}

.cover-penyusun-val {
    font-size: 12pt;
    font-weight: bold;
}

.cover-bottom {
    width: 100%;
    font-size: 13pt;
    font-weight: bold;
    text-transform: uppercase;
    line-height: 1.42;
}

.cover-tahun {
    margin-top: 3mm;
    font-size: 13.5pt;
    letter-spacing: 0.6px;
}

/* HALAMAN DEPAN PEDOMAN / PANDUAN */
.front-section-title {
    text-align: center;
    font-size: calc(var(--doc-font-size) + 1pt);
    font-weight: bold;
    text-transform: uppercase;
    margin-bottom: 10mm;
}

.pengesahan-meta-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 14mm;
}

.pengesahan-meta-table td {
    padding: 4px 2px;
    vertical-align: top;
    font-size: var(--doc-font-size);
    line-height: 1.4;
}

.pengesahan-sig-grid {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    margin-top: 10mm;
}

.pengesahan-sig-grid td {
    text-align: center;
    vertical-align: top;
    padding: 0 6mm;
    font-size: var(--doc-font-size);
    line-height: 1.35;
}

.pengesahan-sig-space {
    height: 22mm;
}

.pengesahan-sig-nama {
    font-weight: bold;
    text-decoration: underline;
}

.toc-table {
    width: 100%;
    border-collapse: collapse;
}

.toc-table td {
    padding: 3px 0;
    font-size: var(--doc-font-size);
    line-height: 1.38;
    vertical-align: bottom;
}

.toc-row-bab td {
    font-weight: bold;
    padding-top: 6px;
}

.toc-row-sub td:first-child {
    padding-left: 10mm;
}

.toc-title-cell {
    position: relative;
}

.toc-page-cell {
    width: 14mm;
    text-align: right;
    white-space: nowrap;
}

/* ISI BAB & SUB-BAB */
.book-bab-header {
    text-align: center;
    font-weight: bold;
    text-transform: uppercase;
    font-size: calc(var(--doc-font-size) + 1pt);
    line-height: 1.35;
    margin-top: 4mm;
    margin-bottom: 5mm;
}

.book-bab-header.is-first-on-page {
    margin-top: 0;
}

.book-sub-header {
    font-weight: bold;
    font-size: var(--doc-font-size);
    line-height: 1.38;
    margin-top: 4mm;
    margin-bottom: 2mm;
}

.doc-para {
    text-align: justify;
    margin-bottom: 2.5mm;
    line-height: var(--doc-line-height);
    white-space: pre-line;
}

.doc-para-indent {
    text-indent: 10mm;
}

.doc-list-item {
    display: flex;
    align-items: flex-start;
    gap: 5px;
    margin-bottom: 1.8mm;
    padding-left: 4mm;
    text-align: justify;
    line-height: var(--doc-line-height);
}

.doc-list-num {
    min-width: 6.5mm;
    flex-shrink: 0;
}

.doc-list-text {
    flex: 1;
    word-wrap: break-word;
    overflow-wrap: break-word;
}

/* TABEL KONTEN & LAMPIRAN */
.doc-content-table {
    width: 100%;
    border-collapse: collapse;
    margin: 3mm 0 4mm 0;
    table-layout: auto;
}

.doc-content-table th,
.doc-content-table td {
    border: 0.8pt solid #000000;
    padding: 4px 6px;
    font-size: calc(var(--doc-font-size) - 0.5pt);
    line-height: 1.3;
    vertical-align: top;
    word-wrap: break-word;
    overflow-wrap: break-word;
}

.doc-content-table th {
    background: #eeeeee;
    text-align: center;
    font-weight: bold;
}

/* MEDIA PRINT PRESISI */
@media print {
    html, body {
        background: #ffffff !important;
        margin: 0 !important;
        padding: 0 !important;
        width: var(--page-w) !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }

    .no-print,
    .navbar,
    .sidebar {
        display: none !important;
    }

    .main-container {
        display: block !important;
        padding: 0 !important;
        margin: 0 !important;
        max-width: none !important;
        width: auto !important;
    }

    .preview-area {
        display: block !important;
        background: #ffffff !important;
        padding: 0 !important;
        margin: 0 !important;
        border-radius: 0 !important;
        gap: 0 !important;
        overflow: visible !important;
        min-height: 0 !important;
    }

    .doc-page {
        box-shadow: none !important;
        margin: 0 !important;
        width: var(--page-w) !important;
        min-width: var(--page-w) !important;
        height: var(--page-h) !important;
        page-break-after: always;
        break-after: page;
        page-break-inside: avoid;
        break-inside: avoid;
        overflow: hidden !important;
    }

    .doc-page:last-child {
        page-break-after: auto !important;
        break-after: auto !important;
    }
}

@media (max-width: 1100px) {
    .main-container {
        grid-template-columns: 1fr;
    }
    .sidebar {
        position: static;
        max-height: none;
    }
}
