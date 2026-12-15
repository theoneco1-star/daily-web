/**
 * Daily Helper (일상의도움) — PDF ↔ Image Bulk Converter
 * 100% Client-Side In-Memory Execution (Zero Server Transmission)
 * Core Engines: Mozilla pdf.js v3.11, pdf-lib v1.17.1, JSZip v3.10.1, FileSaver.js, SortableJS
 */

(function () {
  'use strict';

  // ── Configure Mozilla pdf.js Worker ────────────────────────
  if (typeof window !== 'undefined' && window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  // ── Translation Dictionary ────────────────────────────────
  const i18n = {
    ko: {
      docTitle: 'PDF ↔ 이미지 변환기 · PDF 합치기(병합·묶음·분리) | 일상의도움 (Daily Helper)',
      metaDesc: '서버 업로드 없이 브라우저 메모리 안에서 여러 PDF 파일을 하나로 병합하거나, 여러 이미지를 PDF로 묶고, 다중 페이지 PDF를 고해상도 이미지(ZIP)로 즉시 분리·변환합니다. 100% 무료 무설치 웹 도구.',
      brand: '일상의도움',
      mainHub: '메인 허브',
      badgeNew: 'NEW',
      badgeFree: '무료 도구',
      badgeClientSide: '100% 브라우저 메모리 처리 (서버 전송 없음)',
      heroTitle: 'PDF ↔ 이미지 변환기 · 병합',
      heroSubtitle: '서버 업로드 없이 브라우저에서 여러 이미지를 하나의 PDF로 묶거나, 다중 페이지 PDF를 고해상도 이미지(ZIP)로 분리하고, 여러 PDF 파일을 하나로 무손실 병합합니다.',
      tabImgToPdf: '📷 이미지 여러 장 → 단일 PDF 묶기',
      tabPdfToImg: '📄 PDF 문서 → 개별 이미지 분리',
      tabMergePdf: '📑 여러 PDF → 단일 PDF 병합',

      // Feature 1: Image to PDF
      dropImgTitle: '이미지 파일들을 여기에 끌어다 놓으세요',
      dropImgDesc: '또는 클릭하여 파일을 선택하세요 (JPG, PNG, WEBP, GIF, BMP 등 다중 선택 가능)',
      selectImgBtn: '이미지 파일 선택',
      addMoreImgBtn: '＋ 이미지 추가',
      clearAllImgBtn: '전체 비우기',
      imgCountLabel: '선택된 이미지: {count}개',
      pageSizeLabel: '용지 규격 / 맞춤',
      pageA4Portrait: 'A4 세로 맞춤 (210×297mm)',
      pageA4Landscape: 'A4 가로 맞춤 (297×210mm)',
      pageFitImage: '원본 이미지 크기·비율 유지 (여백 없음)',
      pageA4Auto: 'A4 자동 방향 (종횡비 감지)',
      marginLabel: '용지 여백',
      marginNone: '여백 없음 (0mm)',
      marginSmall: '좁은 여백 (5mm)',
      marginNormal: '보통 여백 (10mm)',
      filenameLabel: 'PDF 저장 파일명',
      convertImgToPdfBtn: '✨ 단일 PDF 파일로 묶어서 다운로드',
      dragHint: '💡 마우스로 드래그하여 페이지 순서를 변경할 수 있습니다.',
      rotate90: '↻ 90° 회전',
      moveLeft: '◀ 앞',
      moveRight: '뒤 ▶',
      deleteItem: '삭제',
      processingImg: 'PDF 생성 중... ({current}/{total} 페이지)',
      imgProgressInitial: 'PDF 생성 중...',
      successPdfDownload: 'PDF 변환 완료! 다운로드가 시작되었습니다.',
      noImgWarning: '변환할 이미지를 먼저 1장 이상 추가해 주세요.',

      // Feature 2: PDF to Image
      dropPdfTitle: 'PDF 문서를 여기에 끌어다 놓으세요',
      dropPdfDesc: '또는 클릭하여 PDF 파일을 선택하세요 (다중 페이지 지원)',
      selectPdfBtn: 'PDF 파일 선택',
      changePdfBtn: '다른 PDF 선택',
      pdfDocLoading: '문서 로딩 중...',
      pdfInfo: '{name} ({pages}페이지, {size})',
      outFormatLabel: '출력 이미지 포맷',
      formatPng: 'PNG (무손실 고화질, 도면/텍스트 선명)',
      formatJpg: 'JPG (고압축, 사진 최적화)',
      resolutionLabel: '해상도 / 선명도 (DPI 배율)',
      scale2: '2.0x 고해상도 (FHD급 선명도 - 권장)',
      scale1: '1.0x 일반 해상도 (빠른 처리, 기본 크기)',
      scale15: '1.5x 표준 해상도 (빠른 처리)',
      scale3: '3.0x 초고해상도 (인쇄/정밀 도면용)',
      downloadAllBtn: '✨ 모든 페이지 일괄 다운로드 (ZIP)',
      downloadSingleBtn: '✨ 고해상도 이미지 다운로드 ({ext})',
      downloadThisPage: '이 페이지만 다운로드',
      renderingPages: 'PDF 페이지 렌더링 중... ({current}/{total})',
      pdfProgressInitial: '렌더링 중...',
      compressingZip: 'ZIP 압축 파일 패키징 중... ({percent}%)',
      successImgDownload: '이미지 변환 완료! 다운로드가 시작되었습니다.',
      noPdfWarning: '변환할 PDF 파일을 먼저 선택해 주세요.',
      onlyPdfWarning: 'PDF 파일만 업로드할 수 있습니다.',
      errorPdfRender: 'PDF 렌더링 오류: ',
      errorImgBatch: '이미지 일괄 다운로드 오류: ',
      errorPdfLibNotLoaded: 'PDF-lib 라이브러리가 로드되지 않았습니다.',

      // Feature 3: Merge Multiple PDFs
      dropMergePdfTitle: '병합할 PDF 파일들을 여기에 끌어다 놓으세요',
      dropMergePdfDesc: '또는 클릭하여 여러 PDF 파일을 선택하세요 (원본 화질·벡터 100% 무손실 병합)',
      selectMergePdfBtn: 'PDF 파일 여러 개 선택',
      addMorePdfBtn: '+ PDF 파일 추가',
      clearAllPdfBtn: '전체 초기화',
      mergeCountLabel: '선택된 PDF: {count}개 (총 {pages}페이지)',
      mergeDragHint: '💡 드래그하거나 [위로 ▲ / 아래로 ▼] 버튼으로 병합 순서를 변경할 수 있습니다.',
      mergeFilenameLabel: '병합 PDF 저장 파일명',
      mergeLosslessHint: '원본 텍스트·도면 벡터·해상도 손실 없이 지정된 순서대로 결합됩니다.',
      mergePdfBtn: '📑 PDF 하나로 병합 및 다운로드',
      mergeProgressInitial: 'PDF 병합 중...',
      mergingPdfStep: 'PDF 병합 중... ({current}/{total} 파일 처리)',
      mergeSavingPdf: '병합된 PDF 파일 생성 중...',
      mergeSuccessDownload: 'PDF 병합 완료! 총 {pages}페이지 문서 다운로드가 시작되었습니다.',
      mergeNoPdfWarning: '병합할 PDF 파일을 먼저 1개 이상 추가해 주세요.',
      mergeInvalidPdfError: '"{name}" 파일을 읽을 수 없습니다 (손상되었거나 암호화된 PDF).',
      mergePagesUnit: '{pages}페이지',
      moveUpBtn: '위로 ▲',
      moveDownBtn: '아래로 ▼',
      loadingPdfMeta: 'PDF 파일 분석 중...',

      // Notices
      noticeTitle: '안내 및 보안 보증',
      notice1: '<strong>100% 브라우저 로컬 처리:</strong> 모든 변환 및 PDF 병합은 사용자의 PC/스마트폰 브라우저 메모리 안에서 단독 실행되며, 서버로 파일이 전혀 업로드되지 않습니다.',
      notice2: '<strong>다양한 포맷 완벽 지원:</strong> JPG, PNG는 물론 최신 웹 규격인 WEBP, GIF, BMP 등도 브라우저 캔버스 엔진을 통해 손실 없이 고화질 PDF로 묶을 수 있습니다.',
      notice3: '<strong>초고해상도 렌더링:</strong> 다중 페이지 PDF를 변환할 때 scale 2.0 이상의 고해상도 캔버스로 렌더링하여 작은 글씨와 도면 선도 흐려짐 없이 선명하게 유지됩니다.',
      notice4: '<strong>원본 무손실 PDF 병합:</strong> 여러 개의 PDF 문서를 하나로 합칠 때 pdf-lib 엔진으로 원본 페이지를 직접 복사하므로 화질 저하나 벡터·텍스트 데이터 손실이 전혀 없습니다.',

      // Footer
      footerHome: '홈 (메인 허브)',
      footerAbout: '소개',
      footerPrivacy: '개인정보처리방침',
      footerTerms: '이용약관',
      footerContact: '문의하기',
      footerCopyright: '© 2026 일상의도움 (Daily Helper). All rights reserved.'
    },
    en: {
      docTitle: 'PDF ↔ Image Converter & PDF Merger (Combine & Extract) | Daily Helper',
      metaDesc: 'Merge multiple PDF files into one lossless document, combine images into a single PDF, or extract multi-page PDFs into high-resolution images (ZIP) right in your browser with zero server uploads.',
      brand: 'Daily Helper',
      mainHub: 'Main Hub',
      badgeNew: 'NEW',
      badgeFree: 'Free Tool',
      badgeClientSide: '100% Client-Side In-Memory (Zero Server Upload)',
      heroTitle: 'PDF ↔ Image Converter & Merger',
      heroSubtitle: 'Combine multiple images into a single PDF, extract multi-page PDFs into high-resolution images (ZIP), or merge multiple PDF files losslessly right in your browser.',
      tabImgToPdf: '📷 Multiple Images to Single PDF',
      tabPdfToImg: '📄 Multi-page PDF to Images',
      tabMergePdf: '📑 Merge Multiple PDFs',

      // Feature 1: Image to PDF
      dropImgTitle: 'Drag & drop image files here',
      dropImgDesc: 'or click to browse files (Supports JPG, PNG, WEBP, GIF, BMP, etc.)',
      selectImgBtn: 'Select Images',
      addMoreImgBtn: '＋ Add More Images',
      clearAllImgBtn: 'Clear All',
      imgCountLabel: 'Selected Images: {count}',
      pageSizeLabel: 'Page Size / Layout',
      pageA4Portrait: 'A4 Portrait (210×297mm)',
      pageA4Landscape: 'A4 Landscape (297×210mm)',
      pageFitImage: 'Fit to Original Image (No margin)',
      pageA4Auto: 'A4 Auto Orientation',
      marginLabel: 'Page Margins',
      marginNone: 'No Margin (0mm)',
      marginSmall: 'Small (5mm)',
      marginNormal: 'Normal (10mm)',
      filenameLabel: 'Output PDF Filename',
      convertImgToPdfBtn: '✨ Combine & Download PDF',
      dragHint: '💡 Drag and drop cards to reorder pages.',
      rotate90: '↻ Rotate 90°',
      moveLeft: '◀ Prev',
      moveRight: 'Next ▶',
      deleteItem: 'Delete',
      processingImg: 'Generating PDF... ({current}/{total} pages)',
      imgProgressInitial: 'Generating PDF...',
      successPdfDownload: 'PDF conversion completed! Download started.',
      noImgWarning: 'Please add at least one image file first.',

      // Feature 2: PDF to Image
      dropPdfTitle: 'Drag & drop a PDF file here',
      dropPdfDesc: 'or click to browse files (Supports multi-page PDF)',
      selectPdfBtn: 'Select PDF File',
      changePdfBtn: 'Change PDF',
      pdfDocLoading: 'Loading document...',
      pdfInfo: '{name} ({pages} pages, {size})',
      outFormatLabel: 'Output Image Format',
      formatPng: 'PNG (Lossless, sharp lines/text)',
      formatJpg: 'JPG (High compression, photo optimized)',
      resolutionLabel: 'Resolution / Clarity (DPI Scale)',
      scale2: '2.0x High Resolution (FHD - Recommended)',
      scale1: '1.0x Standard (Fast processing)',
      scale15: '1.5x Standard Resolution (Faster)',
      scale3: '3.0x Ultra-HD (Print & precise CAD)',
      downloadAllBtn: '✨ Download All Pages as ZIP',
      downloadSingleBtn: '✨ Download High-Res Image ({ext})',
      downloadThisPage: 'Download this page',
      renderingPages: 'Rendering PDF pages... ({current}/{total})',
      pdfProgressInitial: 'Rendering pages...',
      compressingZip: 'Packaging ZIP file... ({percent}%)',
      successImgDownload: 'Image conversion completed! Download started.',
      noPdfWarning: 'Please select a PDF file first.',
      onlyPdfWarning: 'Please upload a PDF file only.',
      errorPdfRender: 'PDF rendering error: ',
      errorImgBatch: 'Image batch download error: ',
      errorPdfLibNotLoaded: 'PDF-lib library failed to load.',

      // Feature 3: Merge Multiple PDFs
      dropMergePdfTitle: 'Drag & drop PDF files to merge here',
      dropMergePdfDesc: 'or click to select multiple PDF files (100% lossless vector & quality preservation)',
      selectMergePdfBtn: 'Select Multiple PDFs',
      addMorePdfBtn: '+ Add More PDFs',
      clearAllPdfBtn: 'Clear All',
      mergeCountLabel: 'Selected PDFs: {count} ({pages} pages total)',
      mergeDragHint: '💡 Drag cards or use [Up ▲ / Down ▼] buttons to reorder PDFs before merging.',
      mergeFilenameLabel: 'Merged PDF Filename',
      mergeLosslessHint: 'Pages are copied directly in order with zero loss of text, vector lines, or image quality.',
      mergePdfBtn: '📑 Merge & Download Single PDF',
      mergeProgressInitial: 'Merging PDFs...',
      mergingPdfStep: 'Merging PDFs... ({current}/{total} files)',
      mergeSavingPdf: 'Finalizing merged PDF...',
      mergeSuccessDownload: 'PDF merge complete! Downloading {pages}-page document.',
      mergeNoPdfWarning: 'Please add at least one PDF file to merge.',
      mergeInvalidPdfError: 'Could not read "{name}" (corrupted or password-protected PDF).',
      mergePagesUnit: '{pages} pages',
      moveUpBtn: 'Up ▲',
      moveDownBtn: 'Down ▼',
      loadingPdfMeta: 'Analyzing PDF files...',

      // Notices
      noticeTitle: 'Security & Info Guide',
      notice1: '<strong>100% Client-side Local Processing:</strong> All conversions and PDF merges run entirely inside your device\'s browser memory. Your files are never uploaded to any server.',
      notice2: '<strong>Universal Format Support:</strong> JPG, PNG, WEBP, GIF, and BMP can all be converted and combined into high-quality PDFs with zero compression loss.',
      notice3: '<strong>Ultra-clear Rendering:</strong> Multi-page PDFs are rendered on high-density canvases (scale 2.0+) ensuring crisp text and fine CAD line-art.',
      notice4: '<strong>Lossless PDF Merging:</strong> Multiple PDF documents are combined directly at the page level using pdf-lib, preserving 100% of original quality, selectable text, and vector graphics.',

      // Footer
      footerHome: 'Home (Main Hub)',
      footerAbout: 'About',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerContact: 'Contact Us',
      footerCopyright: '© 2026 Daily Helper. All rights reserved.'
    }
  };

  // ── Language Retrieval & Global State ─────────────────────
  function getInitialLanguage() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const paramLang = urlParams.get('lang');
      if (paramLang && String(paramLang).toLowerCase().trim() === 'en') return 'en';
      if (paramLang && String(paramLang).toLowerCase().trim() === 'ko') return 'ko';
      const saved = localStorage.getItem('site_lang') ||
                    localStorage.getItem('dh_lang') ||
                    localStorage.getItem('lang') ||
                    localStorage.getItem('selectedLang');
      if (saved && String(saved).toLowerCase().trim() === 'en') {
        return 'en';
      }
      return 'ko';
    } catch (_) {
      return 'ko';
    }
  }

  const state = {
    lang: getInitialLanguage(),
    activeTab: 'img-to-pdf', // 'img-to-pdf' | 'pdf-to-img' | 'merge-pdf'
    
    // Feature 1: Image to PDF
    images: [], // { id, file, name, size, width, height, rotation, dataUrl }
    sortableInstance: null,
    
    // Feature 2: PDF to Image
    pdfFile: null,
    pdfDoc: null,
    pdfPages: [], // { pageNum, width, height, canvas, dataUrl, blob }

    // Feature 3: Merge Multiple PDFs
    mergePdfs: [], // { id, file, name, size, pageCount, arrayBuffer }
    mergeSortableInstance: null,
    
    isProcessing: false
  };

  // ── Helpers ───────────────────────────────────────────────
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTodayDateString() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}${m}${d}`;
  }

  function ensurePdfExtension(name) {
    if (!name) return `merged_document_${getTodayDateString()}.pdf`;
    return name.toLowerCase().endsWith('.pdf') ? name : `${name}.pdf`;
  }
  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  function sanitizeFilename(name, fallback) {
    if (!name) return fallback;
    return name.replace(/[\\/:*?"<>|]/g, '_').trim() || fallback;
  }

  function getBaseFilename(fullname) {
    if (!fullname) return 'document';
    const lastDot = fullname.lastIndexOf('.');
    return lastDot !== -1 ? fullname.substring(0, lastDot) : fullname;
  }

  function showToast(msg, isError = false) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.textContent = msg;
    toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl z-50 transition-all duration-300 ${
      isError ? 'bg-rose-600 text-white' : 'bg-slate-800 text-white border border-slate-700 shadow-indigo-500/20'
    }`;
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%, 0)';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translate(-50%, 20px)';
    }, 3200);
  }

  // ── Language Toggle & Translation ─────────────────────────
  function t(key, vars = {}) {
    const dict = i18n[state.lang] || i18n.ko;
    let text = dict[key] !== undefined ? dict[key] : (i18n.ko[key] !== undefined ? i18n.ko[key] : key);
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return text;
  }

  function updateUiLanguage() {
    document.title = t('docTitle');
    document.documentElement.lang = state.lang;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('metaDesc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        const val = t(key);
        if (typeof val === 'string' && val.includes('<') && val.includes('>')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    // Update Language Buttons
    const btnKo = document.getElementById('lang-btn-ko');
    const btnEn = document.getElementById('lang-btn-en');
    if (btnKo && btnEn) {
      if (state.lang === 'ko') {
        btnKo.className = 'px-2.5 py-1 rounded-md text-xs font-bold bg-indigo-600 text-white shadow-sm cursor-pointer';
        btnEn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer';
      } else {
        btnEn.className = 'px-2.5 py-1 rounded-md text-xs font-bold bg-indigo-600 text-white shadow-sm cursor-pointer';
        btnKo.className = 'px-2.5 py-1 rounded-md text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer';
      }
    }

    renderImageCount();
    renderPdfInfo();
    updateDownloadBtnLabel();
    if (state.images.length > 0) {
      renderImageGrid();
    }
    renderMergePdfCount();
    if (state.mergePdfs.length > 0) {
      renderMergePdfList();
    }
  }

  function switchLanguage(lang) {
    const target = (lang || '').toLowerCase().trim() === 'en' ? 'en' : 'ko';
    state.lang = target;
    try {
      localStorage.setItem('site_lang', target);
      localStorage.setItem('dh_lang', target);
      localStorage.setItem('lang', target);
      localStorage.setItem('selectedLang', target);
    } catch (_) {}
    updateUiLanguage();
  }

  // Expose both switchLanguage and setLanguage globally for full compatibility
  window.switchLanguage = switchLanguage;
  window.setLanguage = switchLanguage;

  // ── Dark / Light Mode Toggle ───────────────────────────────
  function updateDarkToggleIcon(isDark) {
    const iconSun = document.getElementById('theme-icon-sun');
    const iconMoon = document.getElementById('theme-icon-moon');
    if (iconSun && iconMoon) {
      if (isDark) {
        iconSun.classList.add('hidden');
        iconMoon.classList.remove('hidden');
      } else {
        iconSun.classList.remove('hidden');
        iconMoon.classList.add('hidden');
      }
    }
  }

  window.toggleDarkMode = function () {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('dh_dark', isDark ? 'true' : 'false');
    } catch (_) {}
    updateDarkToggleIcon(isDark);
  };

  // ── Tab Switching ──────────────────────────────────────────
  window.switchTab = function (tabName) {
    const validTabs = ['img-to-pdf', 'pdf-to-img', 'merge-pdf'];
    const target = validTabs.includes(tabName) ? tabName : 'img-to-pdf';
    state.activeTab = target;

    const inactiveCls = 'sm:flex-1 py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm md:text-base flex items-center justify-center gap-2 whitespace-nowrap transition-all bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 cursor-pointer';
    const activeStyles = {
      'img-to-pdf': 'sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm md:text-base flex items-center justify-center gap-2 whitespace-nowrap transition-all bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 cursor-pointer',
      'pdf-to-img': 'sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm md:text-base flex items-center justify-center gap-2 whitespace-nowrap transition-all bg-teal-600 text-white shadow-lg shadow-teal-600/30 cursor-pointer',
      'merge-pdf': 'sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm md:text-base flex items-center justify-center gap-2 whitespace-nowrap transition-all bg-violet-600 text-white shadow-lg shadow-violet-600/30 cursor-pointer'
    };

    const tabMap = {
      'img-to-pdf': { btn: document.getElementById('tab-btn-img-to-pdf'), panel: document.getElementById('panel-img-to-pdf') },
      'pdf-to-img': { btn: document.getElementById('tab-btn-pdf-to-img'), panel: document.getElementById('panel-pdf-to-img') },
      'merge-pdf': { btn: document.getElementById('tab-btn-merge-pdf'), panel: document.getElementById('panel-merge-pdf') }
    };

    for (const key of validTabs) {
      const entry = tabMap[key];
      const isSelected = key === target;
      if (entry.btn) {
        entry.btn.className = isSelected ? activeStyles[key] : inactiveCls;
        entry.btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        if (isSelected && typeof entry.btn.scrollIntoView === 'function') {
          try {
            entry.btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          } catch (_) {}
        }
      }
      if (entry.panel) {
        entry.panel.classList.toggle('hidden', !isSelected);
      }
    }
  };

  function initTabKeyboardNav() {
    const tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const idToKey = {
      'tab-btn-img-to-pdf': 'img-to-pdf',
      'tab-btn-pdf-to-img': 'pdf-to-img',
      'tab-btn-merge-pdf': 'merge-pdf'
    };
    tablist.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      else return;

      e.preventDefault();
      const nextTab = tabs[nextIdx];
      nextTab.focus();
      const tabKey = idToKey[nextTab.id];
      if (tabKey) window.switchTab(tabKey);
    });
  }

  // ═════════════════════════════════════════════════════════════
  // FEATURE 1: IMAGE TO SINGLE PDF (묶음 변환)
  // ═════════════════════════════════════════════════════════════

  function initImageDropZone() {
    const dropZone = document.getElementById('img-dropzone');
    const fileInput = document.getElementById('img-file-input');
    const selectBtn = document.getElementById('img-select-btn');
    const addMoreBtn = document.getElementById('img-add-more-btn');
    const clearAllBtn = document.getElementById('img-clear-all-btn');

    if (selectBtn && fileInput) {
      selectBtn.addEventListener('click', () => fileInput.click());
    }
    if (addMoreBtn && fileInput) {
      addMoreBtn.addEventListener('click', () => fileInput.click());
    }
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', clearAllImages);
    }

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
          handleImageFiles(Array.from(e.target.files));
          fileInput.value = '';
        }
      });
    }

    if (dropZone) {
      ['dragenter', 'dragover'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.add('border-indigo-500', 'bg-indigo-950/20');
        });
      });

      ['dragleave', 'drop'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.remove('border-indigo-500', 'bg-indigo-950/20');
        });
      });

      dropZone.addEventListener('drop', (e) => {
        const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'));
        if (files.length > 0) {
          handleImageFiles(files);
        } else {
          showToast(state.lang === 'ko' ? '유효한 이미지 파일을 추가해 주세요.' : 'Please add valid image files.', true);
        }
      });
    }
  }

  async function handleImageFiles(files) {
    const validFiles = files.filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) return;

    for (const file of validFiles) {
      const item = await readFileAsImageItem(file);
      state.images.push(item);
    }

    updateImageSectionVisibility();
    renderImageGrid();
    renderImageCount();
  }

  function readFileAsImageItem(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        const img = new Image();
        img.onload = () => {
          resolve({
            id: 'img_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            file: file,
            name: file.name,
            size: file.size,
            width: img.naturalWidth,
            height: img.naturalHeight,
            rotation: 0,
            dataUrl: dataUrl
          });
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function updateImageSectionVisibility() {
    const emptyZone = document.getElementById('img-dropzone');
    const contentArea = document.getElementById('img-content-area');

    if (state.images.length === 0) {
      emptyZone.classList.remove('hidden');
      contentArea.classList.add('hidden');
    } else {
      emptyZone.classList.add('hidden');
      contentArea.classList.remove('hidden');
    }
  }

  function renderImageCount() {
    const badge = document.getElementById('img-count-badge');
    if (badge) {
      badge.textContent = t('imgCountLabel', { count: state.images.length });
    }
  }

  function clearAllImages() {
    state.images = [];
    updateImageSectionVisibility();
    renderImageGrid();
    renderImageCount();
  }

  function renderImageGrid() {
    const grid = document.getElementById('img-grid');
    if (!grid) return;
    grid.innerHTML = '';

    state.images.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'group relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-2 flex flex-col gap-2 shadow-md hover:border-slate-700 transition-all';
      card.setAttribute('data-id', item.id);

      card.innerHTML = `
        <div class="relative w-full aspect-[4/3] bg-slate-950 rounded-lg overflow-hidden flex items-center justify-center card-thumbnail-wrap cursor-grab active:cursor-grabbing border border-slate-800/80">
          <img src="${item.dataUrl}" alt="${item.name}" class="max-w-[90%] max-h-[90%] object-contain pointer-events-none select-none transition-transform duration-200" style="transform: rotate(${item.rotation}deg);" />
          <div class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-slate-900/90 text-indigo-400 border border-slate-700/80 font-mono shadow-sm">
            #${index + 1}
          </div>
        </div>
        <div class="flex flex-col px-1">
          <span class="text-xs font-semibold text-slate-200 truncate" title="${item.name}">${item.name}</span>
          <span class="text-[11px] text-slate-500 font-mono">${formatBytes(item.size)} · ${item.width}×${item.height}</span>
        </div>
        <div class="flex items-center justify-between gap-1 p-1 bg-slate-950/60 rounded-lg border border-slate-800/60 mt-auto">
          <button type="button" class="btn-rotate p-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer" title="${t('rotate90')}">
            ↻ 90°
          </button>
          <div class="flex items-center gap-0.5">
            <button type="button" class="btn-prev p-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-bold transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer" ${index === 0 ? 'disabled' : ''} title="${t('moveLeft')}">
              ◀
            </button>
            <button type="button" class="btn-next p-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-bold transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer" ${index === state.images.length - 1 ? 'disabled' : ''} title="${t('moveRight')}">
              ▶
            </button>
          </div>
          <button type="button" class="btn-delete p-1 rounded-md bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 hover:text-rose-200 text-xs font-bold transition-colors cursor-pointer" title="${t('deleteItem')}">
            ✕
          </button>
        </div>
      `;

      // Event Listeners for actions
      card.querySelector('.btn-rotate').addEventListener('click', (e) => {
        e.stopPropagation();
        item.rotation = (item.rotation + 90) % 360;
        renderImageGrid();
      });

      card.querySelector('.btn-delete').addEventListener('click', (e) => {
        e.stopPropagation();
        state.images = state.images.filter((img) => img.id !== item.id);
        updateImageSectionVisibility();
        renderImageGrid();
        renderImageCount();
      });

      card.querySelector('.btn-prev').addEventListener('click', (e) => {
        e.stopPropagation();
        if (index > 0) {
          const temp = state.images[index - 1];
          state.images[index - 1] = state.images[index];
          state.images[index] = temp;
          renderImageGrid();
        }
      });

      card.querySelector('.btn-next').addEventListener('click', (e) => {
        e.stopPropagation();
        if (index < state.images.length - 1) {
          const temp = state.images[index + 1];
          state.images[index + 1] = state.images[index];
          state.images[index] = temp;
          renderImageGrid();
        }
      });

      grid.appendChild(card);
    });

    // Initialize SortableJS
    if (window.Sortable && !state.sortableInstance) {
      state.sortableInstance = new window.Sortable(grid, {
        animation: 180,
        ghostClass: 'opacity-40',
        chosenClass: 'scale-105',
        dragClass: 'shadow-2xl',
        handle: '.card-thumbnail-wrap',
        onEnd: function (evt) {
          if (evt.oldIndex !== evt.newIndex) {
            const moved = state.images.splice(evt.oldIndex, 1)[0];
            state.images.splice(evt.newIndex, 0, moved);
            renderImageGrid();
          }
        }
      });
    }
  }

  // Convert Images to Single PDF via pdf-lib
  window.convertImagesToPdf = async function () {
    if (state.images.length === 0) {
      showToast(t('noImgWarning'), true);
      return;
    }
    if (state.isProcessing) return;
    state.isProcessing = true;

    const convertBtn = document.getElementById('btn-convert-img-to-pdf');
    const progressBar = document.getElementById('img-progress-bar');
    const progressText = document.getElementById('img-progress-text');
    const progressContainer = document.getElementById('img-progress-container');

    convertBtn.disabled = true;
    progressContainer.classList.remove('hidden');

    try {
      const PDFLib = window.PDFLib;
      if (!PDFLib || !PDFLib.PDFDocument) {
        throw new Error(t('errorPdfLibNotLoaded'));
      }

      const pdfDoc = await PDFLib.PDFDocument.create();

      const layout = document.getElementById('img-page-size').value;
      const marginType = document.getElementById('img-margin').value;

      let marginPt = 0;
      if (marginType === 'small') marginPt = 14.17; // ~5mm
      else if (marginType === 'normal') marginPt = 28.35; // ~10mm

      const A4_W = 595.28;
      const A4_H = 841.89;

      const total = state.images.length;

      for (let i = 0; i < total; i++) {
        const item = state.images[i];
        const percent = Math.round(((i + 1) / total) * 100);
        progressBar.style.width = percent + '%';
        progressText.textContent = t('processingImg', { current: i + 1, total });

        const renderedCanvas = await renderRotatedImageToCanvas(item.dataUrl, item.rotation);
        const imgBuffer = await canvasToArrayBuffer(renderedCanvas, 'image/jpeg', 0.95);
        const embeddedImage = await pdfDoc.embedJpg(imgBuffer);

        const imgW = embeddedImage.width;
        const imgH = embeddedImage.height;

        let pageW, pageH;
        if (layout === 'a4-portrait') {
          pageW = A4_W;
          pageH = A4_H;
        } else if (layout === 'a4-landscape') {
          pageW = A4_H;
          pageH = A4_W;
        } else if (layout === 'a4-auto') {
          if (imgW > imgH) {
            pageW = A4_H;
            pageH = A4_W;
          } else {
            pageW = A4_W;
            pageH = A4_H;
          }
        } else {
          // fit-image
          pageW = imgW + marginPt * 2;
          pageH = imgH + marginPt * 2;
        }

        const page = pdfDoc.addPage([pageW, pageH]);

        const availW = Math.max(10, pageW - marginPt * 2);
        const availH = Math.max(10, pageH - marginPt * 2);

        const scale = Math.min(availW / imgW, availH / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;

        const x = marginPt + (availW - drawW) / 2;
        const y = marginPt + (availH - drawH) / 2;

        page.drawImage(embeddedImage, {
          x,
          y,
          width: drawW,
          height: drawH
        });
      }

      const pdfBytes = await pdfDoc.save();
      const filenameInput = document.getElementById('img-pdf-filename');
      const filename = sanitizeFilename(filenameInput ? filenameInput.value : '', 'combined_images.pdf');

      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      if (window.saveAs) {
        window.saveAs(blob, filename);
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
      }

      showToast(t('successPdfDownload'));
    } catch (err) {
      console.error(err);
      showToast('Error: ' + (err.message || err), true);
    } finally {
      state.isProcessing = false;
      convertBtn.disabled = false;
      setTimeout(() => {
        progressContainer.classList.add('hidden');
        progressBar.style.width = '0%';
      }, 1000);
    }
  };

  function renderRotatedImageToCanvas(dataUrl, rotation) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const rad = (rotation * Math.PI) / 180;

        if (rotation === 90 || rotation === 270) {
          canvas.width = img.naturalHeight;
          canvas.height = img.naturalWidth;
        } else {
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
        }

        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(rad);
        ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

        resolve(canvas);
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  function canvasToArrayBuffer(canvas, type = 'image/jpeg', quality = 0.95) {
    return new Promise((resolve) => {
      canvas.toBlob(
        async (blob) => {
          const buffer = await blob.arrayBuffer();
          resolve(new Uint8Array(buffer));
        },
        type,
        quality
      );
    });
  }

  // ═════════════════════════════════════════════════════════════
  // FEATURE 2: PDF TO IMAGES (다중 페이지 분리)
  // ═════════════════════════════════════════════════════════════

  function initPdfDropZone() {
    const dropZone = document.getElementById('pdf-dropzone');
    const fileInput = document.getElementById('pdf-file-input');
    const selectBtn = document.getElementById('pdf-select-btn');
    const changeBtn = document.getElementById('pdf-change-btn');

    if (selectBtn && fileInput) {
      selectBtn.addEventListener('click', () => fileInput.click());
    }
    if (changeBtn && fileInput) {
      changeBtn.addEventListener('click', () => fileInput.click());
    }

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handlePdfFile(e.target.files[0]);
          fileInput.value = '';
        }
      });
    }

    if (dropZone) {
      ['dragenter', 'dragover'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.add('border-indigo-500', 'bg-indigo-950/20');
        });
      });

      ['dragleave', 'drop'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.remove('border-indigo-500', 'bg-indigo-950/20');
        });
      });

      dropZone.addEventListener('drop', (e) => {
        const file = Array.from(e.dataTransfer.files).find((f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'));
        if (file) {
          handlePdfFile(file);
        } else {
          showToast(t('onlyPdfWarning'), true);
        }
      });
    }
  }

  async function handlePdfFile(file) {
    state.pdfFile = file;
    state.pdfPages = [];

    const emptyZone = document.getElementById('pdf-dropzone');
    const contentZone = document.getElementById('pdf-content-area');
    emptyZone.classList.add('hidden');
    contentZone.classList.remove('hidden');

    renderPdfInfo();
    await renderAllPdfPages();
  }

  function renderPdfInfo() {
    const infoEl = document.getElementById('pdf-info-badge');
    if (!infoEl) return;
    if (!state.pdfFile) {
      infoEl.textContent = t('pdfDocLoading');
      return;
    }

    infoEl.textContent = t('pdfInfo', {
      name: state.pdfFile.name,
      pages: state.pdfDoc ? state.pdfDoc.numPages : '...',
      size: formatBytes(state.pdfFile.size)
    });
  }

  async function renderAllPdfPages() {
    if (!state.pdfFile) return;
    const grid = document.getElementById('pdf-preview-grid');
    const progressBar = document.getElementById('pdf-progress-bar');
    const progressText = document.getElementById('pdf-progress-text');
    const progressContainer = document.getElementById('pdf-progress-container');
    const downloadBtn = document.getElementById('btn-download-pdf-images');

    downloadBtn.disabled = true;
    progressContainer.classList.remove('hidden');
    grid.innerHTML = '';
    state.pdfPages = [];

    try {
      const pdfjsLib = window.pdfjsLib;
      if (!pdfjsLib) {
        throw new Error('Mozilla pdf.js 라이브러리가 로드되지 않았습니다.');
      }

      const fileBuffer = await state.pdfFile.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: fileBuffer });
      state.pdfDoc = await loadingTask.promise;

      renderPdfInfo();

      const numPages = state.pdfDoc.numPages;
      const scale = parseFloat(document.getElementById('pdf-scale').value) || 2.0;

      for (let pageNum = 1; pageNum <= numPages; pageNum++) {
        const percent = Math.round((pageNum / numPages) * 100);
        progressBar.style.width = percent + '%';
        progressText.textContent = t('renderingPages', { current: pageNum, total: numPages });

        const page = await state.pdfDoc.getPage(pageNum);
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvasContext: ctx,
          viewport: viewport
        }).promise;

        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

        state.pdfPages.push({
          pageNum,
          width: Math.round(viewport.width),
          height: Math.round(viewport.height),
          canvas,
          dataUrl
        });

        addPdfPageCard(pageNum, Math.round(viewport.width), Math.round(viewport.height), dataUrl);
      }

      updateDownloadBtnLabel();
    } catch (err) {
      console.error(err);
      showToast(t('errorPdfRender') + (err.message || err), true);
    } finally {
      downloadBtn.disabled = false;
      setTimeout(() => {
        progressContainer.classList.add('hidden');
        progressBar.style.width = '0%';
      }, 600);
    }
  }

  function addPdfPageCard(pageNum, width, height, dataUrl) {
    const grid = document.getElementById('pdf-preview-grid');
    if (!grid) return;

    const card = document.createElement('div');
    card.className = 'group relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-2.5 flex flex-col gap-2 hover:border-slate-700 transition-all';

    card.innerHTML = `
      <div class="relative w-full aspect-[4/3] bg-slate-950 rounded-lg overflow-hidden flex items-center justify-center border border-slate-800/80">
        <img src="${dataUrl}" alt="Page ${pageNum}" class="max-w-[90%] max-h-[90%] object-contain select-none" />
        <div class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-slate-900/90 text-teal-400 border border-slate-700/80 font-mono shadow-sm">
          P. ${pageNum}
        </div>
      </div>
      <div class="flex items-center justify-between text-[11px] text-slate-400 font-mono px-0.5">
        <span>${width} × ${height} px</span>
      </div>
      <button type="button" class="btn-single-download w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 mt-auto border border-slate-700/80 cursor-pointer">
        <span>⬇</span>
        <span data-i18n="downloadThisPage">${t('downloadThisPage')}</span>
      </button>
    `;

    card.querySelector('.btn-single-download').addEventListener('click', () => {
      downloadSinglePage(pageNum);
    });

    grid.appendChild(card);
  }

  function updateDownloadBtnLabel() {
    const downloadBtn = document.getElementById('btn-download-pdf-images');
    if (!downloadBtn) return;

    const format = (document.getElementById('pdf-format')?.value || 'png').toUpperCase();
    const totalPages = state.pdfPages.length;

    if (state.pdfDoc && totalPages === 1) {
      downloadBtn.innerHTML = `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
        </svg>
        <span>${t('downloadSingleBtn', { ext: format })}</span>
      `;
    } else {
      downloadBtn.innerHTML = `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
        </svg>
        <span data-i18n="downloadAllBtn">${t('downloadAllBtn')}</span>
      `;
    }
  }

  // Download a single page immediately
  async function downloadSinglePage(pageNum) {
    const pageItem = state.pdfPages.find((p) => p.pageNum === pageNum);
    if (!pageItem || !pageItem.canvas) return;

    const format = document.getElementById('pdf-format').value;
    const isPng = format === 'png';
    const mime = isPng ? 'image/png' : 'image/jpeg';
    const ext = isPng ? 'png' : 'jpg';
    const quality = isPng ? undefined : 0.95;

    const base = getBaseFilename(state.pdfFile ? state.pdfFile.name : 'page');
    const filename = `${base}_p${String(pageNum).padStart(2, '0')}.${ext}`;

    pageItem.canvas.toBlob(
      (blob) => {
        if (window.saveAs) {
          window.saveAs(blob, filename);
        } else {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = filename;
          a.click();
        }
        showToast(t('successImgDownload'));
      },
      mime,
      quality
    );
  }

  // Download all pages packaged as ZIP
  window.downloadPdfImages = async function () {
    if (!state.pdfFile || !state.pdfDoc || state.pdfPages.length === 0) {
      showToast(t('noPdfWarning'), true);
      return;
    }
    if (state.isProcessing) return;
    state.isProcessing = true;

    const downloadBtn = document.getElementById('btn-download-pdf-images');
    const progressBar = document.getElementById('pdf-progress-bar');
    const progressText = document.getElementById('pdf-progress-text');
    const progressContainer = document.getElementById('pdf-progress-container');

    downloadBtn.disabled = true;
    progressContainer.classList.remove('hidden');

    try {
      const format = document.getElementById('pdf-format').value;
      const isPng = format === 'png';
      const mime = isPng ? 'image/png' : 'image/jpeg';
      const ext = isPng ? 'png' : 'jpg';
      const quality = isPng ? undefined : 0.95;
      const baseName = getBaseFilename(state.pdfFile.name);

      if (state.pdfPages.length === 1) {
        // Single page download directly
        progressBar.style.width = '100%';
        await downloadSinglePage(1);
        return;
      }

      // Multi-page ZIP packaging via JSZip
      const JSZip = window.JSZip;
      if (!JSZip) {
        throw new Error('JSZip 라이브러리가 로드되지 않았습니다.');
      }

      const zip = new JSZip();
      const folderName = `${baseName}_images`;
      const imgFolder = zip.folder(folderName) || zip;

      const total = state.pdfPages.length;

      for (let i = 0; i < total; i++) {
        const pageItem = state.pdfPages[i];
        const pagePercent = Math.round(((i + 1) / total) * 70);
        progressBar.style.width = pagePercent + '%';
        progressText.textContent = t('renderingPages', { current: i + 1, total });

        const blob = await new Promise((resolve) => pageItem.canvas.toBlob(resolve, mime, quality));
        const filename = `${baseName}_p${String(pageItem.pageNum).padStart(2, '0')}.${ext}`;
        imgFolder.file(filename, blob);
      }

      progressText.textContent = t('compressingZip', { percent: 80 });
      progressBar.style.width = '85%';

      const zipContent = await zip.generateAsync(
        { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } },
        (metadata) => {
          const zipPercent = Math.round(85 + (metadata.percent * 0.15));
          progressBar.style.width = zipPercent + '%';
          progressText.textContent = t('compressingZip', { percent: Math.round(metadata.percent) });
        }
      );

      progressBar.style.width = '100%';
      const zipFilename = `${baseName}_images.zip`;

      if (window.saveAs) {
        window.saveAs(zipContent, zipFilename);
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(zipContent);
        a.download = zipFilename;
        a.click();
      }

      showToast(t('successImgDownload'));
    } catch (err) {
      console.error(err);
      showToast(t('errorImgBatch') + (err.message || err), true);
    } finally {
      state.isProcessing = false;
      downloadBtn.disabled = false;
      setTimeout(() => {
        progressContainer.classList.add('hidden');
        progressBar.style.width = '0%';
      }, 1000);
    }
  };

  // ═════════════════════════════════════════════════════════════
  // FEATURE 3: MERGE MULTIPLE PDFS (여러 PDF -> 단일 PDF 병합)
  // ═════════════════════════════════════════════════════════════

  function initMergePdfDropZone() {
    const dropZone = document.getElementById('merge-pdf-dropzone');
    const fileInput = document.getElementById('merge-pdf-file-input');
    const selectBtn = document.getElementById('merge-pdf-select-btn');
    const addMoreBtn = document.getElementById('merge-pdf-add-more-btn');
    const clearAllBtn = document.getElementById('merge-pdf-clear-all-btn');
    const filenameInput = document.getElementById('merge-pdf-filename');

    if (filenameInput) {
      const defaultName = `merged_document_${getTodayDateString()}.pdf`;
      filenameInput.value = defaultName;
      filenameInput.placeholder = defaultName;
    }

    if (selectBtn && fileInput) {
      selectBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
      });
    }
    if (dropZone && fileInput) {
      dropZone.addEventListener('click', () => fileInput.click());
    }
    if (addMoreBtn && fileInput) {
      addMoreBtn.addEventListener('click', () => fileInput.click());
    }
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', clearAllMergePdfs);
    }

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
          handleMergePdfFiles(Array.from(e.target.files));
          fileInput.value = '';
        }
      });
    }

    if (dropZone) {
      ['dragenter', 'dragover'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.add('border-violet-500', 'bg-violet-50/60', 'dark:bg-violet-950/20');
        });
      });

      ['dragleave', 'drop'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.remove('border-violet-500', 'bg-violet-50/60', 'dark:bg-violet-950/20');
        });
      });

      dropZone.addEventListener('drop', (e) => {
        const files = Array.from(e.dataTransfer.files).filter(
          (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
        );
        if (files.length > 0) {
          handleMergePdfFiles(files);
        } else {
          showToast(t('onlyPdfWarning'), true);
        }
      });
    }
  }

  async function handleMergePdfFiles(files) {
    const validFiles = files.filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (validFiles.length === 0) {
      showToast(t('onlyPdfWarning'), true);
      return;
    }

    const PDFLib = window.PDFLib;
    if (!PDFLib || !PDFLib.PDFDocument) {
      showToast(t('errorPdfLibNotLoaded'), true);
      return;
    }

    const progressContainer = document.getElementById('merge-pdf-progress-container');
    const progressBar = document.getElementById('merge-pdf-progress-bar');
    const progressText = document.getElementById('merge-pdf-progress-text');

    if (progressContainer && state.mergePdfs.length > 0) {
      progressContainer.classList.remove('hidden');
      if (progressText) progressText.textContent = t('loadingPdfMeta');
      if (progressBar) progressBar.style.width = '30%';
    }

    let addedCount = 0;
    for (let i = 0; i < validFiles.length; i++) {
      const file = validFiles[i];
      try {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
        const pageCount = pdfDoc.getPageCount();
        state.mergePdfs.push({
          id: 'mpdf_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9),
          file,
          name: file.name,
          size: file.size,
          pageCount,
          arrayBuffer
        });
        addedCount++;
      } catch (err) {
        console.error('Failed to load PDF for merge:', file.name, err);
        showToast(t('mergeInvalidPdfError', { name: file.name }), true);
      }
      if (progressBar && state.mergePdfs.length > 0) {
        progressBar.style.width = Math.round(((i + 1) / validFiles.length) * 100) + '%';
      }
    }

    if (progressContainer) {
      setTimeout(() => {
        progressContainer.classList.add('hidden');
        if (progressBar) progressBar.style.width = '0%';
      }, 300);
    }

    if (addedCount > 0) {
      updateMergePdfSectionVisibility();
      renderMergePdfList();
      renderMergePdfCount();
    }
  }

  function updateMergePdfSectionVisibility() {
    const emptyZone = document.getElementById('merge-pdf-dropzone');
    const contentArea = document.getElementById('merge-pdf-content-area');
    if (!emptyZone || !contentArea) return;

    if (state.mergePdfs.length === 0) {
      emptyZone.classList.remove('hidden');
      contentArea.classList.add('hidden');
    } else {
      emptyZone.classList.add('hidden');
      contentArea.classList.remove('hidden');
    }
  }

  function renderMergePdfCount() {
    const badge = document.getElementById('merge-pdf-count-badge');
    if (!badge) return;
    const totalPages = state.mergePdfs.reduce((sum, item) => sum + (item.pageCount || 0), 0);
    badge.textContent = t('mergeCountLabel', {
      count: state.mergePdfs.length,
      pages: totalPages
    });
  }

  function clearAllMergePdfs() {
    state.mergePdfs = [];
    updateMergePdfSectionVisibility();
    renderMergePdfList();
    renderMergePdfCount();
  }

  function renderMergePdfList() {
    const listEl = document.getElementById('merge-pdf-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    state.mergePdfs.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-violet-400 dark:hover:border-violet-600/70 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm transition-all';
      card.setAttribute('data-id', item.id);

      const safeName = escapeHtml(item.name);
      const isFirst = index === 0;
      const isLast = index === state.mergePdfs.length - 1;

      card.innerHTML = `
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <div class="merge-drag-handle cursor-grab active:cursor-grabbing text-slate-400 hover:text-violet-500 dark:text-slate-500 dark:hover:text-violet-400 px-1 select-none text-base shrink-0" title="${t('mergeDragHint')}">
            ⋮⋮
          </div>
          <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-violet-50 dark:bg-violet-950 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60 font-mono shrink-0">
            #${index + 1}
          </span>
          <div class="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 flex items-center justify-center text-lg shrink-0">
            📄
          </div>
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-sm font-bold text-slate-900 dark:text-slate-100 truncate" title="${safeName}">${safeName}</span>
            <div class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5 flex-wrap">
              <span>${formatBytes(item.size)}</span>
              <span>·</span>
              <span class="text-violet-600 dark:text-violet-400 font-semibold">${t('mergePagesUnit', { pages: item.pageCount })}</span>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
          <button type="button" class="btn-move-up px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors disabled:opacity-35 disabled:pointer-events-none cursor-pointer" ${isFirst ? 'disabled' : ''} title="${t('moveUpBtn')}">
            ${t('moveUpBtn')}
          </button>
          <button type="button" class="btn-move-down px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors disabled:opacity-35 disabled:pointer-events-none cursor-pointer" ${isLast ? 'disabled' : ''} title="${t('moveDownBtn')}">
            ${t('moveDownBtn')}
          </button>
          <button type="button" class="btn-delete-merge px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-200 text-xs font-bold transition-colors cursor-pointer" title="${t('deleteItem')}" aria-label="${t('deleteItem')}">
            ✕
          </button>
        </div>
      `;

      card.querySelector('.btn-move-up').addEventListener('click', (e) => {
        e.stopPropagation();
        if (index > 0) {
          const temp = state.mergePdfs[index - 1];
          state.mergePdfs[index - 1] = state.mergePdfs[index];
          state.mergePdfs[index] = temp;
          renderMergePdfList();
        }
      });

      card.querySelector('.btn-move-down').addEventListener('click', (e) => {
        e.stopPropagation();
        if (index < state.mergePdfs.length - 1) {
          const temp = state.mergePdfs[index + 1];
          state.mergePdfs[index + 1] = state.mergePdfs[index];
          state.mergePdfs[index] = temp;
          renderMergePdfList();
        }
      });

      card.querySelector('.btn-delete-merge').addEventListener('click', (e) => {
        e.stopPropagation();
        state.mergePdfs = state.mergePdfs.filter((p) => p.id !== item.id);
        updateMergePdfSectionVisibility();
        renderMergePdfList();
        renderMergePdfCount();
      });

      listEl.appendChild(card);
    });

    if (window.Sortable && !state.mergeSortableInstance) {
      state.mergeSortableInstance = new window.Sortable(listEl, {
        animation: 180,
        ghostClass: 'opacity-40',
        dragClass: 'shadow-2xl',
        handle: '.merge-drag-handle',
        onEnd: function (evt) {
          if (evt.oldIndex !== evt.newIndex) {
            const moved = state.mergePdfs.splice(evt.oldIndex, 1)[0];
            state.mergePdfs.splice(evt.newIndex, 0, moved);
            renderMergePdfList();
          }
        }
      });
    }
  }

  window.mergePdfFiles = async function () {
    if (state.mergePdfs.length === 0) {
      showToast(t('mergeNoPdfWarning'), true);
      return;
    }
    if (state.isProcessing) return;
    state.isProcessing = true;

    const mergeBtn = document.getElementById('btn-merge-pdfs');
    const progressBar = document.getElementById('merge-pdf-progress-bar');
    const progressText = document.getElementById('merge-pdf-progress-text');
    const progressContainer = document.getElementById('merge-pdf-progress-container');

    if (mergeBtn) mergeBtn.disabled = true;
    if (progressContainer) progressContainer.classList.remove('hidden');

    try {
      const PDFLib = window.PDFLib;
      if (!PDFLib || !PDFLib.PDFDocument) {
        throw new Error(t('errorPdfLibNotLoaded'));
      }

      const mergedPdf = await PDFLib.PDFDocument.create();
      const totalFiles = state.mergePdfs.length;
      let totalMergedPages = 0;

      for (let i = 0; i < totalFiles; i++) {
        const item = state.mergePdfs[i];
        const percent = Math.round(((i + 1) / totalFiles) * 85);
        if (progressBar) progressBar.style.width = percent + '%';
        if (progressText) {
          progressText.textContent = t('mergingPdfStep', { current: i + 1, total: totalFiles });
        }

        const srcPdf = await PDFLib.PDFDocument.load(item.arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(srcPdf, srcPdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
        totalMergedPages += copiedPages.length;
      }

      if (progressBar) progressBar.style.width = '95%';
      if (progressText) progressText.textContent = t('mergeSavingPdf');

      const mergedBytes = await mergedPdf.save();
      if (progressBar) progressBar.style.width = '100%';

      const filenameInput = document.getElementById('merge-pdf-filename');
      const fallbackName = `merged_document_${getTodayDateString()}.pdf`;
      const rawName = sanitizeFilename(filenameInput ? filenameInput.value : '', fallbackName);
      const filename = ensurePdfExtension(rawName);

      const blob = new Blob([mergedBytes], { type: 'application/pdf' });
      if (window.saveAs) {
        window.saveAs(blob, filename);
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }

      showToast(t('mergeSuccessDownload', { pages: totalMergedPages }));
    } catch (err) {
      console.error(err);
      showToast('Error: ' + (err.message || err), true);
    } finally {
      state.isProcessing = false;
      if (mergeBtn) mergeBtn.disabled = false;
      setTimeout(() => {
        if (progressContainer) progressContainer.classList.add('hidden');
        if (progressBar) progressBar.style.width = '0%';
      }, 1000);
    }
  };

  // ── Initialization ─────────────────────────────────────────
  function initApp() {
    // 0. Sync Dark / Light Mode toggle icon
    updateDarkToggleIcon(document.documentElement.classList.contains('dark'));

    // 1. Check existing site language storage keys at the top of initialization
    const initialLang = getInitialLanguage();
    if (initialLang === 'en') {
      switchLanguage('en');
    } else {
      switchLanguage('ko');
    }

    initImageDropZone();
    initPdfDropZone();
    initMergePdfDropZone();
    initTabKeyboardNav();

    // Event listeners for KO / EN toggles
    const btnKo = document.getElementById('lang-btn-ko');
    const btnEn = document.getElementById('lang-btn-en');
    if (btnKo) {
      btnKo.addEventListener('click', (e) => {
        e.preventDefault();
        switchLanguage('ko');
      });
    }
    if (btnEn) {
      btnEn.addEventListener('click', (e) => {
        e.preventDefault();
        switchLanguage('en');
      });
    }

    // Cross-tab synchronization (language & theme)
    window.addEventListener('storage', (e) => {
      if (e.key === 'site_lang' || e.key === 'dh_lang' || e.key === 'lang' || e.key === 'selectedLang') {
        if (e.newValue) {
          const l = String(e.newValue).toLowerCase().trim();
          if ((l === 'en' || l === 'ko') && l !== state.lang) {
            switchLanguage(l);
          }
        }
      }
      if (e.key === 'dh_dark') {
        const isDark = e.newValue !== 'false';
        document.documentElement.classList.toggle('dark', isDark);
        updateDarkToggleIcon(isDark);
      }
    });

    // Re-render PDF preview if options (format or scale) change
    const scaleSelect = document.getElementById('pdf-scale');
    if (scaleSelect) {
      scaleSelect.addEventListener('change', () => {
        if (state.pdfFile) {
          renderAllPdfPages();
        }
      });
    }

    const formatSelect = document.getElementById('pdf-format');
    if (formatSelect) {
      formatSelect.addEventListener('change', () => {
        updateDownloadBtnLabel();
      });
    }
  }

  // Immediate language sync upon script evaluation to prevent any initial KO flash
  try {
    const immediateLang = getInitialLanguage();
    if (immediateLang === 'en') {
      switchLanguage('en');
    }
  } catch (_) {}

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
