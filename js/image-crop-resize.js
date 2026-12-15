/**
 * Daily Helper (일상의도움) — Image Crop & Precision Resize Tool
 * 100% Client-Side HTML5 Canvas Execution (Zero Server Upload)
 * Features:
 *  - Live Target-Frame (Artboard / HWP Picture Frame) WYSIWYG Editor
 *  - Free Image Zoom (Mouse Wheel + Slider), Pan (Drag), and 4-Edge Outer Margin Trim Handles
 *  - One-click Cover / Contain / Rotate / Flip / Reset toolbar with keyboard roving-tabindex fallback
 *  - px / mm / cm + DPI (72/150/300/custom) with real PNG pHYs & JPEG JFIF DPI metadata
 *  - Multi-step High-Quality Resampling, Clipboard Paste (Ctrl+V) & Copy (Ctrl+C)
 */

(function () {
  'use strict';

  // ── Translation Dictionary (KO / EN) ──────────────────────
  const i18n = {
    ko: {
      docTitle: '이미지 자르기 & 맞춤 리사이즈 (px/mm/cm · 300DPI) - 100% 브라우저 처리 | 일상의도움',
      metaDesc: '서버 업로드 없이 100% 브라우저에서 목표 치수 기준 틀 안에서 이미지를 자유롭게 확대·이동·여백 크롭하고 px, mm, cm 및 DPI(72/150/300) 규격으로 정밀 리사이즈하는 무료 무설치 웹 도구입니다.',
      brand: '일상의도움',
      headerTitle: '이미지 자르기 & 맞춤 리사이즈',
      mainHub: '메인 허브',
      badgeClientSide: '100% 브라우저 메모리 처리 (서버 전송 없음)',
      badgeFree: '무료 도구',
      heroTitle: '이미지 자르기 & 맞춤 리사이즈',
      heroSubtitle: '목표 치수(px·mm·cm) 기준 틀 안에서 이미지를 직접 확대·이동·여백 크롭하며 최종 구도를 실시간으로 편집하세요. 300DPI 메타데이터 삽입과 한글(HWP)·SNS 프리셋, Ctrl+V/Ctrl+C를 지원합니다.',
      dropTitle: '편집할 이미지를 끌어다 놓거나 Ctrl+V로 붙여넣으세요',
      dropDesc: 'JPG, PNG, WEBP, BMP 지원 · 화면 캡처 후 바로 붙여넣기(Ctrl+V) 가능',
      selectImageBtn: '이미지 파일 선택',
      pasteHintPill: '📋 Ctrl+V 클립보드 붙여넣기 지원',
      resetBtn: '↺ 초기화',
      changeImageBtn: '🔄 다른 이미지 열기',
      frameEditorTitle: '🖼️ 기준 틀 편집기 (Target Frame)',
      liveSyncBadge: '치수 실시간 연동',
      resetTrimBtn: '↺ 여백 크롭 해제',
      trimStatusText: '여백 크롭: {w} × {h} px',
      frameTopBadge: '출력 기준 틀: {mmW} × {mmH} mm @ {dpi} DPI ({pxW} × {pxH} px)',
      canvasStageHint: '드래그: 이동 · 마우스 휠: 확대/축소 · 청록 핸들: 외곽 여백 크롭',
      zoomLabel: '🔍 확대/축소',
      fitCoverBtn: '⬛ 틀에 꽉 채우기 (Cover)',
      fitContainBtn: '⬜ 틀 안에 전체 맞춤 (Contain)',
      rotateLeftBtn: '↺ 90° 좌회전',
      rotateRightBtn: '↻ 90° 우회전',
      flipHBtn: '⇄ 좌우 반전',
      flipVBtn: '⇅ 상하 반전',
      canvasTip: '💡 오른쪽에서 목표 치수(예: 20×88 mm)를 입력하면 왼쪽 기준 틀이 즉시 변형됩니다. 틀 안에서 이미지를 드래그·확대하고 청록 핸들로 외곽 여백을 다듬으세요.',
      resizeSectionTitle: '📐 목표 출력 틀 치수 (Target Frame)',
      wysiwygBadge: '화면 구도 그대로 저장',
      containBgLabel: '틀 빈 여백 배경',
      bgWhite: '흰색 (문서 추천)',
      bgTransparent: '투명 (PNG)',
      unitLabel: '단위 선택',
      unitPx: 'px (픽셀)',
      unitMm: 'mm (밀리미터)',
      unitCm: 'cm (센티미터)',
      widthLabel: '가로 (Width)',
      heightLabel: '세로 (Height)',
      dpiLabel: '해상도 (DPI)',
      dpiHint: 'mm/cm 입력 시 픽셀 자동 환산',
      quickPresetsLabel: '⚡ 문서 · SNS 빠른 프리셋',
      presetHwpSmall: '한글(HWP) 표 소형',
      presetHwpLarge: '한글(HWP) 표 대형',
      presetA4Width: 'A4 용지 폭 맞춤',
      presetYoutube: '유튜브 썸네일',
      presetInstagram: '인스타그램 정방형',
      exportSectionTitle: '💾 고화질 내보내기 (Export)',
      formatLabel: '출력 포맷',
      formatPng: 'PNG (무손실 원본 화질 - 도면/문서 추천)',
      formatJpg: 'JPG (용량 최적화, 품질 조절 가능)',
      formatWebp: 'WEBP (웹 최적화 고압축)',
      qualityLabel: '압축 품질',
      previewPxLabel: '최종 픽셀 규격',
      previewMmLabel: '인쇄/문서 물리 크기',
      previewSizeLabel: '예상 출력 용량',
      calculatingSize: '계산 중...',
      downloadBtn: '고화질 이미지 다운로드',
      copyClipboardBtn: '클립보드 복사 (Ctrl+C · 한글/워드 붙여넣기)',
      noticeTitle: '안내 및 보안 보증',
      notice1: '<strong>100% 브라우저 로컬 처리:</strong> 모든 이미지 자르기, 회전, 리사이즈 및 포맷 변환은 사용자의 기기 브라우저 메모리(HTML5 Canvas) 내에서만 실행되며 외부 서버로 절대 전송되지 않습니다.',
      notice2: '<strong>고품질 다단계 리샘플링 &amp; DPI 메타데이터:</strong> 축소 시 다단계 고품질 스무딩을 적용해 계단 현상을 방지하고, PNG(pHYs)·JPG(JFIF) 헤더에 실제 DPI 값을 기록하여 한글(HWP)·MS Word 삽입 시 정확한 mm 크기를 유지합니다.',
      notice3: '<strong>초고속 클립보드 워크플로우:</strong> 화면 캡처 후 Ctrl+V로 즉시 불러오고, 편집 완료 후 Ctrl+C 또는 [클립보드 복사] 버튼 한 번으로 보고서나 메신저에 바로 붙여넣을 수 있습니다.',
      footerHome: '홈 (메인 허브)',
      footerAbout: '소개',
      footerPrivacy: '개인정보처리방침',
      footerTerms: '이용약관',
      footerContact: '문의하기',
      footerCopyright: '© 2026 일상의도움 (Daily Helper). All rights reserved.',
      toastLoaded: '이미지를 불러왔습니다 ({w} × {h} px).',
      toastPasted: '클립보드 이미지를 붙여넣었습니다!',
      toastInvalidFile: '지원되는 이미지 파일(JPG, PNG, WEBP, BMP)을 선택해 주세요.',
      toastDownloadOk: '이미지 다운로드가 시작되었습니다 ({w}×{h}px).',
      toastCopyOk: '클립보드에 복사되었습니다! 한글(HWP)·워드에서 Ctrl+V로 바로 붙여넣으세요.',
      toastCopyFail: '클립보드 복사가 지원되지 않는 브라우저입니다. 다운로드 버튼을 이용해 주세요.',
      toastReset: '배치, 확대/축소, 여백 크롭 및 변형을 원본 상태로 초기화했습니다.',
      toastTrimReset: '외곽 여백 크롭을 해제했습니다.',
      toastFitCover: '기준 틀에 꽉 채우기(Cover)로 정렬했습니다.',
      toastFitContain: '기준 틀 안에 전체 맞춤(Contain)으로 정렬했습니다.',
      toastPresetApplied: '"{name}" 프리셋이 기준 틀에 적용되었습니다.'
    },
    en: {
      docTitle: 'Image Crop & Precision Resize (px/mm/cm · 300DPI) - 100% In-Browser | Daily Helper',
      metaDesc: 'Edit images directly inside a live target output frame with zoom, pan, outer margin trim, and px/mm/cm + 72/150/300 DPI export. Zero server uploads.',
      brand: 'Daily Helper',
      headerTitle: 'Image Crop & Precision Resize',
      mainHub: 'Main Hub',
      badgeClientSide: '100% Client-Side In-Memory (Zero Server Upload)',
      badgeFree: 'Free Tool',
      heroTitle: 'Image Crop & Precision Resize',
      heroSubtitle: 'Compose your image directly inside a live target frame (px·mm·cm) with zoom, drag-to-pan, and outer margin trim. Supports 300DPI metadata, HWP/SNS presets, and Ctrl+V/Ctrl+C.',
      dropTitle: 'Drag & drop an image here or press Ctrl+V to paste',
      dropDesc: 'Supports JPG, PNG, WEBP, BMP · Instant screenshot paste via Ctrl+V',
      selectImageBtn: 'Select Image File',
      pasteHintPill: '📋 Ctrl+V Clipboard Paste Ready',
      resetBtn: '↺ Reset',
      changeImageBtn: '🔄 Open Another Image',
      frameEditorTitle: '🖼️ Target Frame Editor',
      liveSyncBadge: 'Live Frame Sync',
      resetTrimBtn: '↺ Reset Trim',
      trimStatusText: 'Trimmed: {w} × {h} px',
      frameTopBadge: 'Target Frame: {mmW} × {mmH} mm @ {dpi} DPI ({pxW} × {pxH} px)',
      canvasStageHint: 'Drag: Pan · Mouse Wheel: Zoom · Cyan Handles: Trim Outer Margins',
      zoomLabel: '🔍 Zoom',
      fitCoverBtn: '⬛ Fill Frame (Cover)',
      fitContainBtn: '⬜ Fit Inside (Contain)',
      rotateLeftBtn: '↺ Rotate -90°',
      rotateRightBtn: '↻ Rotate +90°',
      flipHBtn: '⇄ Flip H',
      flipVBtn: '⇅ Flip V',
      canvasTip: '💡 Enter target dimensions (e.g., 20×88 mm) on the right to reshape the frame immediately. Zoom, pan, or drag the cyan edge handles to trim margins.',
      resizeSectionTitle: '📐 Target Output Frame Size',
      wysiwygBadge: 'WYSIWYG Export',
      containBgLabel: 'Frame Margin Fill',
      bgWhite: 'White (Docs)',
      bgTransparent: 'Transparent (PNG)',
      unitLabel: 'Dimension Unit',
      unitPx: 'px (Pixels)',
      unitMm: 'mm (Millimeters)',
      unitCm: 'cm (Centimeters)',
      widthLabel: 'Width',
      heightLabel: 'Height',
      dpiLabel: 'Resolution (DPI)',
      dpiHint: 'Auto-converts mm/cm to exact pixels',
      quickPresetsLabel: '⚡ Document & SNS Quick Presets',
      presetHwpSmall: 'HWP Table Small',
      presetHwpLarge: 'HWP Table Large',
      presetA4Width: 'Fit A4 Page Width',
      presetYoutube: 'YouTube Thumbnail',
      presetInstagram: 'Instagram Square',
      exportSectionTitle: '💾 High-Quality Export',
      formatLabel: 'Output Format',
      formatPng: 'PNG (Lossless Quality - Best for Docs/CAD)',
      formatJpg: 'JPG (Adjustable Quality & Compact Size)',
      formatWebp: 'WEBP (Modern Web Compression)',
      qualityLabel: 'Compression Quality',
      previewPxLabel: 'Final Pixel Size',
      previewMmLabel: 'Physical Print Size',
      previewSizeLabel: 'Estimated File Size',
      calculatingSize: 'Calculating...',
      downloadBtn: 'Download High-Res Image',
      copyClipboardBtn: 'Copy to Clipboard (Ctrl+C · Word/HWP)',
      noticeTitle: 'Security & Technical Notice',
      notice1: '<strong>100% Client-Side Local Processing:</strong> All cropping, rotation, resizing, and format conversions run strictly inside your browser memory (HTML5 Canvas) with zero server uploads.',
      notice2: '<strong>Multi-Step Resampling &amp; Real DPI Metadata:</strong> Multi-step high-quality smoothing prevents aliasing, while real PNG (pHYs) and JPG (JFIF) DPI headers preserve exact mm/cm dimensions in Word/HWP.',
      notice3: '<strong>Fast Clipboard Workflow:</strong> Paste screenshots directly with Ctrl+V and copy the final framed image back to your clipboard with Ctrl+C or one click.',
      footerHome: 'Home (Main Hub)',
      footerAbout: 'About',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerContact: 'Contact Us',
      footerCopyright: '© 2026 Daily Helper. All rights reserved.',
      toastLoaded: 'Image loaded ({w} × {h} px).',
      toastPasted: 'Clipboard image pasted!',
      toastInvalidFile: 'Please select a valid image file (JPG, PNG, WEBP, BMP).',
      toastDownloadOk: 'Image download started ({w}×{h}px).',
      toastCopyOk: 'Copied to clipboard! Press Ctrl+V to paste directly into your document.',
      toastCopyFail: 'Clipboard image copy is not supported in this browser. Please use Download.',
      toastReset: 'Position, zoom, trim, and transforms reset to original.',
      toastTrimReset: 'Outer margin trim cleared.',
      toastFitCover: 'Image scaled to fill frame (Cover).',
      toastFitContain: 'Image scaled to fit inside frame (Contain).',
      toastPresetApplied: 'Preset "{name}" applied to target frame.'
    }
  };

  // ── Language & Theme Helpers ──────────────────────────────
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
      if (saved && String(saved).toLowerCase().trim() === 'en') return 'en';
    } catch (_) {}
    return 'ko';
  }

  const state = {
    lang: getInitialLanguage(),
    // Original loaded image
    origImg: null,
    origName: 'image.png',
    origFileSize: 0,
    // Source transforms
    rotation: 0, // 0, 90, 180, 270
    flipH: false,
    flipV: false,
    workingCanvas: null, // transformed full-res image
    // Source 4-edge outer margin trim (in workingCanvas pixel coordinates)
    trim: { top: 0, right: 0, bottom: 0, left: 0 },
    // Image placement inside Target Frame:
    // zoom = 1.0 corresponds to baseScale = min(outPxW / W, outPxH / H)
    // panX, panY = offset of full workingCanvas center from Target Frame center, normalized by (outPxW, outPxH)
    zoom: 1.0,
    maxZoom: 3.0,
    panX: 0,
    panY: 0,
    // Computed screen geometry (updated on each drawEditorCanvas)
    geom: {
      stageW: 0,
      stageH: 0,
      fx: 0,
      fy: 0,
      fw: 0,
      fh: 0,
      frameScale: 1,
      baseScale: 1,
      outScale: 1,
      fullScreenX: 0,
      fullScreenY: 0,
      fullScreenW: 0,
      fullScreenH: 0,
      trimScreenX: 0,
      trimScreenY: 0,
      trimScreenW: 0,
      trimScreenH: 0
    },
    // Pointer drag state
    drag: {
      active: false,
      mode: null, // 'pan' | 'trim-n' | 'trim-s' | 'trim-e' | 'trim-w'
      startX: 0,
      startY: 0,
      startPanX: 0,
      startPanY: 0,
      startTrim: null
    },
    // Target output dimensions & export settings
    unit: 'px', // 'px' | 'mm' | 'cm'
    dpi: 300,
    frameBg: 'white', // 'white' | 'transparent'
    hasCustomTargetSize: false,
    outPxW: 0,
    outPxH: 0,
    format: 'image/png',
    quality: 92,
    estimateTimer: null
  };

  function t(key, vars = {}) {
    const dict = i18n[state.lang] || i18n.ko;
    let text = dict[key] !== undefined ? dict[key] : (i18n.ko[key] !== undefined ? i18n.ko[key] : key);
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return text;
  }

  function announceStatus(msg) {
    const live = document.getElementById('editor-live-status');
    if (live) live.textContent = msg;
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 B';
    const k = 1024;
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + units[i];
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) {
      const tmp = b;
      b = a % b;
      a = tmp;
    }
    return a || 1;
  }

  function formatAspectRatio(w, h) {
    if (!w || !h) return '1:1';
    const d = gcd(w, h);
    const rw = Math.round(w / d);
    const rh = Math.round(h / d);
    if (rw <= 25 && rh <= 25) return `${rw}:${rh}`;
    return `${(w / h).toFixed(2)}:1`;
  }

  function getBaseFilename(name) {
    if (!name) return 'edited_image';
    const idx = name.lastIndexOf('.');
    return (idx > 0 ? name.substring(0, idx) : name).replace(/[\\/:*?"<>|]/g, '_');
  }

  let toastTimer = null;
  function showToast(msg, isError = false) {
    announceStatus(msg);
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl z-50 transition-all duration-300 ${
      isError ? 'bg-rose-600 text-white' : 'bg-slate-800 text-white border border-slate-700'
    }`;
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%, 0)';
    toastTimer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translate(-50%, 20px)';
    }, 3200);
  }

  function updateDarkToggleIcon(isDark) {
    const iconSun = document.getElementById('theme-icon-sun');
    const iconMoon = document.getElementById('theme-icon-moon');
    if (iconSun && iconMoon) {
      iconSun.classList.toggle('hidden', isDark);
      iconMoon.classList.toggle('hidden', !isDark);
    }
  }

  window.toggleDarkMode = function () {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('dh_dark', isDark ? 'true' : 'false');
    } catch (_) {}
    updateDarkToggleIcon(isDark);
    if (state.workingCanvas) drawEditorCanvas();
  };

  function updateUiLanguage() {
    document.title = t('docTitle');
    document.documentElement.lang = state.lang;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('metaDesc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const val = t(key);
      if (typeof val === 'string' && val.includes('<') && val.includes('>')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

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

    updateFrameTopBadge();
    updateTrimStatusUI();
  }

  function switchLanguage(lang) {
    state.lang = (lang || '').toLowerCase().trim() === 'en' ? 'en' : 'ko';
    try {
      localStorage.setItem('site_lang', state.lang);
      localStorage.setItem('dh_lang', state.lang);
      localStorage.setItem('lang', state.lang);
      localStorage.setItem('selectedLang', state.lang);
    } catch (_) {}
    updateUiLanguage();
  }

  window.switchLanguage = switchLanguage;
  window.setLanguage = switchLanguage;

  // ── Unit Conversion Math (px <-> mm <-> cm @ DPI) ─────────
  function pxToUnit(px, unit, dpi) {
    const d = Math.max(36, dpi || 300);
    if (unit === 'mm') return (px / d) * 25.4;
    if (unit === 'cm') return (px / d) * 2.54;
    return px;
  }

  function unitToPx(val, unit, dpi) {
    const d = Math.max(36, dpi || 300);
    if (unit === 'mm') return Math.max(1, Math.round((val / 25.4) * d));
    if (unit === 'cm') return Math.max(1, Math.round((val / 2.54) * d));
    return Math.max(1, Math.round(val));
  }

  // ── PNG pHYs & JPEG JFIF DPI Metadata Patching ────────────
  const crcTable = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function injectPngDpi(pngBytes, dpi) {
    if (pngBytes.length < 33 || pngBytes[0] !== 0x89 || pngBytes[1] !== 0x50) {
      return pngBytes;
    }
    const ppm = Math.round(dpi / 0.0254); // pixels per meter
    const chunkData = new Uint8Array(13); // 4 type + 9 data
    chunkData[0] = 0x70; // 'p'
    chunkData[1] = 0x48; // 'H'
    chunkData[2] = 0x59; // 'Y'
    chunkData[3] = 0x73; // 's'
    const dv = new DataView(chunkData.buffer);
    dv.setUint32(4, ppm, false);
    dv.setUint32(8, ppm, false);
    chunkData[12] = 1; // unit = meter

    const physChunk = new Uint8Array(21); // 4 len + 4 type + 9 data + 4 crc
    const pdv = new DataView(physChunk.buffer);
    pdv.setUint32(0, 9, false);
    physChunk.set(chunkData, 4);
    pdv.setUint32(17, crc32(chunkData), false);

    const chunks = [];
    chunks.push(pngBytes.slice(0, 8)); // signature
    let pos = 8;
    let inserted = false;
    while (pos + 12 <= pngBytes.length) {
      const view = new DataView(pngBytes.buffer, pngBytes.byteOffset + pos, 8);
      const len = view.getUint32(0, false);
      const type = String.fromCharCode(pngBytes[pos + 4], pngBytes[pos + 5], pngBytes[pos + 6], pngBytes[pos + 7]);
      const totalChunkLen = 12 + len;
      if (pos + totalChunkLen > pngBytes.length) break;

      if (type !== 'pHYs') {
        chunks.push(pngBytes.slice(pos, pos + totalChunkLen));
      }
      if (type === 'IHDR' && !inserted) {
        chunks.push(physChunk);
        inserted = true;
      }
      pos += totalChunkLen;
    }

    const totalLen = chunks.reduce((s, c) => s + c.length, 0);
    const out = new Uint8Array(totalLen);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.length;
    }
    return out;
  }

  function injectJpegDpi(jpgBytes, dpi) {
    if (jpgBytes.length < 20 || jpgBytes[0] !== 0xff || jpgBytes[1] !== 0xd8) {
      return jpgBytes;
    }
    const out = new Uint8Array(jpgBytes);
    if (
      out[2] === 0xff && out[3] === 0xe0 &&
      out[6] === 0x4a && out[7] === 0x46 && out[8] === 0x49 && out[9] === 0x46 && out[10] === 0x00
    ) {
      const clampedDpi = Math.max(1, Math.min(65535, Math.round(dpi)));
      out[13] = 1; // units = dots per inch
      out[14] = (clampedDpi >> 8) & 0xff;
      out[15] = clampedDpi & 0xff;
      out[16] = (clampedDpi >> 8) & 0xff;
      out[17] = clampedDpi & 0xff;
    }
    return out;
  }

  // ── Source Trim & Target Frame Math ───────────────────────
  function getTrimmedSourceRect() {
    if (!state.workingCanvas) return { sx: 0, sy: 0, sw: 1, sh: 1 };
    const W = state.workingCanvas.width;
    const H = state.workingCanvas.height;
    const sx = Math.max(0, Math.min(W - 16, state.trim.left));
    const sy = Math.max(0, Math.min(H - 16, state.trim.top));
    const sw = Math.max(16, W - sx - Math.max(0, state.trim.right));
    const sh = Math.max(16, H - sy - Math.max(0, state.trim.bottom));
    return { sx, sy, sw, sh };
  }

  function isTrimActive() {
    return state.trim.top > 0.5 || state.trim.right > 0.5 || state.trim.bottom > 0.5 || state.trim.left > 0.5;
  }

  function computeBaseScale() {
    if (!state.workingCanvas || state.outPxW <= 0 || state.outPxH <= 0) return 1;
    const W = state.workingCanvas.width;
    const H = state.workingCanvas.height;
    return Math.min(state.outPxW / W, state.outPxH / H);
  }

  function computeRequiredMaxZoom() {
    if (!state.workingCanvas || state.outPxW <= 0 || state.outPxH <= 0) return 3.0;
    const baseScale = computeBaseScale();
    const { sw, sh } = getTrimmedSourceRect();
    const coverScale = Math.max(state.outPxW / sw, state.outPxH / sh);
    const coverZoom = coverScale / Math.max(1e-6, baseScale);
    return Math.max(3.0, Math.ceil((coverZoom * 1.35) * 10) / 10);
  }

  function computeOutputPlacement() {
    const W = state.workingCanvas ? state.workingCanvas.width : 1;
    const H = state.workingCanvas ? state.workingCanvas.height : 1;
    const baseScale = computeBaseScale();
    const outScale = baseScale * state.zoom;
    const imgCenterOutX = state.outPxW / 2 + state.panX * state.outPxW;
    const imgCenterOutY = state.outPxH / 2 + state.panY * state.outPxH;
    const fullOutW = W * outScale;
    const fullOutH = H * outScale;
    const fullOutX = imgCenterOutX - fullOutW / 2;
    const fullOutY = imgCenterOutY - fullOutH / 2;

    const { sx, sy, sw, sh } = getTrimmedSourceRect();
    const trimOutX = fullOutX + sx * outScale;
    const trimOutY = fullOutY + sy * outScale;
    const trimOutW = sw * outScale;
    const trimOutH = sh * outScale;

    return {
      baseScale,
      outScale,
      imgCenterOutX,
      imgCenterOutY,
      fullOutX,
      fullOutY,
      fullOutW,
      fullOutH,
      sx,
      sy,
      sw,
      sh,
      trimOutX,
      trimOutY,
      trimOutW,
      trimOutH
    };
  }

  function syncZoomSliderUI() {
    const slider = document.getElementById('zoom-slider');
    const label = document.getElementById('zoom-value-label');
    state.maxZoom = computeRequiredMaxZoom();
    const maxPct = Math.round(state.maxZoom * 100);
    const curPct = Math.round(state.zoom * 100);

    if (slider) {
      slider.min = '10';
      slider.max = String(maxPct);
      slider.value = String(Math.max(10, Math.min(maxPct, curPct)));
      if (!CSS.supports('accent-color', 'auto')) {
        const pct = ((Number(slider.value) - 10) / Math.max(1, maxPct - 10)) * 100;
        slider.style.setProperty('--progress', `${pct}%`);
      }
    }
    if (label) {
      label.textContent = `${curPct}%`;
    }
  }

  function centerTrimmedImageAtZoom(targetZoom) {
    if (!state.workingCanvas || state.outPxW <= 0 || state.outPxH <= 0) return;
    const W = state.workingCanvas.width;
    const H = state.workingCanvas.height;
    const { sx, sy, sw, sh } = getTrimmedSourceRect();
    const baseScale = computeBaseScale();

    state.maxZoom = computeRequiredMaxZoom();
    state.zoom = Math.max(0.1, Math.min(state.maxZoom, targetZoom));

    const dTrimX = (sx + sw / 2) - W / 2;
    const dTrimY = (sy + sh / 2) - H / 2;
    const outScale = baseScale * state.zoom;

    state.panX = (-dTrimX * outScale) / state.outPxW;
    state.panY = (-dTrimY * outScale) / state.outPxH;
    syncZoomSliderUI();
  }

  function applyFitContain(showNotification = false) {
    if (!state.workingCanvas || state.outPxW <= 0 || state.outPxH <= 0) return;
    const { sw, sh } = getTrimmedSourceRect();
    const baseScale = computeBaseScale();
    const desiredOutScale = Math.min(state.outPxW / sw, state.outPxH / sh);
    centerTrimmedImageAtZoom(desiredOutScale / Math.max(1e-6, baseScale));
    drawEditorCanvas();
    scheduleEstimateUpdate();
    if (showNotification) showToast(t('toastFitContain'));
  }

  function applyFitCover(showNotification = false) {
    if (!state.workingCanvas || state.outPxW <= 0 || state.outPxH <= 0) return;
    const { sw, sh } = getTrimmedSourceRect();
    const baseScale = computeBaseScale();
    const desiredOutScale = Math.max(state.outPxW / sw, state.outPxH / sh);
    centerTrimmedImageAtZoom(desiredOutScale / Math.max(1e-6, baseScale));
    drawEditorCanvas();
    scheduleEstimateUpdate();
    if (showNotification) showToast(t('toastFitCover'));
  }

  // ── Image Loading (Drop, File Select, Ctrl+V Paste) ───────
  function loadImageFile(file, isFromPaste = false) {
    if (!file || !file.type.startsWith('image/')) {
      showToast(t('toastInvalidFile'), true);
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        state.origImg = img;
        state.origName = file.name || `pasted_image_${Date.now()}.png`;
        state.origFileSize = file.size || 0;
        state.rotation = 0;
        state.flipH = false;
        state.flipV = false;
        state.trim = { top: 0, right: 0, bottom: 0, left: 0 };
        state.hasCustomTargetSize = false;

        document.getElementById('upload-zone').classList.add('hidden');
        document.getElementById('editor-workspace').classList.remove('hidden');

        updateOriginalMetaBar();
        rebuildWorkingCanvas(true);

        showToast(
          isFromPaste
            ? t('toastPasted')
            : t('toastLoaded', { w: img.naturalWidth, h: img.naturalHeight })
        );
      };
      img.onerror = () => showToast(t('toastInvalidFile'), true);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function updateOriginalMetaBar() {
    if (!state.origImg) return;
    const w = state.origImg.naturalWidth;
    const h = state.origImg.naturalHeight;
    document.getElementById('orig-filename').textContent = state.origName;
    document.getElementById('orig-resolution').textContent = `${w} × ${h} px`;
    document.getElementById('orig-filesize').textContent = formatBytes(state.origFileSize);
    document.getElementById('orig-ratio').textContent = formatAspectRatio(w, h);
  }

  // ── Working Canvas (Applies Rotate & Flip) ────────────────
  function rebuildWorkingCanvas(resetLayout = true) {
    if (!state.origImg) return;
    const img = state.origImg;
    const rot = ((state.rotation % 360) + 360) % 360;
    const swap = rot === 90 || rot === 270;
    const w = swap ? img.naturalHeight : img.naturalWidth;
    const h = swap ? img.naturalWidth : img.naturalHeight;

    const wc = document.createElement('canvas');
    wc.width = w;
    wc.height = h;
    const ctx = wc.getContext('2d');
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.scale(state.flipH ? -1 : 1, state.flipV ? -1 : 1);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore();

    state.workingCanvas = wc;

    if (resetLayout) {
      state.trim = { top: 0, right: 0, bottom: 0, left: 0 };
      if (!state.hasCustomTargetSize) {
        state.outPxW = Math.max(1, w);
        state.outPxH = Math.max(1, h);
        renderResizeInputs();
      }
      applyFitContain(false);
    } else {
      syncZoomSliderUI();
      drawEditorCanvas();
      scheduleEstimateUpdate();
    }

    updatePreviewSummary();
    updateFrameTopBadge();
    updateTrimStatusUI();
  }

  // ── Target-Frame Interactive Canvas Rendering ─────────────
  function drawCheckerboard(ctx, x, y, w, h, cell = 10) {
    const isDark = document.documentElement.classList.contains('dark');
    const c1 = isDark ? '#1e293b' : '#ffffff';
    const c2 = isDark ? '#334155' : '#e2e8f0';
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = c1;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = c2;
    const startCol = Math.floor(x / cell);
    const startRow = Math.floor(y / cell);
    const endCol = Math.ceil((x + w) / cell);
    const endRow = Math.ceil((y + h) / cell);
    for (let r = startRow; r < endRow; r++) {
      for (let c = startCol; c < endCol; c++) {
        if ((r + c) % 2 === 0) {
          ctx.fillRect(c * cell, r * cell, cell, cell);
        }
      }
    }
    ctx.restore();
  }

  function getTrimHandlePoints(g) {
    return [
      { id: 'trim-n', x: g.trimScreenX + g.trimScreenW / 2, y: g.trimScreenY, cursor: 'ns-resize', horizontal: true },
      { id: 'trim-s', x: g.trimScreenX + g.trimScreenW / 2, y: g.trimScreenY + g.trimScreenH, cursor: 'ns-resize', horizontal: true },
      { id: 'trim-w', x: g.trimScreenX, y: g.trimScreenY + g.trimScreenH / 2, cursor: 'ew-resize', horizontal: false },
      { id: 'trim-e', x: g.trimScreenX + g.trimScreenW, y: g.trimScreenY + g.trimScreenH / 2, cursor: 'ew-resize', horizontal: false }
    ];
  }

  function drawEditorCanvas() {
    const canvas = document.getElementById('crop-canvas');
    const stage = document.getElementById('canvas-stage');
    if (!canvas || !stage || !state.workingCanvas) return;

    const stageRect = stage.getBoundingClientRect();
    const stageW = Math.max(260, Math.round(stageRect.width));
    const stageH = Math.max(260, Math.round(stageRect.height));
    const dpr = window.devicePixelRatio || 1;

    if (canvas.width !== Math.round(stageW * dpr) || canvas.height !== Math.round(stageH * dpr)) {
      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
    }

    const padTop = 46;
    const padBottom = 42;
    const padX = 44;
    const availW = Math.max(60, stageW - padX * 2);
    const availH = Math.max(60, stageH - padTop - padBottom);

    const outW = Math.max(1, state.outPxW);
    const outH = Math.max(1, state.outPxH);
    const frameScale = Math.min(availW / outW, availH / outH);
    const fw = Math.max(18, outW * frameScale);
    const fh = Math.max(18, outH * frameScale);
    const fx = (stageW - fw) / 2;
    const fy = padTop + (availH - fh) / 2;

    const p = computeOutputPlacement();
    const fullScreenX = fx + p.fullOutX * frameScale;
    const fullScreenY = fy + p.fullOutY * frameScale;
    const fullScreenW = p.fullOutW * frameScale;
    const fullScreenH = p.fullOutH * frameScale;

    const trimScreenX = fx + p.trimOutX * frameScale;
    const trimScreenY = fy + p.trimOutY * frameScale;
    const trimScreenW = p.trimOutW * frameScale;
    const trimScreenH = p.trimOutH * frameScale;

    state.geom = {
      stageW,
      stageH,
      fx,
      fy,
      fw,
      fh,
      frameScale,
      baseScale: p.baseScale,
      outScale: p.outScale,
      fullScreenX,
      fullScreenY,
      fullScreenW,
      fullScreenH,
      trimScreenX,
      trimScreenY,
      trimScreenW,
      trimScreenH
    };

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const isDark = document.documentElement.classList.contains('dark');

    // 1. Stage backdrop
    ctx.fillStyle = isDark ? '#0b1120' : '#dde4ee';
    ctx.fillRect(0, 0, stageW, stageH);

    // 2. Target Frame interior background (White or Transparency Checkerboard)
    const needsWhiteBg = state.format === 'image/jpeg' || state.frameBg === 'white';
    if (needsWhiteBg) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(fx, fy, fw, fh);
    } else {
      drawCheckerboard(ctx, fx, fy, fw, fh, 10);
    }

    // 3. Optional ghost of full untrimmed image while actively dragging a trim handle
    const isTrimming = state.drag.active && state.drag.mode && state.drag.mode.startsWith('trim-');
    if (isTrimming && isTrimActive()) {
      ctx.save();
      ctx.globalAlpha = 0.25;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(state.workingCanvas, fullScreenX, fullScreenY, fullScreenW, fullScreenH);
      ctx.restore();
    }

    // 4. Draw trimmed working image (full extent, including overflow outside Target Frame)
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      state.workingCanvas,
      p.sx,
      p.sy,
      p.sw,
      p.sh,
      trimScreenX,
      trimScreenY,
      trimScreenW,
      trimScreenH
    );
    ctx.restore();

    // 5. Dim overlay everywhere OUTSIDE the Target Frame (even-odd mask)
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(2, 6, 23, 0.68)' : 'rgba(15, 23, 42, 0.52)';
    ctx.beginPath();
    ctx.rect(0, 0, stageW, stageH);
    ctx.rect(fx, fy, fw, fh);
    ctx.fill('evenodd');
    ctx.restore();

    // 6. Subtle rule-of-thirds & center crosshair inside Target Frame
    ctx.save();
    ctx.strokeStyle = state.drag.active ? 'rgba(99, 102, 241, 0.35)' : 'rgba(99, 102, 241, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(fx + fw / 3, fy);
    ctx.lineTo(fx + fw / 3, fy + fh);
    ctx.moveTo(fx + (2 * fw) / 3, fy);
    ctx.lineTo(fx + (2 * fw) / 3, fy + fh);
    ctx.moveTo(fx, fy + fh / 3);
    ctx.lineTo(fx + fw, fy + fh / 3);
    ctx.moveTo(fx, fy + (2 * fh) / 3);
    ctx.lineTo(fx + fw, fy + (2 * fh) / 3);
    ctx.stroke();
    ctx.restore();

    // 7. Crisp Target Frame Border & Corner L-Brackets
    ctx.save();
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.strokeRect(fx, fy, fw, fh);

    const bLen = Math.min(14, fw * 0.25, fh * 0.25);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(fx, fy + bLen);
    ctx.lineTo(fx, fy);
    ctx.lineTo(fx + bLen, fy);
    // Top-right
    ctx.moveTo(fx + fw - bLen, fy);
    ctx.lineTo(fx + fw, fy);
    ctx.lineTo(fx + fw, fy + bLen);
    // Bottom-right
    ctx.moveTo(fx + fw, fy + fh - bLen);
    ctx.lineTo(fx + fw, fy + fh);
    ctx.lineTo(fx + fw - bLen, fy + fh);
    // Bottom-left
    ctx.moveTo(fx + bLen, fy + fh);
    ctx.lineTo(fx, fy + fh);
    ctx.lineTo(fx, fy + fh - bLen);
    ctx.stroke();
    ctx.restore();

    // 8. Source Image Trim Outline & 4-Edge Pill Handles (Cyan)
    ctx.save();
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.85)';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(trimScreenX, trimScreenY, trimScreenW, trimScreenH);
    ctx.setLineDash([]);

    const handles = getTrimHandlePoints(state.geom);
    for (const h of handles) {
      // Skip drawing handles far outside canvas viewport
      if (h.x < -20 || h.x > stageW + 20 || h.y < -20 || h.y > stageH + 20) continue;
      const active = state.drag.active && state.drag.mode === h.id;
      const rw = h.horizontal ? 24 : 8;
      const rh = h.horizontal ? 8 : 24;
      const rx = h.x - rw / 2;
      const ry = h.y - rh / 2;

      ctx.fillStyle = active ? '#06b6d4' : '#ffffff';
      ctx.strokeStyle = '#0891b2';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(rx, ry, rw, rh, 4);
      } else {
        ctx.rect(rx, ry, rw, rh);
      }
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function hitTestCanvas(px, py) {
    const handles = getTrimHandlePoints(state.geom);
    const hitRadius = 15;
    for (const h of handles) {
      const halfW = h.horizontal ? 18 : hitRadius;
      const halfH = h.horizontal ? hitRadius : 18;
      if (Math.abs(px - h.x) <= halfW && Math.abs(py - h.y) <= halfH) {
        return { mode: h.id, cursor: h.cursor };
      }
    }
    return { mode: 'pan', cursor: 'grab' };
  }

  function zoomAroundScreenPoint(newZoom, screenX, screenY) {
    if (!state.workingCanvas || state.outPxW <= 0 || state.outPxH <= 0) return;
    state.maxZoom = computeRequiredMaxZoom();
    const clampedZoom = Math.max(0.1, Math.min(state.maxZoom, newZoom));
    if (Math.abs(clampedZoom - state.zoom) < 1e-4) return;

    const g = state.geom;
    const oldOutScale = g.baseScale * state.zoom;
    const newOutScale = g.baseScale * clampedZoom;

    const ox = (screenX - g.fx) / Math.max(1e-6, g.frameScale);
    const oy = (screenY - g.fy) / Math.max(1e-6, g.frameScale);

    const oldCenterOutX = state.outPxW / 2 + state.panX * state.outPxW;
    const oldCenterOutY = state.outPxH / 2 + state.panY * state.outPxH;

    const wx = (ox - oldCenterOutX) / Math.max(1e-6, oldOutScale);
    const wy = (oy - oldCenterOutY) / Math.max(1e-6, oldOutScale);

    const newCenterOutX = ox - wx * newOutScale;
    const newCenterOutY = oy - wy * newOutScale;

    state.zoom = clampedZoom;
    state.panX = (newCenterOutX - state.outPxW / 2) / state.outPxW;
    state.panY = (newCenterOutY - state.outPxH / 2) / state.outPxH;

    syncZoomSliderUI();
    drawEditorCanvas();
    scheduleEstimateUpdate();
  }

  function initCanvasInteraction() {
    const canvas = document.getElementById('crop-canvas');
    if (!canvas) return;

    function getCanvasPos(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (!state.workingCanvas) return;
      const pos = getCanvasPos(e);
      const hit = hitTestCanvas(pos.x, pos.y);
      state.drag = {
        active: true,
        mode: hit.mode,
        startX: pos.x,
        startY: pos.y,
        startPanX: state.panX,
        startPanY: state.panY,
        startTrim: { ...state.trim }
      };
      canvas.style.cursor = hit.mode === 'pan' ? 'grabbing' : hit.cursor;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_) {}
      drawEditorCanvas();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!state.workingCanvas) return;
      const pos = getCanvasPos(e);

      if (!state.drag.active) {
        const hit = hitTestCanvas(pos.x, pos.y);
        canvas.style.cursor = hit.cursor;
        return;
      }

      const g = state.geom;
      const dxScreen = pos.x - state.drag.startX;
      const dyScreen = pos.y - state.drag.startY;
      const mode = state.drag.mode;

      if (mode === 'pan') {
        state.panX = state.drag.startPanX + dxScreen / Math.max(1, g.fw);
        state.panY = state.drag.startPanY + dyScreen / Math.max(1, g.fh);
      } else if (mode && mode.startsWith('trim-')) {
        const W = state.workingCanvas.width;
        const H = state.workingCanvas.height;
        const pxPerSrc = Math.max(1e-6, g.outScale * g.frameScale);
        const dxSrc = dxScreen / pxPerSrc;
        const dySrc = dyScreen / pxPerSrc;
        const st = state.drag.startTrim;
        const minRemain = 16;

        if (mode === 'trim-n') {
          state.trim.top = Math.max(0, Math.min(H - st.bottom - minRemain, st.top + dySrc));
        } else if (mode === 'trim-s') {
          state.trim.bottom = Math.max(0, Math.min(H - st.top - minRemain, st.bottom - dySrc));
        } else if (mode === 'trim-w') {
          state.trim.left = Math.max(0, Math.min(W - st.right - minRemain, st.left + dxSrc));
        } else if (mode === 'trim-e') {
          state.trim.right = Math.max(0, Math.min(W - st.left - minRemain, st.right - dxSrc));
        }
        updateTrimStatusUI();
        syncZoomSliderUI();
      }

      drawEditorCanvas();
      scheduleEstimateUpdate();
    });

    const endDrag = (e) => {
      if (!state.drag.active) return;
      state.drag.active = false;
      const pos = getCanvasPos(e);
      const hit = hitTestCanvas(pos.x, pos.y);
      canvas.style.cursor = hit.cursor;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
      drawEditorCanvas();
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    // Mouse Wheel Zoom (zoom-to-cursor)
    canvas.addEventListener('wheel', (e) => {
      if (!state.workingCanvas) return;
      e.preventDefault();
      const pos = getCanvasPos(e);
      const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
      zoomAroundScreenPoint(state.zoom * factor, pos.x, pos.y);
    }, { passive: false });

    window.addEventListener('resize', () => {
      if (state.workingCanvas) drawEditorCanvas();
    });
  }

  // ── UI Badges, Inputs, DPI, Background & Presets ──────────
  function updateFrameTopBadge() {
    const badge = document.getElementById('frame-top-badge');
    if (!badge || state.outPxW <= 0 || state.outPxH <= 0) return;
    const mmW = pxToUnit(state.outPxW, 'mm', state.dpi).toFixed(1);
    const mmH = pxToUnit(state.outPxH, 'mm', state.dpi).toFixed(1);
    badge.textContent = t('frameTopBadge', {
      mmW,
      mmH,
      dpi: state.dpi,
      pxW: state.outPxW,
      pxH: state.outPxH
    });
  }

  function updateTrimStatusUI() {
    const badge = document.getElementById('trim-status-badge');
    const btn = document.getElementById('btn-reset-trim');
    const active = isTrimActive();
    if (badge) {
      badge.classList.toggle('hidden', !active);
      if (active && state.workingCanvas) {
        const { sw, sh } = getTrimmedSourceRect();
        badge.textContent = t('trimStatusText', { w: Math.round(sw), h: Math.round(sh) });
      }
    }
    if (btn) {
      btn.classList.toggle('hidden', !active);
    }
  }

  function setFrameBgUI(bg) {
    state.frameBg = bg === 'transparent' ? 'transparent' : 'white';
    document.querySelectorAll('.contain-bg-btn').forEach((btn) => {
      const isSelected = btn.getAttribute('data-bg') === state.frameBg;
      btn.className = isSelected
        ? 'contain-bg-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-600 text-white shadow-sm cursor-pointer transition-all'
        : 'contain-bg-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer transition-all';
    });
    if (state.workingCanvas) drawEditorCanvas();
    scheduleEstimateUpdate();
  }

  function renderResizeInputs() {
    const wInput = document.getElementById('input-width');
    const hInput = document.getElementById('input-height');
    if (!wInput || !hInput) return;

    const u = state.unit;
    const dpi = state.dpi;
    const wVal = pxToUnit(state.outPxW, u, dpi);
    const hVal = pxToUnit(state.outPxH, u, dpi);

    if (u === 'px') {
      wInput.step = '1';
      hInput.step = '1';
      wInput.value = String(Math.round(wVal));
      hInput.value = String(Math.round(hVal));
    } else {
      wInput.step = '0.1';
      hInput.step = '0.1';
      wInput.value = wVal.toFixed(1);
      hInput.value = hVal.toFixed(1);
    }

    document.querySelectorAll('.unit-suffix').forEach((el) => {
      el.textContent = u;
    });
  }

  function updatePreviewSummary() {
    const pxEl = document.getElementById('preview-final-px');
    const mmEl = document.getElementById('preview-final-mm');
    if (pxEl) {
      pxEl.textContent = `${state.outPxW} × ${state.outPxH} px`;
    }
    if (mmEl) {
      const mmW = pxToUnit(state.outPxW, 'mm', state.dpi).toFixed(1);
      const mmH = pxToUnit(state.outPxH, 'mm', state.dpi).toFixed(1);
      mmEl.textContent = `${mmW} × ${mmH} mm (@ ${state.dpi} DPI)`;
    }
    updateFrameTopBadge();
  }

  function setUnitTabUI(unit) {
    state.unit = unit;
    document.querySelectorAll('.unit-tab-btn').forEach((btn) => {
      const isSelected = btn.getAttribute('data-unit') === unit;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      btn.className = isSelected
        ? 'unit-tab-btn py-2 px-2 rounded-lg text-xs font-bold bg-indigo-600 text-white shadow-sm cursor-pointer transition-all'
        : 'unit-tab-btn py-2 px-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-all';
    });
    renderResizeInputs();
  }

  function setDpiUI(dpi) {
    const clamped = Math.max(36, Math.min(1200, Math.round(dpi || 300)));
    const prevDpi = state.dpi;
    state.dpi = clamped;

    const dpiInput = document.getElementById('input-dpi');
    if (dpiInput) dpiInput.value = String(clamped);

    document.querySelectorAll('.dpi-preset-btn').forEach((btn) => {
      const isMatch = Number(btn.getAttribute('data-dpi')) === clamped;
      btn.className = isMatch
        ? 'dpi-preset-btn py-1.5 px-2 rounded-lg text-[11px] font-bold bg-indigo-600 text-white shadow-sm cursor-pointer'
        : 'dpi-preset-btn py-1.5 px-2 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer';
    });

    // Keep physical mm/cm constant when changing DPI in mm/cm mode
    if (state.unit !== 'px' && state.workingCanvas) {
      const wInput = parseFloat(document.getElementById('input-width')?.value);
      const hInput = parseFloat(document.getElementById('input-height')?.value);
      if (wInput > 0 && hInput > 0) {
        state.outPxW = unitToPx(wInput, state.unit, clamped);
        state.outPxH = unitToPx(hInput, state.unit, clamped);
      } else if (prevDpi !== clamped) {
        const scale = clamped / prevDpi;
        state.outPxW = Math.max(1, Math.round(state.outPxW * scale));
        state.outPxH = Math.max(1, Math.round(state.outPxH * scale));
      }
    }

    syncZoomSliderUI();
    updatePreviewSummary();
    if (state.workingCanvas) drawEditorCanvas();
    scheduleEstimateUpdate();
  }

  function applyQuickPreset(presetKey) {
    if (!state.workingCanvas) return;

    const presets = {
      'hwp-small': { unit: 'mm', dpi: 300, w: 90, h: 60, labelKey: 'presetHwpSmall' },
      'hwp-large': { unit: 'mm', dpi: 300, w: 140, h: 90, labelKey: 'presetHwpLarge' },
      'a4-width': { unit: 'mm', dpi: 300, w: 170, h: null, labelKey: 'presetA4Width' },
      youtube: { unit: 'px', dpi: 72, w: 1280, h: 720, labelKey: 'presetYoutube' },
      instagram: { unit: 'px', dpi: 72, w: 1080, h: 1080, labelKey: 'presetInstagram' }
    };

    const p = presets[presetKey];
    if (!p) return;

    state.hasCustomTargetSize = true;
    state.dpi = p.dpi;
    state.unit = p.unit;
    setUnitTabUI(p.unit);

    const outW = unitToPx(p.w, p.unit, p.dpi);
    let outH;
    if (p.h !== null) {
      outH = unitToPx(p.h, p.unit, p.dpi);
    } else {
      const { sw, sh } = getTrimmedSourceRect();
      outH = Math.max(1, Math.round(outW / (sw / Math.max(1, sh))));
    }

    state.outPxW = outW;
    state.outPxH = outH;
    renderResizeInputs();
    setDpiUI(p.dpi);
    applyFitContain(false);
    showToast(t('toastPresetApplied', { name: t(p.labelKey) }));
  }

  // ── High-Quality Multi-Step Canvas Resampling & Export ────
  function downscaleCanvasMultiStep(sourceCanvas, targetW, targetH) {
    let curCanvas = sourceCanvas;
    while (curCanvas.width * 0.5 > targetW && curCanvas.height * 0.5 > targetH) {
      const nextW = Math.max(targetW, Math.round(curCanvas.width * 0.5));
      const nextH = Math.max(targetH, Math.round(curCanvas.height * 0.5));
      const nextCanvas = document.createElement('canvas');
      nextCanvas.width = nextW;
      nextCanvas.height = nextH;
      const nextCtx = nextCanvas.getContext('2d');
      nextCtx.imageSmoothingEnabled = true;
      nextCtx.imageSmoothingQuality = 'high';
      nextCtx.drawImage(curCanvas, 0, 0, curCanvas.width, curCanvas.height, 0, 0, nextW, nextH);
      curCanvas = nextCanvas;
    }
    return curCanvas;
  }

  function renderOutputCanvas() {
    if (!state.workingCanvas) return null;
    const targetW = Math.max(1, Math.min(12000, Math.round(state.outPxW)));
    const targetH = Math.max(1, Math.min(12000, Math.round(state.outPxH)));
    const p = computeOutputPlacement();

    const sx = Math.round(p.sx);
    const sy = Math.round(p.sy);
    const sw = Math.max(1, Math.round(p.sw));
    const sh = Math.max(1, Math.round(p.sh));

    // Step 1: Extract exact trimmed source region
    const trimCanvas = document.createElement('canvas');
    trimCanvas.width = sw;
    trimCanvas.height = sh;
    trimCanvas.getContext('2d').drawImage(state.workingCanvas, sx, sy, sw, sh, 0, 0, sw, sh);

    // Step 2: Multi-step high-quality downscale if target draw size is significantly smaller
    const drawW = Math.max(1, Math.round(p.trimOutW));
    const drawH = Math.max(1, Math.round(p.trimOutH));
    const stepped = (drawW < sw * 0.5 && drawH < sh * 0.5)
      ? downscaleCanvasMultiStep(trimCanvas, drawW, drawH)
      : trimCanvas;

    // Step 3: Draw onto final Target Frame output canvas (WYSIWYG exact match!)
    const finalCanvas = document.createElement('canvas');
    finalCanvas.width = targetW;
    finalCanvas.height = targetH;
    const fCtx = finalCanvas.getContext('2d');
    fCtx.imageSmoothingEnabled = true;
    fCtx.imageSmoothingQuality = 'high';

    const needsWhiteBg = state.format === 'image/jpeg' || state.frameBg === 'white';
    if (needsWhiteBg) {
      fCtx.fillStyle = '#ffffff';
      fCtx.fillRect(0, 0, targetW, targetH);
    }

    fCtx.drawImage(
      stepped,
      0,
      0,
      stepped.width,
      stepped.height,
      p.trimOutX,
      p.trimOutY,
      p.trimOutW,
      p.trimOutH
    );

    return finalCanvas;
  }

  async function buildOutputBlob(overrideFormat) {
    const canvas = renderOutputCanvas();
    if (!canvas) return null;
    const mime = overrideFormat || state.format;
    const quality = mime === 'image/png' ? undefined : Math.max(0.1, Math.min(1, state.quality / 100));

    const rawBlob = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
    if (!rawBlob) return null;

    if (mime === 'image/png' || mime === 'image/jpeg') {
      const buf = new Uint8Array(await rawBlob.arrayBuffer());
      const patched = mime === 'image/png' ? injectPngDpi(buf, state.dpi) : injectJpegDpi(buf, state.dpi);
      return new Blob([patched], { type: mime });
    }
    return rawBlob;
  }

  function scheduleEstimateUpdate() {
    clearTimeout(state.estimateTimer);
    const sizeEl = document.getElementById('preview-est-size');
    if (sizeEl) sizeEl.textContent = t('calculatingSize');

    state.estimateTimer = setTimeout(async () => {
      if (!state.workingCanvas) return;
      try {
        const blob = await buildOutputBlob();
        if (blob && sizeEl) {
          sizeEl.textContent = formatBytes(blob.size);
        }
      } catch (_) {}
    }, 180);
  }

  async function handleDownload() {
    if (!state.workingCanvas) return;
    const btn = document.getElementById('btn-download-image');
    if (btn) btn.disabled = true;
    try {
      const blob = await buildOutputBlob();
      if (!blob) throw new Error('Failed to generate image');

      const extMap = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
      const ext = extMap[state.format] || 'png';
      const base = getBaseFilename(state.origName);
      const filename = `${base}_${state.outPxW}x${state.outPxH}_${state.dpi}dpi.${ext}`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      showToast(t('toastDownloadOk', { w: state.outPxW, h: state.outPxH }));
    } catch (err) {
      console.error(err);
      showToast('Error: ' + (err.message || err), true);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function handleCopyClipboard() {
    if (!state.workingCanvas) return;
    if (!navigator.clipboard || typeof window.ClipboardItem === 'undefined') {
      showToast(t('toastCopyFail'), true);
      return;
    }
    const btn = document.getElementById('btn-copy-clipboard');
    if (btn) btn.disabled = true;
    try {
      const pngBlob = await buildOutputBlob('image/png');
      await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': pngBlob })]);
      showToast(t('toastCopyOk'));
    } catch (err) {
      console.error(err);
      showToast(t('toastCopyFail'), true);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function handleFullReset() {
    if (!state.origImg) return;
    state.rotation = 0;
    state.flipH = false;
    state.flipV = false;
    state.trim = { top: 0, right: 0, bottom: 0, left: 0 };
    state.hasCustomTargetSize = false;
    rebuildWorkingCanvas(true);
    showToast(t('toastReset'));
  }

  // ── Toolbar Roving-Tabindex Fallback (when focusgroup is unsupported) ──
  function initToolbarKeyboardFallback() {
    const bar = document.getElementById('editor-toolbar');
    if (!bar || 'focusGroup' in HTMLElement.prototype) return;

    const items = Array.from(bar.querySelectorAll('button'));
    if (!items.length) return;

    items.forEach((b, i) => {
      b.tabIndex = i === 0 ? 0 : -1;
    });

    bar.addEventListener('focusin', ({ target }) => {
      if (items.includes(target)) {
        items.forEach((b) => {
          b.tabIndex = b === target ? 0 : -1;
        });
      }
    });

    bar.addEventListener('keydown', (e) => {
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      const rtl = getComputedStyle(bar).direction === 'rtl';
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + (rtl ? -1 : 1) + items.length) % items.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx + (rtl ? 1 : -1) + items.length) % items.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = items.length - 1;

      if (nextIdx !== -1) {
        e.preventDefault();
        items[nextIdx].focus();
      }
    });
  }

  // ── Event Wiring & Initialization ─────────────────────────
  function initApp() {
    updateDarkToggleIcon(document.documentElement.classList.contains('dark'));
    switchLanguage(state.lang);
    initToolbarKeyboardFallback();

    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('image-file-input');
    const selectBtn = document.getElementById('select-image-btn');
    const changeBtn = document.getElementById('btn-change-image');
    const resetBtn = document.getElementById('btn-reset-editor');
    const toolbarResetBtn = document.getElementById('btn-toolbar-reset');

    if (selectBtn && fileInput) {
      selectBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
      });
    }
    if (uploadZone && fileInput) {
      uploadZone.addEventListener('click', () => fileInput.click());
      ['dragenter', 'dragover'].forEach((ev) => {
        uploadZone.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          uploadZone.classList.add('border-indigo-500', 'bg-indigo-50/50', 'dark:bg-indigo-950/25');
        });
      });
      ['dragleave', 'drop'].forEach((ev) => {
        uploadZone.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          uploadZone.classList.remove('border-indigo-500', 'bg-indigo-50/50', 'dark:bg-indigo-950/25');
        });
      });
      uploadZone.addEventListener('drop', (e) => {
        const file = Array.from(e.dataTransfer.files || []).find((f) => f.type.startsWith('image/'));
        loadImageFile(file, false);
      });
    }
    if (changeBtn && fileInput) {
      changeBtn.addEventListener('click', () => fileInput.click());
    }
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          loadImageFile(e.target.files[0], false);
          fileInput.value = '';
        }
      });
    }

    // Global Ctrl+V Clipboard Paste
    window.addEventListener('paste', (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.type && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            loadImageFile(file, true);
            break;
          }
        }
      }
    });

    // Global Ctrl+C / Cmd+C Clipboard Copy (when not editing text/inputs)
    window.addEventListener('keydown', (e) => {
      if (!state.workingCanvas) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && !e.shiftKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        const sel = window.getSelection ? window.getSelection().toString() : '';
        if (sel) return;
        e.preventDefault();
        handleCopyClipboard();
      }
    });

    // Reset buttons
    resetBtn?.addEventListener('click', handleFullReset);
    toolbarResetBtn?.addEventListener('click', handleFullReset);

    // Reset Trim button
    document.getElementById('btn-reset-trim')?.addEventListener('click', () => {
      if (!state.workingCanvas) return;
      state.trim = { top: 0, right: 0, bottom: 0, left: 0 };
      updateTrimStatusUI();
      syncZoomSliderUI();
      drawEditorCanvas();
      scheduleEstimateUpdate();
      showToast(t('toastTrimReset'));
    });

    // Zoom slider & -/+ buttons
    const zoomSlider = document.getElementById('zoom-slider');
    if (zoomSlider) {
      zoomSlider.addEventListener('input', () => {
        if (!state.workingCanvas) return;
        const val = parseFloat(zoomSlider.value) || 100;
        const g = state.geom;
        zoomAroundScreenPoint(val / 100, g.fx + g.fw / 2, g.fy + g.fh / 2);
      });
    }
    document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
      if (!state.workingCanvas) return;
      const g = state.geom;
      zoomAroundScreenPoint(Math.round((state.zoom - 0.1) * 100) / 100, g.fx + g.fw / 2, g.fy + g.fh / 2);
    });
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
      if (!state.workingCanvas) return;
      const g = state.geom;
      zoomAroundScreenPoint(Math.round((state.zoom + 0.1) * 100) / 100, g.fx + g.fw / 2, g.fy + g.fh / 2);
    });

    // Quick Fit & Transform Toolbar Buttons
    document.getElementById('btn-fit-cover')?.addEventListener('click', () => applyFitCover(true));
    document.getElementById('btn-fit-contain')?.addEventListener('click', () => applyFitContain(true));

    document.getElementById('btn-rotate-left')?.addEventListener('click', () => {
      if (!state.origImg) return;
      state.rotation = (state.rotation + 270) % 360;
      rebuildWorkingCanvas(true);
    });
    document.getElementById('btn-rotate-right')?.addEventListener('click', () => {
      if (!state.origImg) return;
      state.rotation = (state.rotation + 90) % 360;
      rebuildWorkingCanvas(true);
    });
    document.getElementById('btn-flip-h')?.addEventListener('click', () => {
      if (!state.origImg) return;
      state.flipH = !state.flipH;
      const prevLeft = state.trim.left;
      state.trim.left = state.trim.right;
      state.trim.right = prevLeft;
      state.panX = -state.panX;
      rebuildWorkingCanvas(false);
    });
    document.getElementById('btn-flip-v')?.addEventListener('click', () => {
      if (!state.origImg) return;
      state.flipV = !state.flipV;
      const prevTop = state.trim.top;
      state.trim.top = state.trim.bottom;
      state.trim.bottom = prevTop;
      state.panY = -state.panY;
      rebuildWorkingCanvas(false);
    });

    // Unit tabs
    document.querySelectorAll('.unit-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setUnitTabUI(btn.getAttribute('data-unit'));
      });
    });

    // Frame margin background buttons
    document.querySelectorAll('.contain-bg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setFrameBgUI(btn.getAttribute('data-bg'));
      });
    });

    // Width / Height manual input -> IMMEDIATELY updates Target Frame on left canvas!
    const wInput = document.getElementById('input-width');
    const hInput = document.getElementById('input-height');

    if (wInput) {
      wInput.addEventListener('input', () => {
        const val = parseFloat(wInput.value);
        if (!val || val <= 0) return;
        state.hasCustomTargetSize = true;
        state.outPxW = unitToPx(val, state.unit, state.dpi);
        syncZoomSliderUI();
        updatePreviewSummary();
        if (state.workingCanvas) drawEditorCanvas();
        scheduleEstimateUpdate();
      });
    }

    if (hInput) {
      hInput.addEventListener('input', () => {
        const val = parseFloat(hInput.value);
        if (!val || val <= 0) return;
        state.hasCustomTargetSize = true;
        state.outPxH = unitToPx(val, state.unit, state.dpi);
        syncZoomSliderUI();
        updatePreviewSummary();
        if (state.workingCanvas) drawEditorCanvas();
        scheduleEstimateUpdate();
      });
    }

    // DPI presets & custom DPI
    document.querySelectorAll('.dpi-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setDpiUI(Number(btn.getAttribute('data-dpi')));
      });
    });
    const dpiInput = document.getElementById('input-dpi');
    if (dpiInput) {
      dpiInput.addEventListener('change', () => {
        setDpiUI(parseInt(dpiInput.value, 10) || 300);
      });
    }

    // Quick Size Presets
    document.querySelectorAll('.size-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyQuickPreset(btn.getAttribute('data-preset'));
      });
    });

    // Output Format & Quality Slider
    const formatSelect = document.getElementById('output-format');
    const qualityWrap = document.getElementById('quality-control-wrap');
    const qualitySlider = document.getElementById('output-quality');
    const qualityLabel = document.getElementById('quality-value-label');

    if (formatSelect) {
      formatSelect.addEventListener('change', () => {
        state.format = formatSelect.value;
        if (qualityWrap) {
          qualityWrap.classList.toggle('hidden', state.format === 'image/png');
        }
        if (state.workingCanvas) drawEditorCanvas();
        scheduleEstimateUpdate();
      });
    }

    if (qualitySlider) {
      const updateSliderFallback = () => {
        if (!CSS.supports('accent-color', 'auto')) {
          const pct = ((qualitySlider.value - 10) / 90) * 100;
          qualitySlider.style.setProperty('--progress', `${pct}%`);
        }
      };
      updateSliderFallback();
      qualitySlider.addEventListener('input', () => {
        state.quality = parseInt(qualitySlider.value, 10) || 92;
        if (qualityLabel) qualityLabel.textContent = `${state.quality}%`;
        updateSliderFallback();
        scheduleEstimateUpdate();
      });
    }

    // Download & Clipboard buttons
    document.getElementById('btn-download-image')?.addEventListener('click', handleDownload);
    document.getElementById('btn-copy-clipboard')?.addEventListener('click', handleCopyClipboard);

    // Cross-tab language & theme sync
    window.addEventListener('storage', (e) => {
      if (e.key === 'site_lang' || e.key === 'dh_lang' || e.key === 'lang' || e.key === 'selectedLang') {
        if (e.newValue) {
          const l = String(e.newValue).toLowerCase().trim();
          if ((l === 'en' || l === 'ko') && l !== state.lang) switchLanguage(l);
        }
      }
      if (e.key === 'dh_dark') {
        const isDark = e.newValue !== 'false';
        document.documentElement.classList.toggle('dark', isDark);
        updateDarkToggleIcon(isDark);
        if (state.workingCanvas) drawEditorCanvas();
      }
    });

    initCanvasInteraction();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
