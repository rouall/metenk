/*!
 * Blog content registry + route helpers.
 * ---------------------------------------------------------------------------
 * Articles are published in English (root) and Simplified Chinese (/zh/).
 * The 14 classical essays are additionally localized into Traditional Chinese,
 * Spanish, Brazilian Portuguese, and Japanese via content/blog/i18n/*.mjs.
 * Each article advertises its own available locales so hreflang clusters,
 * sitemap entries, and blog indexes stay accurate per article.
 */

import aiSourcesFocusVerification from './ai-sources-focus-verification.mjs';
import gmailRealTimeNotifications from './gmail-real-time-notifications.mjs';
import gmailNotificationsNotShowing from './gmail-notifications-not-showing.mjs';
import neverMissImportantEmailGmail from './never-miss-important-email-gmail.mjs';
import gmailWorkHoursNotifications from './gmail-work-hours-notifications.mjs';
import howLongToFormAHabit from './how-long-to-form-a-habit/index.mjs';
import howOftenStandUp from './how-often-stand-up.mjs';
import multipleTimers from './multiple-timers.mjs';
import realTimeReminders from './real-time-reminders.mjs';
import walkFirst from './walk-first.mjs';
import startCheap from './start-cheap.mjs';
import nextStep from './next-step.mjs';
import pomodoroGuide from './pomodoro-guide.mjs';
import pomodoroBreak from './pomodoro-break.mjs';
import pickThree from './pick-three.mjs';
import readYourData from './read-your-data.mjs';
import chooseFocusTool from './choose-a-focus-tool.mjs';
import multitaskingMyth from './multitasking-myth.mjs';
import whyWeProcrastinate from './why-we-procrastinate.mjs';
import phoneDistraction from './phone-distraction.mjs';
import focusTraining from './focus-training.mjs';
import prospectiveMemory from './prospective-memory.mjs';
import dailyReminders from './daily-reminders.mjs';
import smallDrops from './small-drops.mjs';
import keepFlowing from './keep-flowing.mjs';
import nearTheFinish from './near-the-finish.mjs';
import keepActing from './keep-acting.mjs';
import devotedPractice from './devoted-practice.mjs';
import longView from './long-view.mjs';
import theTiming from './the-timing.mjs';
import onePointedMind from './one-pointed-mind.mjs';
import fewerGoals from './fewer-goals.mjs';
import tooManyWants from './too-many-wants.mjs';
import masterYourself from './master-yourself.mjs';
import letGoOfResults from './let-go-of-results.mjs';
import stillness from './stillness.mjs';
import whenNoOneIsWatching from './when-no-one-is-watching.mjs';

import smallDropsI18n from './i18n/small-drops.mjs';
import keepFlowingI18n from './i18n/keep-flowing.mjs';
import nearTheFinishI18n from './i18n/near-the-finish.mjs';
import keepActingI18n from './i18n/keep-acting.mjs';
import devotedPracticeI18n from './i18n/devoted-practice.mjs';
import longViewI18n from './i18n/long-view.mjs';
import theTimingI18n from './i18n/the-timing.mjs';
import onePointedMindI18n from './i18n/one-pointed-mind.mjs';
import fewerGoalsI18n from './i18n/fewer-goals.mjs';
import tooManyWantsI18n from './i18n/too-many-wants.mjs';
import masterYourselfI18n from './i18n/master-yourself.mjs';
import letGoOfResultsI18n from './i18n/let-go-of-results.mjs';
import stillnessI18n from './i18n/stillness.mjs';
import whenNoOneIsWatchingI18n from './i18n/when-no-one-is-watching.mjs';

export const SITE = 'https://metenk.com';

const I18N_EXTENSIONS = {
  'small-drops': smallDropsI18n,
  'keep-flowing': keepFlowingI18n,
  'near-the-finish': nearTheFinishI18n,
  'keep-acting': keepActingI18n,
  'devoted-practice': devotedPracticeI18n,
  'long-view': longViewI18n,
  'the-timing': theTimingI18n,
  'one-pointed-mind': onePointedMindI18n,
  'fewer-goals': fewerGoalsI18n,
  'too-many-wants': tooManyWantsI18n,
  'master-yourself': masterYourselfI18n,
  'let-go-of-results': letGoOfResultsI18n,
  'stillness': stillnessI18n,
  'when-no-one-is-watching': whenNoOneIsWatchingI18n
};

function withTranslations(article) {
  const extra = I18N_EXTENSIONS[article.slug];
  if (!extra) return article;

  const merged = {
    ...article,
    title: { ...article.title },
    description: { ...article.description },
    keywords: { ...article.keywords },
    summary: { ...article.summary },
    category: { ...article.category },
    body: { ...article.body },
    faq: { ...article.faq },
    readingMinutes: { ...article.readingMinutes }
  };

  for (const [code, data] of Object.entries(extra)) {
    merged.title[code] = data.title;
    merged.description[code] = data.description;
    merged.keywords[code] = data.keywords;
    merged.summary[code] = data.summary;
    merged.category[code] = data.category;
    merged.body[code] = data.body;
    merged.faq[code] = data.faq;
    merged.readingMinutes[code] = data.readingMinutes;
  }

  return merged;
}

const ARTICLES_RAW = [
  neverMissImportantEmailGmail,
  gmailWorkHoursNotifications,
  gmailRealTimeNotifications,
  gmailNotificationsNotShowing,
  howOftenStandUp,
  aiSourcesFocusVerification,
  multipleTimers,
  realTimeReminders,
  howLongToFormAHabit,
  walkFirst,
  whenNoOneIsWatching,
  smallDrops,
  keepFlowing,
  nearTheFinish,
  keepActing,
  devotedPractice,
  longView,
  theTiming,
  onePointedMind,
  fewerGoals,
  tooManyWants,
  masterYourself,
  letGoOfResults,
  stillness,
  phoneDistraction,
  focusTraining,
  prospectiveMemory,
  dailyReminders,
  multitaskingMyth,
  whyWeProcrastinate,
  pomodoroGuide,
  pomodoroBreak,
  pickThree,
  readYourData,
  chooseFocusTool,
  startCheap,
  nextStep
];

/** Newest first; same-day articles keep their registry order (stable sort). */
export const ARTICLES = ARTICLES_RAW.map(withTranslations).sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished)
);

export const BLOG_LOCALES = [
  {
    code: 'en',
    dir: '',
    htmlLang: 'en',
    hreflang: 'en',
    label: 'English',
    dateLocale: 'en',
    ogLocale: 'en_US',
    homePath: '/',
    aboutPath: '/about.html',
    privacyPath: '/privacy-policy.html',
    clockmaxPath: '/clockmax.html',
    blogLabel: 'Articles',
    productLabel: 'Product',
    aboutLabel: 'About'
  },
  {
    code: 'zh',
    dir: 'zh',
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    label: '中文',
    dateLocale: 'zh',
    ogLocale: 'zh_CN',
    homePath: '/zh/',
    aboutPath: '/zh/about.html',
    privacyPath: '/zh/privacy-policy.html',
    clockmaxPath: '/zh/clockmax.html',
    blogLabel: '文章',
    productLabel: '产品',
    aboutLabel: '关于'
  },
  {
    code: 'zh-TW',
    dir: 'zh-tw',
    htmlLang: 'zh-TW',
    hreflang: 'zh-TW',
    label: '繁體中文',
    dateLocale: 'zh-TW',
    ogLocale: 'zh_TW',
    homePath: '/zh-tw/',
    aboutPath: '/zh-tw/about.html',
    privacyPath: '/zh-tw/privacy-policy.html',
    clockmaxPath: '/zh-tw/clockmax.html',
    blogLabel: '文章',
    productLabel: '產品',
    aboutLabel: '關於'
  },
  {
    code: 'es',
    dir: 'es',
    htmlLang: 'es',
    hreflang: 'es',
    label: 'Español',
    dateLocale: 'es-ES',
    ogLocale: 'es_ES',
    homePath: '/es/',
    aboutPath: '/es/about.html',
    privacyPath: '/es/privacy-policy.html',
    clockmaxPath: '/es/clockmax.html',
    blogLabel: 'Artículos',
    productLabel: 'Producto',
    aboutLabel: 'Acerca de'
  },
  {
    code: 'pt-BR',
    dir: 'pt-br',
    htmlLang: 'pt-BR',
    hreflang: 'pt-BR',
    label: 'Português (BR)',
    dateLocale: 'pt-BR',
    ogLocale: 'pt_BR',
    homePath: '/pt-br/',
    aboutPath: '/pt-br/about.html',
    privacyPath: '/pt-br/privacy-policy.html',
    clockmaxPath: '/pt-br/clockmax.html',
    blogLabel: 'Artigos',
    productLabel: 'Produto',
    aboutLabel: 'Sobre'
  },
  {
    code: 'ja',
    dir: 'ja',
    htmlLang: 'ja',
    hreflang: 'ja',
    label: '日本語',
    dateLocale: 'ja-JP',
    ogLocale: 'ja_JP',
    homePath: '/ja/',
    aboutPath: '/ja/about.html',
    privacyPath: '/ja/privacy-policy.html',
    clockmaxPath: '/ja/clockmax.html',
    blogLabel: '記事',
    productLabel: '製品',
    aboutLabel: '私たちについて'
  }
];

export const LOCALE_BY_CODE = Object.fromEntries(BLOG_LOCALES.map((l) => [l.code, l]));

/** Locales an article actually has content for (drives hreflang + sitemap). */
export function localesForArticle(article) {
  return BLOG_LOCALES.filter((locale) => article && article.title && article.title[locale.code]);
}

/** Articles available in a given locale (drives the blog index per language). */
export function articlesForLocale(locale) {
  return ARTICLES.filter((article) => article.title && article.title[locale.code]);
}

/** Canonical path of the blog index, e.g. "/blog/" or "/zh/blog/". */
export function blogIndexUrl(locale) {
  return locale.dir ? `/${locale.dir}/blog/` : '/blog/';
}

/** Canonical path of an article, e.g. "/blog/start-cheap.html". */
export function blogArticleUrl(locale, slug) {
  return `${blogIndexUrl(locale)}${slug}.html`;
}

/** Output file path relative to the project root. */
export function blogIndexFile(locale) {
  return locale.dir ? `${locale.dir}/blog/index.html` : 'blog/index.html';
}

export function blogArticleFile(locale, slug) {
  return locale.dir ? `${locale.dir}/blog/${slug}.html` : `blog/${slug}.html`;
}

export function articleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug) || null;
}

/** Latest modification date across all articles. */
export function latestModified() {
  return ARTICLES.map((a) => a.dateModified).sort().slice(-1)[0];
}

/**
 * Sitemap entries for the blog (index + articles, localized per article).
 * Consumed by scripts/build-i18n.mjs so there is a single sitemap.xml.
 */
export function blogSitemapEntries() {
  const entries = [];

  const indexAlternates = BLOG_LOCALES.map((locale) => ({
    hreflang: locale.hreflang,
    href: SITE + blogIndexUrl(locale)
  })).concat([{ hreflang: 'x-default', href: SITE + blogIndexUrl(BLOG_LOCALES[0]) }]);

  for (const locale of BLOG_LOCALES) {
    entries.push({
      loc: SITE + blogIndexUrl(locale),
      lastmod: latestModified(),
      changefreq: 'weekly',
      priority: '0.8',
      alternates: indexAlternates
    });
  }

  for (const article of ARTICLES) {
    const locales = localesForArticle(article);
    const alternates = locales.map((locale) => ({
      hreflang: locale.hreflang,
      href: SITE + blogArticleUrl(locale, article.slug)
    })).concat([
      { hreflang: 'x-default', href: SITE + blogArticleUrl(locales[0], article.slug) }
    ]);

    for (const locale of locales) {
      entries.push({
        loc: SITE + blogArticleUrl(locale, article.slug),
        lastmod: article.dateModified,
        changefreq: 'monthly',
        priority: '0.7',
        alternates
      });
    }
  }

  return entries;
}
