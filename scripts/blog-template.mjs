/*!
 * MeTenk blog HTML renderer.
 * ---------------------------------------------------------------------------
 * Kept separate from build-blog.mjs so page markup (head, schema, layout)
 * and filesystem/build concerns stay easy to read and change independently.
 */

import {
  SITE,
  ARTICLES,
  BLOG_LOCALES,
  blogIndexUrl,
  blogArticleUrl,
  localesForArticle,
  articlesForLocale
} from '../content/blog/index.mjs';
import { withStoreUtm, decorateBodyLinks } from './link-tracking.mjs';

const STORES = {
  chrome: {
    label: 'Chrome',
    url: 'https://chromewebstore.google.com/detail/baefifnjmlmfcdkmbkdbjiijlpggkoic',
    icon: '/resource/chromeicon.png'
  },
  clockmax: {
    label: 'Clock Max',
    url: 'https://chromewebstore.google.com/detail/amicbegakinicbbbjaocchcnphchogmk',
    icon: '/resource/chromeicon.png'
  },
  edge: {
    label: 'Edge',
    url: 'https://microsoftedge.microsoft.com/addons/detail/dakmmioineojmhdipnflmmchhfachngc',
    icon: '/resource/edge_browser_logo_icon_152998.png'
  },
  firefox: {
    label: 'Firefox',
    url: {
      en: 'https://addons.mozilla.org/en-US/firefox/addon/metenk-todo-focus-timer/',
      zh: 'https://addons.mozilla.org/zh-CN/firefox/addon/metenk-todo-focus-timer/'
    },
    icon: '/resource/firefox_browser_logo_icon_152991.png'
  }
};

const GMAILBELL_STORES = [
  {
    label: 'Chrome',
    url: 'https://chromewebstore.google.com/detail/jheooenhadecokpbhchcpadhflfpanmj',
    icon: '/resource/chromeicon.png'
  },
  {
    label: 'Edge',
    url: 'https://microsoftedge.microsoft.com/addons/detail/gcipcniihbmlpabjipbfnpapkljkjbfa',
    icon: '/resource/edge_browser_logo_icon_152998.png'
  }
];

const UI = {
  en: {
    author: 'MeTenk Team',
    by: 'By',
    published: 'Published',
    updated: 'Updated',
    minRead: (m) => `${m} min read`,
    keyPoints: 'Key points',
    faqTitle: 'Frequently asked questions',
    referencesTitle: 'References & sources',
    openFullText: 'Open full text',
    relatedLabel: 'Read next',
    ctaKicker: 'Try it today',
    ctaTitle: "Put today's twenty-five minutes in a timer",
    ctaText:
      'MeTenk is a free browser extension that keeps a Pomodoro timer, to-do list, and focus statistics in one place. Your data stays in your browser — no account required.',
    installFor: 'Install for',
    seeAll: 'See all features',
    clockmaxKicker: 'Clock Max',
    clockmaxTitle: 'Let Clock Max remember the timing',
    clockmaxText:
      'Clock Max is a free Chrome extension with recurring reminders, a world clock, countdown timers, and a to-do list. No account, and your data stays in your browser.',
    clockmaxInstall: 'Add to Chrome',
    clockmaxSee: 'See Clock Max',
    gmailbellKicker: 'GmailBell',
    gmailbellTitle: 'Let GmailBell tell you when mail arrives',
    gmailbellText:
      'GmailBell is a free browser extension that alerts you the moment new mail arrives — no need to open Gmail or keep refreshing. Local check, no password, no email-content uploads.',
    gmailbellSee: 'See GmailBell',
    softNote:
      'A quiet note: we make a small focus timer called {link}. This article isn’t about it — it’s just here if you ever want a simple timer for one round.',
    home: 'Home',
    blog: 'Articles',
    blogTitle: 'Articles — Focus, Timers, and Getting Things Done | MeTenk',
    blogEyebrow: 'MeTenk Articles',
    blogHeading: 'Short reads on focus, timers, and getting things done',
    blogLead:
      'Practical essays on attention, task management, and the small systems that help you finish what you start — written by the team behind MeTenk.',
    readArticle: 'Read article',
    breadcrumb: 'Breadcrumb',
    langMenuLabel: 'Language',
    primaryNav: 'Primary',
    footerNav: 'Footer',
    privacyLabel: 'Privacy'
  },
  zh: {
    author: 'MeTenk 团队',
    by: '作者',
    published: '发布于',
    updated: '更新于',
    minRead: (m) => `约 ${m} 分钟读完`,
    keyPoints: '要点',
    faqTitle: '常见问题',
    referencesTitle: '参考资料与原始文献',
    openFullText: '阅读开放全文',
    relatedLabel: '接着读',
    ctaKicker: '现在试试',
    ctaTitle: '把今天的二十五分钟，放进一个计时器里',
    ctaText:
      'MeTenk 是免费的浏览器扩展：番茄钟、待办清单和专注统计都在一个地方。数据只保存在你自己的浏览器里，不需要注册账号。',
    installFor: '安装到',
    seeAll: '了解全部功能',
    clockmaxKicker: 'Clock Max',
    clockmaxTitle: '把该记住的时间，交给 Clock Max',
    clockmaxText:
      'Clock Max 是免费的 Chrome 扩展：重复提醒、世界时钟、倒计时和待办都在一个地方。不需要账号，数据只保存在你自己的浏览器里。',
    clockmaxInstall: '安装到 Chrome',
    clockmaxSee: '了解 Clock Max',
    gmailbellKicker: 'GmailBell',
    gmailbellTitle: '新邮件来了，让 GmailBell 主动告诉你',
    gmailbellText:
      'GmailBell 是免费的浏览器扩展：新邮件一到就提醒你——不用打开 Gmail，也不用反复刷新。本地检测，不需要密码，不上传邮件内容。',
    gmailbellSee: '了解 GmailBell',
    softNote:
      '写在文末：我们做了一款专注一轮 25 分钟的计时工具，叫 {link}。这篇文章不是在讲它，只是留个入口。',
    home: '首页',
    blog: '文章',
    blogTitle: '文章 — 专注、计时与把事做成 | MeTenk',
    blogEyebrow: 'MeTenk 文章',
    blogHeading: '关于专注、计时与把事做成',
    blogLead:
      '写给总被分心、总觉得事情太大的你。不喊口号，只讲能落地的节奏——由 MeTenk 团队撰写。',
    readArticle: '阅读文章',
    breadcrumb: '面包屑导航',
    langMenuLabel: '语言',
    primaryNav: '主导航',
    footerNav: '页脚',
    privacyLabel: '隐私政策'
  },
  'zh-TW': {
    author: 'MeTenk 團隊',
    by: '作者',
    published: '發佈於',
    updated: '更新於',
    minRead: (m) => `約 ${m} 分鐘讀完`,
    keyPoints: '重點',
    faqTitle: '常見問題',
    referencesTitle: '參考資料與原始文獻',
    openFullText: '閱讀開放全文',
    relatedLabel: '接著讀',
    gmailbellKicker: 'GmailBell',
    gmailbellTitle: '新郵件來了，讓 GmailBell 主動告訴你',
    gmailbellText:
      'GmailBell 是免費的瀏覽器擴充功能：新郵件一到就提醒你——不用打開 Gmail，也不用反覆重新整理。本機偵測，不需要密碼，不上傳郵件內容。',
    gmailbellSee: '了解 GmailBell',
    softNote:
      '寫在文末：我們做了一款專注一輪 25 分鐘的計時工具，叫 {link}。這篇文章不是在講它，只是留個入口。',
    home: '首頁',
    blog: '文章',
    blogTitle: '文章 — 專注、計時與把事做成 | MeTenk',
    blogEyebrow: 'MeTenk 文章',
    blogHeading: '關於專注、計時與把事做成',
    blogLead:
      '寫給總被分心、總覺得事情太大的你。不喊口號，只講能落地的節奏——由 MeTenk 團隊撰寫。',
    readArticle: '閱讀文章',
    breadcrumb: '麵包屑導覽',
    langMenuLabel: '語言',
    primaryNav: '主導覽',
    footerNav: '頁尾',
    privacyLabel: '隱私權政策'
  },
  es: {
    author: 'Equipo de MeTenk',
    by: 'Por',
    published: 'Publicado',
    updated: 'Actualizado',
    minRead: (m) => `${m} min de lectura`,
    keyPoints: 'Puntos clave',
    faqTitle: 'Preguntas frecuentes',
    referencesTitle: 'Referencias y fuentes',
    openFullText: 'Texto completo',
    relatedLabel: 'Sigue leyendo',
    gmailbellKicker: 'GmailBell',
    gmailbellTitle: 'Deja que GmailBell te avise cuando llegue correo',
    gmailbellText:
      'GmailBell es una extensión gratuita del navegador que te avisa en el momento en que llega correo nuevo, sin abrir Gmail ni actualizar la bandeja una y otra vez. Detección local, sin contraseña y sin subir contenido de correos.',
    gmailbellSee: 'Ver GmailBell',
    softNote:
      'Una nota discreta: hacemos un pequeño temporizador de concentración llamado {link}. Este artículo no trata sobre él; solo está aquí por si algún día quieres un temporizador sencillo para una sesión.',
    home: 'Inicio',
    blog: 'Artículos',
    blogTitle: 'Artículos — Concentración, temporizadores y hacer las cosas | MeTenk',
    blogEyebrow: 'Artículos de MeTenk',
    blogHeading: 'Lecturas breves sobre concentración, temporizadores y hacer las cosas',
    blogLead:
      'Ensayos prácticos sobre atención, gestión de tareas y los pequeños sistemas que te ayudan a terminar lo que empiezas, escritos por el equipo de MeTenk.',
    readArticle: 'Leer artículo',
    breadcrumb: 'Ruta de navegación',
    langMenuLabel: 'Idioma',
    primaryNav: 'Navegación principal',
    footerNav: 'Pie de página',
    privacyLabel: 'Privacidad'
  },
  'pt-BR': {
    author: 'Equipe MeTenk',
    by: 'Por',
    published: 'Publicado em',
    updated: 'Atualizado em',
    minRead: (m) => `${m} min de leitura`,
    keyPoints: 'Pontos principais',
    faqTitle: 'Perguntas frequentes',
    referencesTitle: 'Referências e fontes',
    openFullText: 'Texto completo',
    relatedLabel: 'Leia a seguir',
    gmailbellKicker: 'GmailBell',
    gmailbellTitle: 'Deixe o GmailBell avisar quando chegar um e-mail',
    gmailbellText:
      'O GmailBell é uma extensão gratuita de navegador que avisa na hora em que chega um e-mail novo — sem abrir o Gmail e sem ficar atualizando. Verificação local, sem senha e sem envio de conteúdo de e-mails.',
    gmailbellSee: 'Ver o GmailBell',
    softNote:
      'Uma nota discreta: fazemos um pequeno timer de foco chamado {link}. Este artigo não é sobre ele — está aqui apenas caso você queira um timer simples para uma rodada.',
    home: 'Início',
    blog: 'Artigos',
    blogTitle: 'Artigos — Foco, timers e fazer as coisas | MeTenk',
    blogEyebrow: 'Artigos da MeTenk',
    blogHeading: 'Leituras curtas sobre foco, timers e fazer as coisas',
    blogLead:
      'Ensaios práticos sobre atenção, gestão de tarefas e os pequenos sistemas que ajudam você a terminar o que começa — escritos pela equipe da MeTenk.',
    readArticle: 'Ler artigo',
    breadcrumb: 'Trilha de navegação',
    langMenuLabel: 'Idioma',
    primaryNav: 'Navegação principal',
    footerNav: 'Rodapé',
    privacyLabel: 'Privacidade'
  },
  ja: {
    author: 'MeTenk チーム',
    by: '著者',
    published: '公開日',
    updated: '更新日',
    minRead: (m) => `約 ${m} 分で読めます`,
    keyPoints: '要点',
    faqTitle: 'よくある質問',
    referencesTitle: '参考文献・情報源',
    openFullText: '全文を読む',
    relatedLabel: '次に読む',
    gmailbellKicker: 'GmailBell',
    gmailbellTitle: '新着メールが届いたら、GmailBell が知らせてくれます',
    gmailbellText:
      'GmailBell は、新着メールが届いたその瞬間に知らせてくれる無料のブラウザ拡張機能です。Gmail を開かなくても、何度も更新しなくても大丈夫。ローカル検出、パスワード不要、メール内容のアップロードなし。',
    gmailbellSee: 'GmailBell を見る',
    softNote:
      '最後にひと言：私たちは 25 分の集中のための小さなタイマー、{link} を作っています。この記事はその紹介ではありません。一区切りのためのシンプルなタイマーが欲しくなったら、のぞいてみてください。',
    home: 'ホーム',
    blog: '記事',
    blogTitle: '記事 — 集中、タイマー、物事を成し遂げるために | MeTenk',
    blogEyebrow: 'MeTenk の記事',
    blogHeading: '集中、タイマー、物事を成し遂げるための短い読み物',
    blogLead:
      '注意力、タスク管理、そして始めたことを終わらせるための小さな仕組みについての実践的なエッセイ。MeTenk チームが書いています。',
    readArticle: '記事を読む',
    breadcrumb: 'パンくずリスト',
    langMenuLabel: '言語',
    primaryNav: 'メインナビゲーション',
    footerNav: 'フッター',
    privacyLabel: 'プライバシー'
  }
};

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(iso, locale) {
  const [y, m, d] = iso.split('-').map(Number);
  if (locale.code === 'zh') return `${y} 年 ${m} 月 ${d} 日`;
  if (locale.code === 'en') return `${MONTHS_EN[m - 1]} ${d}, ${y}`;
  return new Intl.DateTimeFormat(locale.dateLocale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

function jsonLdScript(data) {
  const body = JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">\n${body}\n  </script>`;
}

function headTags({ locale, title, description, canonicalPath, alternates, ogType, article, locales = BLOG_LOCALES }) {
  const ui = UI[locale.code];
  const lines = [];
  lines.push(`  <title>${esc(title)}</title>`);
  lines.push(`  <meta name="description" content="${esc(description)}">`);
  lines.push(`  <meta name="robots" content="index, follow">`);
  lines.push(`  <link rel="icon" type="image/png" href="/favicon.png">`);
  lines.push(`  <link rel="canonical" href="${SITE}${canonicalPath}">`);
  for (const alt of alternates) {
    lines.push(`  <link rel="alternate" hreflang="${alt.hreflang}" href="${SITE}${alt.path}">`);
  }
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${SITE}${alternates[0].path}">`);
  lines.push(`  <meta property="og:type" content="${ogType}">`);
  lines.push(`  <meta property="og:site_name" content="MeTenk">`);
  lines.push(`  <meta property="og:title" content="${esc(title)}">`);
  lines.push(`  <meta property="og:description" content="${esc(description)}">`);
  lines.push(`  <meta property="og:url" content="${SITE}${canonicalPath}">`);
  lines.push(`  <meta property="og:image" content="${SITE}/resource/og-image.png">`);
  lines.push(`  <meta property="og:image:width" content="1200">`);
  lines.push(`  <meta property="og:image:height" content="630">`);
  lines.push(`  <meta property="og:locale" content="${locale.ogLocale}">`);
  for (const other of locales) {
    if (other.code === locale.code) continue;
    lines.push(`  <meta property="og:locale:alternate" content="${other.ogLocale}">`);
  }
  if (article) {
    lines.push(`  <meta property="article:published_time" content="${article.datePublished}">`);
    lines.push(`  <meta property="article:modified_time" content="${article.dateModified}">`);
    lines.push(`  <meta property="article:section" content="${esc(article.category[locale.code])}">`);
  }
  lines.push(`  <meta name="twitter:card" content="summary_large_image">`);
  lines.push(`  <meta name="twitter:title" content="${esc(title)}">`);
  lines.push(`  <meta name="twitter:description" content="${esc(description)}">`);
  lines.push(`  <meta name="twitter:image" content="${SITE}/resource/og-image.png">`);
  lines.push(`  <link rel="stylesheet" href="/assets/blog.css">`);
  lines.push(`  <script defer src="/assets/analytics.js"></script>`);
  return lines.join('\n');
}

function siteHeader(locale, availableLocales, pathForLocale) {
  const ui = UI[locale.code];
  const langLinks = availableLocales
    .map((item) => {
      const isCurrent = item.code === locale.code;
      const href = pathForLocale(item);
      return `              <a href="${esc(href)}" hreflang="${item.hreflang}" lang="${item.htmlLang}"${
        isCurrent ? ' aria-current="page"' : ''
      }>${esc(item.label)}</a>`;
    })
    .join('\n');

  return `    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="${locale.homePath}">
          <img src="/resource/icon128.png" alt="" width="26" height="26">
          <span>MeTenk</span>
        </a>
        <nav class="topbar-nav" aria-label="${esc(ui.primaryNav)}">
          <a href="${locale.homePath}">${esc(locale.productLabel)}</a>
          <a href="${blogIndexUrl(locale)}" class="is-active" aria-current="page">${esc(ui.blog)}</a>
          <a href="${locale.aboutPath}">${esc(locale.aboutLabel)}</a>
          <details class="lang-menu">
            <summary aria-label="${esc(ui.langMenuLabel)}">${esc(locale.label)}</summary>
            <div class="lang-options">
${langLinks}
            </div>
          </details>
        </nav>
      </div>
    </header>`;
}

function siteFooter(locale) {
  const ui = UI[locale.code];
  return `    <footer class="site-footer">
      <div class="site-footer-inner">
        <span>&copy; 2026 MeTenk</span>
        <nav class="site-footer-links" aria-label="${esc(ui.footerNav)}">
          <a href="${locale.homePath}">${esc(ui.home)}</a>
          <a href="${blogIndexUrl(locale)}">${esc(ui.blog)}</a>
          <a href="${locale.aboutPath}">${esc(locale.aboutLabel)}</a>
          <a href="${locale.clockmaxPath}">Clock Max</a>
          <a href="${locale.privacyPath}">${esc(ui.privacyLabel)}</a>
        </nav>
      </div>
    </footer>`;
}

function ctaPanel(locale, article) {
  const ui = UI[locale.code];

  // Classical / essay-style pieces stay quiet: one line, no buttons, no box.
  if (article && article.cta === 'minimal') {
    const link = `<a href="${locale.homePath}">MeTenk</a>`;
    return `        <p class="cta-note">${esc(ui.softNote).replace('{link}', link)}</p>`;
  }

  const slug = article ? article.slug : 'blog-index';

  if (article && article.product === 'gmailbell') {
    const gmailbellPath = locale.dir ? `/${locale.dir}/gmailbell.html` : '/gmailbell.html';
    const buttons = GMAILBELL_STORES.map(
      (store) =>
        `            <a class="store-btn" href="${esc(withStoreUtm(store.url, { medium: 'blog', campaign: slug, content: 'bottom_cta' }))}" data-track-placement="bottom_cta" target="_blank" rel="noopener noreferrer">` +
        `<img src="${store.icon}" alt="" width="16" height="16">` +
        `<span>${esc(ui.installFor)} ${store.label}</span></a>`
    ).join('\n');

    return `        <aside class="cta-panel" aria-label="${esc(ui.gmailbellKicker)}">
          <p class="cta-kicker">${esc(ui.gmailbellKicker)}</p>
          <h2 class="cta-title">${esc(ui.gmailbellTitle)}</h2>
          <p class="cta-text">${esc(ui.gmailbellText)}</p>
          <div class="store-row">
${buttons}
          </div>
          <a class="cta-more" href="${esc(gmailbellPath)}" data-track-placement="bottom_cta_more">${esc(ui.gmailbellSee)} &rarr;</a>
        </aside>`;
  }

  if (article && article.product === 'clockmax') {
    return `        <aside class="cta-panel" aria-label="${esc(ui.clockmaxKicker)}">
          <p class="cta-kicker">${esc(ui.clockmaxKicker)}</p>
          <h2 class="cta-title">${esc(ui.clockmaxTitle)}</h2>
          <p class="cta-text">${esc(ui.clockmaxText)}</p>
          <div class="store-row">
            <a class="store-btn" href="${esc(withStoreUtm(STORES.clockmax.url, { medium: 'blog', campaign: slug, content: 'bottom_cta' }))}" data-track-placement="bottom_cta" target="_blank" rel="noopener noreferrer">
              <img src="${STORES.clockmax.icon}" alt="" width="16" height="16">
              <span>${esc(ui.clockmaxInstall)}</span>
            </a>
          </div>
          <a class="cta-more" href="${locale.clockmaxPath}" data-track-placement="bottom_cta_more">${esc(ui.clockmaxSee)} &rarr;</a>
        </aside>`;
  }

  const firefoxUrl = typeof STORES.firefox.url === 'string' ? STORES.firefox.url : STORES.firefox.url[locale.code];
  const stores = [
    { ...STORES.chrome },
    { ...STORES.edge },
    { ...STORES.firefox, url: firefoxUrl }
  ];
  const buttons = stores
    .map(
      (store) =>
        `            <a class="store-btn" href="${esc(withStoreUtm(store.url, { medium: 'blog', campaign: slug, content: 'bottom_cta' }))}" data-track-placement="bottom_cta" target="_blank" rel="noopener noreferrer">` +
        `<img src="${store.icon}" alt="" width="16" height="16">` +
        `<span>${esc(ui.installFor)} ${store.label}</span></a>`
    )
    .join('\n');

  return `        <aside class="cta-panel" aria-label="${esc(ui.ctaKicker)}">
          <p class="cta-kicker">${esc(ui.ctaKicker)}</p>
          <h2 class="cta-title">${esc(ui.ctaTitle)}</h2>
          <p class="cta-text">${esc(ui.ctaText)}</p>
          <div class="store-row">
${buttons}
          </div>
          <a class="cta-more" href="${locale.homePath}" data-track-placement="bottom_cta_more">${esc(ui.seeAll)} &rarr;</a>
        </aside>`;
}

function articleSchema({ locale, article, pagePath }) {
  const code = locale.code;
  const ui = UI[code];
  const pageUrl = SITE + pagePath;
  const homeUrl = SITE + locale.homePath;
  const blogUrl = SITE + blogIndexUrl(locale);

  const posting = {
    '@type': 'BlogPosting',
    '@id': `${pageUrl}#article`,
    headline: article.title[code],
    description: article.description[code],
    inLanguage: locale.hreflang,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      '@type': 'Organization',
      name: ui.author,
      url: SITE + locale.aboutPath
    },
    publisher: { '@id': `${SITE}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    isPartOf: { '@id': `${homeUrl}#website` },
    image: [`${SITE}/resource/og-image.png`],
    articleSection: article.category[code],
    keywords: article.keywords[code].join(', ')
  };

  if (Array.isArray(article.references) && article.references.length) {
    posting.citation = article.references.map((ref) => ({
      '@type': 'CreativeWork',
      name: ref.title,
      datePublished: ref.year,
      url: ref.url
    }));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'MeTenk',
        url: `${SITE}/`,
        logo: `${SITE}/resource/icon128.png`
      },
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        url: homeUrl,
        name: 'MeTenk',
        publisher: { '@id': `${SITE}/#organization` },
        inLanguage: locale.hreflang
      },
      posting,
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: ui.blog, item: blogUrl },
          { '@type': 'ListItem', position: 3, name: article.title[code], item: pageUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: article.faq[code].map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  };
}

export function renderArticle({ locale, article }) {
  const code = locale.code;
  const ui = UI[code];
  const pagePath = blogArticleUrl(locale, article.slug);
  const availableLocales = localesForArticle(article);
  const alternates = availableLocales.map((item) => ({
    hreflang: item.hreflang,
    path: blogArticleUrl(item, article.slug)
  }));
  const related = (article.related || [])
    .map((slug) => ARTICLES.find((item) => item.slug === slug))
    .filter((item) => item && item.title[code]);
  const title = `${article.title[code]} | MeTenk`;

  const faqHtml = article.faq[code]
    .map(
      (item) =>
        `            <details class="faq-item">
              <summary>${esc(item.q)}</summary>
              <p class="faq-answer">${esc(item.a)}</p>
            </details>`
    )
    .join('\n');

  const summaryHtml = article.summary[code]
    .map((line) => `            <li>${esc(line)}</li>`)
    .join('\n');

  const metaParts = [
    `<a href="${locale.aboutPath}">${esc(ui.author)}</a>`,
    `${esc(ui.published)} ${esc(formatDate(article.datePublished, locale))}`,
    esc(ui.minRead(article.readingMinutes[code]))
  ];
  if (article.dateModified && article.dateModified !== article.datePublished) {
    metaParts.splice(2, 0, `${esc(ui.updated)} ${esc(formatDate(article.dateModified, locale))}`);
  }

  const relatedCards = related
    .map(
      (item) => `            <a class="related-card" href="${blogArticleUrl(locale, item.slug)}">
              <p class="related-label">${esc(item.category[code])}</p>
              <h2 class="related-title">${esc(item.title[code])}</h2>
              <p class="related-desc">${esc(item.description[code])}</p>
            </a>`
    )
    .join('\n');

  const relatedHtml = related.length
    ? `        <section class="related" aria-label="${esc(ui.relatedLabel)}">
          <p class="related-label">${esc(ui.relatedLabel)}</p>
          <div class="related-list">
${relatedCards}
          </div>
        </section>`
    : '';

  const references = Array.isArray(article.references) ? article.references : [];
  const referenceItems = references
    .map(
      (ref, index) =>
        `            <li class="reference-item" id="ref-${index + 1}">
              <p class="reference-citation">${esc(ref.authors)} (${esc(ref.year)}). <cite>${esc(ref.title)}</cite>. ${esc(ref.venue)}.</p>
              <p class="reference-links"><a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.url)}</a>${
          ref.fullTextUrl
            ? ` <span aria-hidden="true">&middot;</span> <a href="${esc(ref.fullTextUrl)}" target="_blank" rel="noopener noreferrer">${esc(ui.openFullText)}</a>`
            : ''
        }</p>
              <p class="reference-note">${esc(ref.note[code])}</p>
            </li>`
    )
    .join('\n');

  const referencesHtml = references.length
    ? `        <section class="references-section" aria-labelledby="references-title">
          <h2 class="section-heading" id="references-title">${esc(ui.referencesTitle)}</h2>
          <ol class="references-list">
${referenceItems}
          </ol>
        </section>`
    : '';

  const head = headTags({
    locale,
    title,
    description: article.description[code],
    canonicalPath: pagePath,
    alternates,
    ogType: 'article',
    article,
    locales: availableLocales
  });

  return `<!DOCTYPE html>
<html lang="${locale.htmlLang}" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
${head}
  ${jsonLdScript(articleSchema({ locale, article, pagePath }))}
</head>
<body>
  <div class="page-bg" aria-hidden="true"></div>
${siteHeader(locale, availableLocales, (item) => blogArticleUrl(item, article.slug))}

  <main>
    <div class="wrap">
      <nav class="breadcrumb" aria-label="${esc(ui.breadcrumb)}">
        <a href="${locale.homePath}">${esc(ui.home)}</a>
        <span aria-hidden="true">/</span>
        <a href="${blogIndexUrl(locale)}">${esc(ui.blog)}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${esc(article.title[code])}</span>
      </nav>

      <article>
        <header class="article-header">
          <div class="eyebrow-row">
            <span class="eyebrow">${esc(article.category[code])}</span>
            <span class="eyebrow eyebrow--plain">${esc(ui.minRead(article.readingMinutes[code]))}</span>
          </div>
          <h1 class="article-title">${esc(article.title[code])}</h1>
          <p class="article-lead">${esc(article.description[code])}</p>
          <p class="article-meta">${metaParts.join('<span class="dot">&middot;</span>')}</p>
        </header>

        <section class="key-points" aria-label="${esc(ui.keyPoints)}">
          <p class="key-points-title">${esc(ui.keyPoints)}</p>
          <ul>
${summaryHtml}
          </ul>
        </section>

        <div class="prose">
${decorateBodyLinks(article.body[code], article.slug)}
        </div>
${referencesHtml ? `\n${referencesHtml}\n` : ''}
        <section class="faq-section" aria-labelledby="faq-title">
          <h2 class="section-heading" id="faq-title">${esc(ui.faqTitle)}</h2>
          <div class="faq-list">
${faqHtml}
          </div>
        </section>

${ctaPanel(locale, article)}
      </article>

${relatedHtml}
    </div>
  </main>

${siteFooter(locale)}
</body>
</html>
`;
}

function blogIndexSchema(locale, pagePath) {
  const ui = UI[locale.code];
  const pageUrl = SITE + pagePath;
  const homeUrl = SITE + locale.homePath;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'MeTenk',
        url: `${SITE}/`,
        logo: `${SITE}/resource/icon128.png`
      },
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        url: homeUrl,
        name: 'MeTenk',
        publisher: { '@id': `${SITE}/#organization` },
        inLanguage: locale.hreflang
      },
      {
        '@type': 'CollectionPage',
        '@id': pageUrl,
        name: ui.blogHeading,
        description: ui.blogLead,
        inLanguage: locale.hreflang,
        isPartOf: { '@id': `${homeUrl}#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: articlesForLocale(locale).map((article, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: SITE + blogArticleUrl(locale, article.slug),
            name: article.title[locale.code]
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.home, item: homeUrl },
          { '@type': 'ListItem', position: 2, name: ui.blog, item: pageUrl }
        ]
      }
    ]
  };
}

export function renderBlogIndex({ locale }) {
  const code = locale.code;
  const ui = UI[code];
  const pagePath = blogIndexUrl(locale);
  const alternates = BLOG_LOCALES.map((item) => ({
    hreflang: item.hreflang,
    path: blogIndexUrl(item)
  }));

  const cards = articlesForLocale(locale)
    .map(
      (article) => `        <a class="post-card" href="${blogArticleUrl(locale, article.slug)}">
          <div class="post-meta">
            <span class="eyebrow">${esc(article.category[code])}</span>
            <span>${esc(formatDate(article.datePublished, locale))}</span>
            <span>&middot;</span>
            <span>${esc(ui.minRead(article.readingMinutes[code]))}</span>
          </div>
          <h2 class="post-title">${esc(article.title[code])}</h2>
          <p class="post-desc">${esc(article.description[code])}</p>
          <span class="post-more">${esc(ui.readArticle)} &rarr;</span>
        </a>`
    )
    .join('\n');

  const head = headTags({
    locale,
    title: ui.blogTitle,
    description: ui.blogLead,
    canonicalPath: pagePath,
    alternates,
    ogType: 'website'
  });

  return `<!DOCTYPE html>
<html lang="${locale.htmlLang}" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
${head}
  ${jsonLdScript(blogIndexSchema(locale, pagePath))}
</head>
<body>
  <div class="page-bg" aria-hidden="true"></div>
${siteHeader(locale, BLOG_LOCALES, (item) => blogIndexUrl(item))}

  <main>
    <div class="wrap wrap--wide">
      <nav class="breadcrumb" aria-label="${esc(ui.breadcrumb)}">
        <a href="${locale.homePath}">${esc(ui.home)}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${esc(ui.blog)}</span>
      </nav>

      <header class="blog-hero">
        <p class="eyebrow">${esc(ui.blogEyebrow)}</p>
        <h1 class="blog-title">${esc(ui.blogHeading)}</h1>
        <p class="blog-lead">${esc(ui.blogLead)}</p>
      </header>

      <section class="post-list" aria-label="${esc(ui.blog)}">
${cards}
      </section>
    </div>
  </main>

${siteFooter(locale)}
</body>
</html>
`;
}
