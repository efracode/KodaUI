// Obsidian Prism — Ch24 Context Guard 9 语种文案表（0 外部依赖，去 yue，非 CJK 0 汉字，含 Grill-Me Round 2 倒计时浮条）
(function (root, factory) {
  const api = factory();
  if (root) root.__agPrismContextGuardI18n = api;
  if (typeof window !== 'undefined' && window && window !== root) window.__agPrismContextGuardI18n = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  const LOCALE_MAP = Object.freeze({
    'zh-cn': 0,
    'zh-sg': 0,
    zh: 0,
    'zh-tw': 1,
    'zh-hk': 1,
    'zh-mo': 1,
    'zh-hant': 1,
    en: 2,
    ja: 3,
    ko: 4,
    es: 5,
    fr: 6,
    de: 7,
    tr: 8,
    vi: 9,
    'pt-br': 10,
    pt: 10,
  });

  const COPY = Object.freeze({
    title: [
      '自动压缩',
      '自動壓縮',
      'Auto-Compact',
      '自動圧縮',
      '자동 압축',
      'Autocompactar',
      'Auto-compaction',
      'Auto-Kompakt',
      'Oto Sikistir',
      'Tự nén',
      'Auto-compactar',
    ],
    titleTip: [
      '达到阈值后倒计时可打断 /compact，并锁住阅读位置',
      '達到閾值後倒數計時可中斷 /compact，並鎖住閱讀位置',
      'Runs interruptible countdown before /compact while pinning scroll',
      '閾値到達後に中断可能なカウントダウンで閲覧位置を保ち /compact',
      '임계치 도달 시 중단 가능한 카운트다운 후 읽기 위치 고정 /compact',
      'Cuenta regresiva interrumpible antes de /compact fijando lectura',
      'Compte a rebours interruptible avant /compact sans perdre la lecture',
      'Unterbrechbarer Countdown vor /compact mit Lesepositionsschutz',
      'Okuma konumunu koruyarak kesilebilir geri sayim ile /compact',
      'Đếm ngược có thể hủy trước khi chạy /compact đồng thời giữ vị trí đọc',
      'Contagem regressiva interruptível antes do /compact fixando a leitura',
    ],
    off: ['关闭', '關閉', 'Off', 'オフ', '끄기', 'Apagado', 'Desactive', 'Aus', 'Kapali', 'Tắt', 'Desligado'],
    clearBtn: [
      '轻量重开',
      '輕量重開',
      'Clean Restart',
      '軽量リスタート',
      '가볍게 재시작',
      'Reinicio limpio',
      'Reprise legere',
      'Neustart',
      'Temiz Baslat',
      'Mở lại gọn',
      'Reinício limpo',
    ],
    clearTip: [
      '带脱敏要点同项目开 0% 新会话（或敲 /clear）',
      '帶脫敏要點同專案開 0% 新會話（或敲 /clear）',
      'Fresh 0% same-project session with redacted brief (/clear)',
      '同プロジェクトで要約引継ぎ 0% 新規会話 (/clear)',
      '같은 프로젝트 민감정보 제거 요약 0% 새 대화 (/clear)',
      'Nueva sesion 0% en el mismo proyecto con resumen (/clear)',
      'Nouvelle session 0% meme projet avec resume (/clear)',
      'Neue 0%-Sitzung im selben Projekt mit Kurzfassung (/clear)',
      'Ayni projede temiz ozetle %0 yeni oturum (/clear)',
      'Mở phiên mới 0% cùng dự án kèm tóm tắt sạch (/clear)',
      'Nova sessão 0% no mesmo projeto com resumo (/clear)',
    ],
    briefHead: [
      '【轻量重开】',
      '【輕量重開】',
      '[Clean Restart]',
      '【軽量再開】',
      '[재시작 요약]',
      '[Reinicio]',
      '[Reprise]',
      '[Neustart]',
      '[Temiz Ozet]',
      '[Mở lại gọn]',
      '[Reinício limpo]',
    ],
    briefGoal: ['目标', '目標', 'Goal', '目標', '목표', 'Objetivo', 'Objectif', 'Ziel', 'Hedef', 'Mục tiêu', 'Objetivo'],
    briefLatest: ['进展', '進展', 'Latest', '最新', '최근', 'Ultimo', 'Dernier', 'Stand', 'Son', 'Tiến độ', 'Recente'],
    briefNext: ['焦点', '焦點', 'Next', '焦点', '초점', 'Foco', 'Focus', 'Fokus', 'Odak', 'Tiếp theo', 'Foco'],
    briefTail: [
      '请直接继续。',
      '請直接繼續。',
      'Continue directly.',
      'そのまま続行してください。',
      '바로 이어서 진행해 주세요.',
      'Continua.',
      'Continuez.',
      'Bitte fortfahren.',
      'Devam edin.',
      'Hãy tiếp tục trực tiếp.',
      'Continue diretamente.',
    ],
    countdownPrefix: [
      '上下文已达',
      '上下文已達',
      'Context at',
      'コンテキスト到達',
      '컨텍스트 도달',
      'Contexto al',
      'Contexte a',
      'Kontext bei',
      'Baglam',
      'Ngữ cảnh đạt',
      'Contexto em',
    ],
    countdownSuffix: [
      '秒后自动 /compact',
      '秒後自動 /compact',
      's until /compact',
      '秒後に自動 /compact',
      '초 후 자동 /compact',
      's para /compact',
      's avant /compact',
      's bis /compact',
      'sn sonra /compact',
      'giây tới /compact',
      's até /compact',
    ],
    cancelBtn: ['取消', '取消', 'Cancel', 'キャンセル', '취소', 'Cancelar', 'Annuler', 'Abbrechen', 'Iptal', 'Hủy', 'Cancelar'],
    snoozeBtn: [
      '延迟 2 分钟',
      '延遲 2 分鐘',
      'Snooze 2m',
      '2分延期',
      '2분 연기',
      'Posponer 2m',
      'Reporter 2m',
      '2m schieben',
      '2dk ertele',
      'Hoãn 2 phút',
      'Adiar 2m',
    ],
    compactNowBtn: [
      '立即压缩',
      '立即壓縮',
      'Compact now',
      '今すぐ圧縮',
      '지금 압축',
      'Compactar ya',
      'Compacter',
      'Jetzt kompakt',
      'Simdi sikistir',
      'Nén ngay',
      'Compactar já',
    ],
  });

  function resolveLocaleIdx(rawLang, doc, win) {
    const raw = String(
      (rawLang && rawLang !== 'auto' ? rawLang : '') ||
        doc?.documentElement?.getAttribute?.('data-ag-cs-lang') ||
        doc?.documentElement?.getAttribute?.('data-ag-prism-lang') ||
        win?.navigator?.language ||
        'en'
    )
      .trim()
      .toLowerCase()
      .replace(/_/g, '-');
    if (Object.prototype.hasOwnProperty.call(LOCALE_MAP, raw)) return LOCALE_MAP[raw];
    if (/^zh-(tw|hk|mo|hant)/.test(raw)) return 1;
    if (/^zh|^yue/.test(raw)) return 0;
    if (raw === 'vietnamese' || raw === 'tieng viet' || raw === 'tiếng việt' || raw.startsWith('vi-')) return 9;
    if (raw === 'portuguese' || raw === 'portugues' || raw === 'português' || raw.startsWith('pt-')) return 10;
    const base = raw.split('-')[0];
    return Object.prototype.hasOwnProperty.call(LOCALE_MAP, base) ? LOCALE_MAP[base] : 2;
  }

  function getCopyText(key, idx) {
    const row = COPY[key];
    if (!row) return '';
    return row[idx] !== undefined ? row[idx] : row[2] || '';
  }

  return Object.freeze({ LOCALE_MAP, COPY, resolveLocaleIdx, getCopyText });
});
