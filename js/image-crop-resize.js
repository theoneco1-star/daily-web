/**
 * Daily Helper (일상의도움) — Image Crop & Precision Resize Tool
 * 100% Client-Side HTML5 Canvas Execution (Zero Server Upload)
 * Features: Interactive 8-handle Crop, Rotate/Flip, px/mm/cm + DPI (with PNG pHYs / JPEG JFIF metadata),
 *           Multi-step High-Quality Resampling, Clipboard Paste (Ctrl+V) & Copy.
 */

(function () {
  'use strict';

  // ── Translation Dictionary (KO / EN) ──────────────────────
  const i18n = {
    ko: {
      docTitle: '이미지 자르기 & 맞춤 리사이즈 (px/mm/cm · 300DPI) - 100% 브라우저 처리 | 일상의도움',
      metaDesc: '서버 업로드 없이 100% 브라우저에서 이미지를 자유롭게 자르고 px, mm, cm 및 DPI(72/150/300) 기준으로 정밀 리사이즈하는 무료 무설치 웹 도구입니다.',
      brand: '일상의도움',
      headerTitle: '이미지 자르기 & 맞춤 리사이즈',
      mainHub: '메인 허브',
      badgeClientSide: '100% 브라우저 메모리 처리 (서버 전송 없음)',
      badgeFree: '무료 도구',
      heroTitle: '이미지 자르기 & 맞춤 리사이즈',
      heroSubtitle: '서버 업로드 없이 이미지를 정밀하게 자르고 px·mm·cm 및 DPI(72/150/300) 규격으로 화질 저하 없이 리사이즈하세요. 한글(HWP)·A4 문서·SNS 프리셋 및 Ctrl+V 붙여넣기를 지원합니다.',
      dropTitle: '편집할 이미지를 끌어다 놓거나 Ctrl+V로 붙여넣으세요',
      dropDesc: 'JPG, PNG, WEBP, BMP 지원 · 화면 캡처 후 바로 붙여넣기(Ctrl+V) 가능',
      selectImageBtn: '이미지 파일 선택',
      pasteHintPill: '📋 Ctrl+V 클립보드 붙여넣기 지원',
      resetBtn: '↺ 초기화',
      changeImageBtn: '🔄 다른 이미지 열기',
      cropRatioLabel: '✂️ 1단계 · 자유 영역 자르기 (Crop)',
      cropBoxInfo: '선택 영역: {w} × {h} px',
      ratioFree: '자유 비율',
      ratio1_1: '1:1 (정방형)',
      ratioA4: 'A4 비율 (1:1.414)',
      ratioHwp: '한글(HWP) 표준 표 칸',
      rotateLeftBtn: '↺ 90° 좌회전',
      rotateRightBtn: '↻ 90° 우회전',
      flipHBtn: '⇄ 좌우 반전',
      flipVBtn: '⇅ 상하 반전',
      selectFullBtn: '⛶ 전체 영역',
      canvasTip: '💡 캔버스 위에서 드래그하여 불필요한 외부 여백만 자유롭게 잘라내세요. (오른쪽 출력 치수와 독립 동작)',
      resizeSectionTitle: '📐 2단계 · 출력 치수 맞춤 (Resize)',
      independentBadge: '자르기 독립',
      fitModeLabel: '🧩 맞춤 방식 (Fit Mode)',
      fitContain: '여백 포함 맞춤<br/>(도면 추천)',
      fitLock: '비율 유지<br/>기준 맞춤',
      fitStretch: '강제 채움<br/>(Stretch)',
      fitContainDesc: '잘라낸 도면 전체가 목표 치수 안에 찌그러짐 없이 100% 들어가고, 남는 여백은 배경으로 자동 채워집니다.',
      fitLockDesc: '가로 또는 세로 한쪽 기준 치수만 입력하면 잘라낸 영역의 원래 비율대로 나머지 한쪽이 자동 계산됩니다.',
      fitStretchDesc: '잘라낸 영역을 입력한 가로 × 세로 치수에 정확히 꽉 채워 리사이즈합니다.',
      containBgLabel: '여백 배경색',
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
      copyClipboardBtn: '클립보드 복사 (한글/워드 바로 붙여넣기)',
      noticeTitle: '안내 및 보안 보증',
      notice1: '<strong>100% 브라우저 로컬 처리:</strong> 모든 이미지 자르기, 회전, 리사이즈 및 포맷 변환은 사용자의 기기 브라우저 메모리(HTML5 Canvas) 내에서만 실행되며 외부 서버로 절대 전송되지 않습니다.',
      notice2: '<strong>고품질 다단계 리샘플링 &amp; DPI 메타데이터:</strong> 축소 시 다단계 고품질 스무딩을 적용해 계단 현상을 방지하고, PNG(pHYs)·JPG(JFIF) 헤더에 실제 DPI 값을 기록하여 한글(HWP)·MS Word 삽입 시 정확한 mm 크기를 유지합니다.',
      notice3: '<strong>초고속 클립보드 워크플로우:</strong> 화면 캡처 후 Ctrl+V로 즉시 불러오고, 편집 완료 후 [클립보드 복사] 버튼 한 번으로 보고서나 메신저에 바로 붙여넣을 수 있습니다.',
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
      toastReset: '자르기 영역 및 변형을 원본 상태로 초기화했습니다.',
      toastPresetApplied: '"{name}" 프리셋이 적용되었습니다.'
    },
    en: {
      docTitle: 'Image Crop & Precision Resize (px/mm/cm · 300DPI) - 100% In-Browser | Daily Helper',
      metaDesc: 'Crop and resize images precisely in px, mm, or cm with 72/150/300 DPI metadata directly in your browser. Zero server uploads, HWP/A4/SNS presets & Ctrl+V paste support.',
      brand: 'Daily Helper',
      headerTitle: 'Image Crop & Precision Resize',
      mainHub: 'Main Hub',
      badgeClientSide: '100% Client-Side In-Memory (Zero Server Upload)',
      badgeFree: 'Free Tool',
      heroTitle: 'Image Crop & Precision Resize',
      heroSubtitle: 'Crop and resize images precisely in px, mm, or cm with 72/150/300 DPI metadata entirely in your browser. Includes document/SNS presets and Ctrl+V clipboard workflow.',
      dropTitle: 'Drag & drop an image here or press Ctrl+V to paste',
      dropDesc: 'Supports JPG, PNG, WEBP, BMP · Instant screenshot paste via Ctrl+V',
      selectImageBtn: 'Select Image File',
      pasteHintPill: '📋 Ctrl+V Clipboard Paste Ready',
      resetBtn: '↺ Reset',
      changeImageBtn: '🔄 Open Another Image',
      cropRatioLabel: '✂️ Step 1 · Freehand Crop',
      cropBoxInfo: 'Selection: {w} × {h} px',
      ratioFree: 'Free',
      ratio1_1: '1:1 (Square)',
      ratioA4: 'A4 (1:1.414)',
      ratioHwp: 'HWP Table (3:2)',
      rotateLeftBtn: '↺ Rotate -90°',
      rotateRightBtn: '↻ Rotate +90°',
      flipHBtn: '⇄ Flip H',
      flipVBtn: '⇅ Flip V',
      selectFullBtn: '⛶ Select All',
      canvasTip: '💡 Drag freely to trim outer margins. Your crop selection stays independent from target output dimensions.',
      resizeSectionTitle: '📐 Step 2 · Target Output Size',
      independentBadge: 'Decoupled',
      fitModeLabel: '🧩 Fit Mode',
      fitContain: 'Contain + Pad<br/>(CAD / Docs)',
      fitLock: 'Keep Ratio<br/>(Auto Side)',
      fitStretch: 'Stretch Fit<br/>(Exact Fill)',
      fitContainDesc: 'Fits 100% of your cropped image inside the target size without distortion, filling leftover margins with background.',
      fitLockDesc: 'Enter either width or height and the other side auto-calculates to preserve the cropped aspect ratio.',
      fitStretchDesc: 'Stretches the cropped region to fill the exact target width × height dimensions.',
      containBgLabel: 'Margin Fill',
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
      copyClipboardBtn: 'Copy to Clipboard (Paste into Word/HWP)',
      noticeTitle: 'Security & Technical Notice',
      notice1: '<strong>100% Client-Side Local Processing:</strong> All cropping, rotation, resizing, and format conversions run strictly inside your browser memory (HTML5 Canvas) with zero server uploads.',
      notice2: '<strong>Multi-Step Resampling &amp; Real DPI Metadata:</strong> Multi-step high-quality smoothing prevents aliasing, while real PNG (pHYs) and JPG (JFIF) DPI headers preserve exact mm/cm dimensions in Word/HWP.',
      notice3: '<strong>Fast Clipboard Workflow:</strong> Paste screenshots directly with Ctrl+V and copy the final resized image back to your clipboard in one click.',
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
      toastReset: 'Crop selection and transforms reset to original.',
      toastPresetApplied: 'Preset "{name}" applied.'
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
    // Transforms
    rotation: 0, // 0, 90, 180, 270
    flipH: false,
    flipV: false,
    workingCanvas: null, // transformed full-res image
    // Crop rectangle in workingCanvas pixel coordinates
    crop: { x: 0, y: 0, w: 0, h: 0 },
    cropAspectKey: 'free', // 'free' | '1:1' | '4:3' | '16:9' | 'a4' | 'hwp' | 'custom'
    cropAspectRatio: null, // number (w/h) or null
    // Viewport mapping between workingCanvas and #crop-canvas
    view: { offsetX: 0, offsetY: 0, scale: 1, dispW: 0, dispH: 0 },
    // Pointer drag state
    drag: { active: false, mode: null, startX: 0, startY: 0, origCrop: null },
    // Output resize config
    unit: 'px', // 'px' | 'mm' | 'cm'
    dpi: 300,
    fitMode: 'contain', // 'contain' | 'lock' | 'stretch'
    containBg: 'white', // 'white' | 'transparent'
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

    updateCropInfoLabel();
    updateFitModeDesc();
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
    // Check PNG signature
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

    // Strip any existing pHYs chunk and insert right after IHDR (offset 33)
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
    // Patch JFIF APP0 marker if present at offset 2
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
        state.cropAspectKey = 'free';
        state.cropAspectRatio = null;
        state.hasCustomTargetSize = false;

        document.getElementById('upload-zone').classList.add('hidden');
        document.getElementById('editor-workspace').classList.remove('hidden');

        updateOriginalMetaBar();
        setAspectButtonUI('free');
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
  function rebuildWorkingCanvas(resetCropToFull = true) {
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

    if (resetCropToFull) {
      state.crop = { x: 0, y: 0, w, h };
      if (state.cropAspectRatio) {
        applyAspectRatioToCrop(state.cropAspectRatio);
      }
      syncOutputSizeFromCrop();
    } else {
      clampCropToWorkingBounds();
    }

    drawEditorCanvas();
    updateCropInfoLabel();
    scheduleEstimateUpdate();
  }

  function clampCropToWorkingBounds() {
    if (!state.workingCanvas) return;
    const maxW = state.workingCanvas.width;
    const maxH = state.workingCanvas.height;
    const c = state.crop;
    c.w = Math.max(10, Math.min(maxW, c.w));
    c.h = Math.max(10, Math.min(maxH, c.h));
    c.x = Math.max(0, Math.min(maxW - c.w, c.x));
    c.y = Math.max(0, Math.min(maxH - c.h, c.y));
  }

  function applyAspectRatioToCrop(ratio) {
    if (!state.workingCanvas || !ratio || !isFinite(ratio) || ratio <= 0) return;
    const maxW = state.workingCanvas.width;
    const maxH = state.workingCanvas.height;
    const cx = state.crop.x + state.crop.w / 2;
    const cy = state.crop.y + state.crop.h / 2;

    let newW = state.crop.w;
    let newH = newW / ratio;
    if (newH > maxH) {
      newH = maxH;
      newW = newH * ratio;
    }
    if (newW > maxW) {
      newW = maxW;
      newH = newW / ratio;
    }
    state.crop = {
      x: Math.max(0, Math.min(maxW - newW, cx - newW / 2)),
      y: Math.max(0, Math.min(maxH - newH, cy - newH / 2)),
      w: Math.max(10, newW),
      h: Math.max(10, newH)
    };
  }

  // ── Interactive Crop Canvas Rendering ─────────────────────
  function drawEditorCanvas() {
    const canvas = document.getElementById('crop-canvas');
    const stage = document.getElementById('canvas-stage');
    if (!canvas || !stage || !state.workingCanvas) return;

    const stageRect = stage.getBoundingClientRect();
    const pad = 16;
    const availW = Math.max(200, stageRect.width - pad * 2);
    const availH = Math.max(200, stageRect.height - pad * 2);

    const wcW = state.workingCanvas.width;
    const wcH = state.workingCanvas.height;
    const scale = Math.min(availW / wcW, availH / wcH);
    const dispW = Math.round(wcW * scale);
    const dispH = Math.round(wcH * scale);

    const dpr = window.devicePixelRatio || 1;
    canvas.style.width = `${dispW + pad * 2}px`;
    canvas.style.height = `${dispH + pad * 2}px`;
    canvas.width = Math.round((dispW + pad * 2) * dpr);
    canvas.height = Math.round((dispH + pad * 2) * dpr);

    state.view = { offsetX: pad, offsetY: pad, scale, dispW, dispH };

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, dispW + pad * 2, dispH + pad * 2);

    // 1. Draw working image
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(state.workingCanvas, pad, pad, dispW, dispH);

    // 2. Compute crop box in display pixels
    const cx = pad + state.crop.x * scale;
    const cy = pad + state.crop.y * scale;
    const cw = state.crop.w * scale;
    const ch = state.crop.h * scale;

    // 3. Darkened overlay outside crop box (4 strips)
    ctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
    ctx.fillRect(pad, pad, dispW, Math.max(0, cy - pad)); // top
    ctx.fillRect(pad, cy + ch, dispW, Math.max(0, pad + dispH - (cy + ch))); // bottom
    ctx.fillRect(pad, cy, Math.max(0, cx - pad), ch); // left
    ctx.fillRect(cx + cw, cy, Math.max(0, pad + dispW - (cx + cw)), ch); // right

    // 4. Rule of thirds guide lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx + cw / 3, cy);
    ctx.lineTo(cx + cw / 3, cy + ch);
    ctx.moveTo(cx + (2 * cw) / 3, cy);
    ctx.lineTo(cx + (2 * cw) / 3, cy + ch);
    ctx.moveTo(cx, cy + ch / 3);
    ctx.lineTo(cx + cw, cy + ch / 3);
    ctx.moveTo(cx, cy + (2 * ch) / 3);
    ctx.lineTo(cx + cw, cy + (2 * ch) / 3);
    ctx.stroke();

    // 5. Crisp crop border
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, cy, cw, ch);

    // 6. 8 Resize Handles
    const handles = getHandlePoints(cx, cy, cw, ch);
    for (const h of handles) {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#4f46e5';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(h.x - 5, h.y - 5, 10, 10);
      ctx.fill();
      ctx.stroke();
    }
  }

  function getHandlePoints(cx, cy, cw, ch) {
    return [
      { id: 'nw', x: cx, y: cy, cursor: 'nwse-resize' },
      { id: 'n', x: cx + cw / 2, y: cy, cursor: 'ns-resize' },
      { id: 'ne', x: cx + cw, y: cy, cursor: 'nesw-resize' },
      { id: 'e', x: cx + cw, y: cy + ch / 2, cursor: 'ew-resize' },
      { id: 'se', x: cx + cw, y: cy + ch, cursor: 'nwse-resize' },
      { id: 's', x: cx + cw / 2, y: cy + ch, cursor: 'ns-resize' },
      { id: 'sw', x: cx, y: cy + ch, cursor: 'nesw-resize' },
      { id: 'w', x: cx, y: cy + ch / 2, cursor: 'ew-resize' }
    ];
  }

  function hitTestCanvas(px, py) {
    const { offsetX, offsetY, scale } = state.view;
    const cx = offsetX + state.crop.x * scale;
    const cy = offsetY + state.crop.y * scale;
    const cw = state.crop.w * scale;
    const ch = state.crop.h * scale;

    const hitRadius = 14;
    for (const h of getHandlePoints(cx, cy, cw, ch)) {
      if (Math.abs(px - h.x) <= hitRadius && Math.abs(py - h.y) <= hitRadius) {
        return { mode: h.id, cursor: h.cursor };
      }
    }
    if (px >= cx && px <= cx + cw && py >= cy && py <= cy + ch) {
      return { mode: 'move', cursor: 'move' };
    }
    return { mode: 'new', cursor: 'crosshair' };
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
        origCrop: { ...state.crop }
      };
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!state.workingCanvas) return;
      const pos = getCanvasPos(e);

      if (!state.drag.active) {
        const hit = hitTestCanvas(pos.x, pos.y);
        canvas.style.cursor = hit.cursor;
        return;
      }

      const { offsetX, offsetY, scale } = state.view;
      const maxW = state.workingCanvas.width;
      const maxH = state.workingCanvas.height;
      const dx = (pos.x - state.drag.startX) / scale;
      const dy = (pos.y - state.drag.startY) / scale;
      const orig = state.drag.origCrop;
      const mode = state.drag.mode;
      const ratio = state.cropAspectRatio;
      const minSize = 16;

      if (mode === 'move') {
        state.crop.x = Math.max(0, Math.min(maxW - orig.w, orig.x + dx));
        state.crop.y = Math.max(0, Math.min(maxH - orig.h, orig.y + dy));
      } else if (mode === 'new') {
        const sx = Math.max(0, Math.min(maxW, (state.drag.startX - offsetX) / scale));
        const sy = Math.max(0, Math.min(maxH, (state.drag.startY - offsetY) / scale));
        const ex = Math.max(0, Math.min(maxW, (pos.x - offsetX) / scale));
        const ey = Math.max(0, Math.min(maxH, (pos.y - offsetY) / scale));
        let nw = Math.max(minSize, Math.abs(ex - sx));
        let nh = Math.max(minSize, Math.abs(ey - sy));
        if (ratio) {
          nh = nw / ratio;
        }
        const nx = ex >= sx ? sx : Math.max(0, sx - nw);
        const ny = ey >= sy ? sy : Math.max(0, sy - nh);
        state.crop = { x: nx, y: ny, w: Math.min(nw, maxW - nx), h: Math.min(nh, maxH - ny) };
      } else {
        // 8-handle resizing
        let x1 = orig.x;
        let y1 = orig.y;
        let x2 = orig.x + orig.w;
        let y2 = orig.y + orig.h;

        if (mode.includes('w')) x1 = Math.max(0, Math.min(x2 - minSize, orig.x + dx));
        if (mode.includes('e')) x2 = Math.min(maxW, Math.max(x1 + minSize, orig.x + orig.w + dx));
        if (mode.includes('n')) y1 = Math.max(0, Math.min(y2 - minSize, orig.y + dy));
        if (mode.includes('s')) y2 = Math.min(maxH, Math.max(y1 + minSize, orig.y + orig.h + dy));

        let nw = x2 - x1;
        let nh = y2 - y1;

        if (ratio) {
          if (mode === 'n' || mode === 's') {
            nw = nh * ratio;
            const midX = (orig.x + orig.x + orig.w) / 2;
            x1 = Math.max(0, Math.min(maxW - nw, midX - nw / 2));
            x2 = x1 + nw;
          } else {
            nh = nw / ratio;
            if (mode.includes('n')) {
              y1 = y2 - nh;
              if (y1 < 0) {
                y1 = 0;
                nh = y2;
                nw = nh * ratio;
                if (mode.includes('w')) x1 = x2 - nw;
                else x2 = x1 + nw;
              }
            } else {
              y2 = y1 + nh;
              if (y2 > maxH) {
                y2 = maxH;
                nh = y2 - y1;
                nw = nh * ratio;
                if (mode.includes('w')) x1 = x2 - nw;
                else x2 = x1 + nw;
              }
            }
          }
        }

        state.crop = { x: x1, y: y1, w: Math.max(minSize, x2 - x1), h: Math.max(minSize, y2 - y1) };
        clampCropToWorkingBounds();
      }

      drawEditorCanvas();
      updateCropInfoLabel();
      syncOutputSizeFromCrop();
      scheduleEstimateUpdate();
    });

    const endDrag = (e) => {
      if (!state.drag.active) return;
      state.drag.active = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', () => {
      if (state.workingCanvas) drawEditorCanvas();
    });
  }

  function updateCropInfoLabel() {
    const el = document.getElementById('crop-box-info');
    if (!el) return;
    el.textContent = t('cropBoxInfo', {
      w: Math.round(state.crop.w),
      h: Math.round(state.crop.h)
    });
  }

  // ── Resize Inputs, Unit Tabs, Fit Mode, DPI, & Presets ────
  function syncOutputSizeFromCrop() {
    if (!state.hasCustomTargetSize) {
      state.outPxW = Math.max(1, Math.round(state.crop.w));
      state.outPxH = Math.max(1, Math.round(state.crop.h));
      renderResizeInputs();
      updatePreviewSummary();
    } else if (state.fitMode === 'lock' && state.crop.w > 0 && state.crop.h > 0) {
      const ratio = state.crop.w / state.crop.h;
      state.outPxH = Math.max(1, Math.round(state.outPxW / ratio));
      renderResizeInputs();
      updatePreviewSummary();
    }
    // In 'contain' or 'stretch' with custom target size set, preserve user's target dimensions!
  }

  function updateFitModeDesc() {
    const descEl = document.getElementById('fit-mode-desc');
    if (!descEl) return;
    const keyMap = {
      contain: 'fitContainDesc',
      lock: 'fitLockDesc',
      stretch: 'fitStretchDesc'
    };
    descEl.textContent = t(keyMap[state.fitMode] || 'fitContainDesc');
  }

  function setFitModeUI(mode) {
    state.fitMode = mode === 'lock' || mode === 'stretch' ? mode : 'contain';
    document.querySelectorAll('.fit-mode-btn').forEach((btn) => {
      const isSelected = btn.getAttribute('data-fit') === state.fitMode;
      btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      btn.className = isSelected
        ? 'fit-mode-btn py-2 px-1.5 rounded-lg text-[11px] font-bold bg-indigo-600 text-white shadow-sm cursor-pointer transition-all leading-tight'
        : 'fit-mode-btn py-2 px-1.5 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-all leading-tight';
    });

    const bgWrap = document.getElementById('contain-bg-wrap');
    if (bgWrap) {
      bgWrap.classList.toggle('hidden', state.fitMode !== 'contain');
    }

    // When switching into 'lock' mode, align height proportionally to current crop ratio without touching crop box
    if (state.fitMode === 'lock' && state.crop.w > 0 && state.crop.h > 0 && state.outPxW > 0) {
      const ratio = state.crop.w / state.crop.h;
      state.outPxH = Math.max(1, Math.round(state.outPxW / ratio));
      renderResizeInputs();
      updatePreviewSummary();
    }

    updateFitModeDesc();
    scheduleEstimateUpdate();
  }

  function setContainBgUI(bg) {
    state.containBg = bg === 'transparent' ? 'transparent' : 'white';
    document.querySelectorAll('.contain-bg-btn').forEach((btn) => {
      const isSelected = btn.getAttribute('data-bg') === state.containBg;
      btn.className = isSelected
        ? 'contain-bg-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-600 text-white shadow-sm cursor-pointer transition-all'
        : 'contain-bg-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer transition-all';
    });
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
  }

  function setAspectButtonUI(activeKey) {
    document.querySelectorAll('.aspect-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-aspect') === activeKey;
      btn.className = isMatch
        ? 'aspect-btn px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white shadow-sm cursor-pointer'
        : 'aspect-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer';
    });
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

    // If user is working in mm/cm mode, keep physical mm/cm constant and recompute actual pixels!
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

    updatePreviewSummary();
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

    // Decoupled: NEVER mutate the user's left-side crop selection when applying target size presets!
    state.hasCustomTargetSize = true;
    state.dpi = p.dpi;
    setDpiUI(p.dpi);
    state.unit = p.unit;
    setUnitTabUI(p.unit);

    const outW = unitToPx(p.w, p.unit, p.dpi);
    let outH;
    if (p.h !== null) {
      outH = unitToPx(p.h, p.unit, p.dpi);
    } else {
      const cropRatio = state.crop.w / Math.max(1, state.crop.h);
      outH = Math.max(1, Math.round(outW / cropRatio));
    }

    state.outPxW = outW;
    state.outPxH = outH;
    renderResizeInputs();
    updatePreviewSummary();
    scheduleEstimateUpdate();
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
    const src = state.workingCanvas;
    const sx = Math.round(state.crop.x);
    const sy = Math.round(state.crop.y);
    const sw = Math.max(1, Math.round(state.crop.w));
    const sh = Math.max(1, Math.round(state.crop.h));
    const targetW = Math.max(1, Math.min(12000, Math.round(state.outPxW)));
    const targetH = Math.max(1, Math.min(12000, Math.round(state.outPxH)));

    // Step 1: Extract exact cropped region
    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = sw;
    cropCanvas.height = sh;
    cropCanvas.getContext('2d').drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);

    // Step 2: Prepare final output canvas
    const finalCanvas = document.createElement('canvas');
    finalCanvas.width = targetW;
    finalCanvas.height = targetH;
    const fCtx = finalCanvas.getContext('2d');
    fCtx.imageSmoothingEnabled = true;
    fCtx.imageSmoothingQuality = 'high';

    const needsWhiteBg = state.format === 'image/jpeg' || (state.fitMode === 'contain' && state.containBg === 'white');
    if (needsWhiteBg) {
      fCtx.fillStyle = '#ffffff';
      fCtx.fillRect(0, 0, targetW, targetH);
    }

    if (state.fitMode === 'contain') {
      // Fit 100% of cropped region proportionally inside targetW × targetH with centered padding
      const scale = Math.min(targetW / sw, targetH / sh);
      const drawW = Math.max(1, Math.round(sw * scale));
      const drawH = Math.max(1, Math.round(sh * scale));
      const dx = Math.round((targetW - drawW) / 2);
      const dy = Math.round((targetH - drawH) / 2);

      const stepped = downscaleCanvasMultiStep(cropCanvas, drawW, drawH);
      fCtx.drawImage(stepped, 0, 0, stepped.width, stepped.height, dx, dy, drawW, drawH);
    } else {
      // 'lock' (already proportional) or 'stretch' (exact fill)
      const stepped = downscaleCanvasMultiStep(cropCanvas, targetW, targetH);
      fCtx.drawImage(stepped, 0, 0, stepped.width, stepped.height, 0, 0, targetW, targetH);
    }

    return finalCanvas;
  }

  async function buildOutputBlob(overrideFormat) {
    const canvas = renderOutputCanvas();
    if (!canvas) return null;
    const mime = overrideFormat || state.format;
    const quality = mime === 'image/png' ? undefined : Math.max(0.1, Math.min(1, state.quality / 100));

    const rawBlob = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
    if (!rawBlob) return null;

    // Inject real DPI metadata for PNG (pHYs) and JPEG (JFIF)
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
      // Clipboard API universally accepts image/png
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

  // ── Event Wiring & Initialization ─────────────────────────
  function initApp() {
    updateDarkToggleIcon(document.documentElement.classList.contains('dark'));
    switchLanguage(state.lang);

    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('image-file-input');
    const selectBtn = document.getElementById('select-image-btn');
    const changeBtn = document.getElementById('btn-change-image');
    const resetBtn = document.getElementById('btn-reset-editor');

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

    // Reset Editor
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!state.origImg) return;
        state.rotation = 0;
        state.flipH = false;
        state.flipV = false;
        state.cropAspectKey = 'free';
        state.cropAspectRatio = null;
        state.hasCustomTargetSize = false;
        setAspectButtonUI('free');
        rebuildWorkingCanvas(true);
        showToast(t('toastReset'));
      });
    }

    // Aspect Ratio Presets
    const aspectMap = {
      free: null,
      '1:1': 1,
      '4:3': 4 / 3,
      '16:9': 16 / 9,
      a4: 1 / Math.SQRT2,
      hwp: 3 / 2
    };
    document.querySelectorAll('.aspect-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-aspect');
        state.cropAspectKey = key;
        state.cropAspectRatio = aspectMap[key] || null;
        setAspectButtonUI(key);
        if (state.cropAspectRatio && state.workingCanvas) {
          applyAspectRatioToCrop(state.cropAspectRatio);
          drawEditorCanvas();
          updateCropInfoLabel();
          syncOutputSizeFromCrop();
          scheduleEstimateUpdate();
        }
      });
    });

    // Transform buttons
    document.getElementById('btn-rotate-left')?.addEventListener('click', () => {
      state.rotation = (state.rotation + 270) % 360;
      rebuildWorkingCanvas(true);
    });
    document.getElementById('btn-rotate-right')?.addEventListener('click', () => {
      state.rotation = (state.rotation + 90) % 360;
      rebuildWorkingCanvas(true);
    });
    document.getElementById('btn-flip-h')?.addEventListener('click', () => {
      state.flipH = !state.flipH;
      rebuildWorkingCanvas(false);
    });
    document.getElementById('btn-flip-v')?.addEventListener('click', () => {
      state.flipV = !state.flipV;
      rebuildWorkingCanvas(false);
    });
    document.getElementById('btn-select-full')?.addEventListener('click', () => {
      if (!state.workingCanvas) return;
      state.cropAspectKey = 'free';
      state.cropAspectRatio = null;
      setAspectButtonUI('free');
      state.crop = { x: 0, y: 0, w: state.workingCanvas.width, h: state.workingCanvas.height };
      drawEditorCanvas();
      updateCropInfoLabel();
      syncOutputSizeFromCrop();
      scheduleEstimateUpdate();
    });

    // Unit tabs
    document.querySelectorAll('.unit-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setUnitTabUI(btn.getAttribute('data-unit'));
      });
    });

    // Fit Mode & Contain Background controls
    document.querySelectorAll('.fit-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setFitModeUI(btn.getAttribute('data-fit'));
      });
    });
    document.querySelectorAll('.contain-bg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setContainBgUI(btn.getAttribute('data-bg'));
      });
    });

    // Width / Height manual input (Decoupled from left crop box!)
    const wInput = document.getElementById('input-width');
    const hInput = document.getElementById('input-height');

    if (wInput) {
      wInput.addEventListener('input', () => {
        const val = parseFloat(wInput.value);
        if (!val || val <= 0) return;
        state.hasCustomTargetSize = true;
        state.outPxW = unitToPx(val, state.unit, state.dpi);
        if (state.fitMode === 'lock' && state.crop.w > 0 && state.crop.h > 0) {
          const ratio = state.crop.w / state.crop.h;
          state.outPxH = Math.max(1, Math.round(state.outPxW / ratio));
          const hVal = pxToUnit(state.outPxH, state.unit, state.dpi);
          hInput.value = state.unit === 'px' ? String(Math.round(hVal)) : hVal.toFixed(1);
        }
        updatePreviewSummary();
        scheduleEstimateUpdate();
      });
    }

    if (hInput) {
      hInput.addEventListener('input', () => {
        const val = parseFloat(hInput.value);
        if (!val || val <= 0) return;
        state.hasCustomTargetSize = true;
        state.outPxH = unitToPx(val, state.unit, state.dpi);
        if (state.fitMode === 'lock' && state.crop.w > 0 && state.crop.h > 0) {
          const ratio = state.crop.w / state.crop.h;
          state.outPxW = Math.max(1, Math.round(state.outPxH * ratio));
          const wVal = pxToUnit(state.outPxW, state.unit, state.dpi);
          wInput.value = state.unit === 'px' ? String(Math.round(wVal)) : wVal.toFixed(1);
        }
        updatePreviewSummary();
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
