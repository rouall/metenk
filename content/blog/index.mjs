/*!
 * Blog content registry + route helpers.
 * ---------------------------------------------------------------------------
 * Articles are published in English (root) and Simplified Chinese (/zh/).
 * Other languages can be added later by extending BLOG_LOCALES and adding the
 * matching `code` blocks to each article.
 */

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

export const SITE = 'https://metenk.com';

const ARTICLES_RAW = [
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
export const ARTICLES = [...ARTICLES_RAW].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished)
);

export const BLOG_LOCALES = [
  {
    code: 'en',
    dir: '',
    htmlLang: 'en',
    hreflang: 'en',
    label: 'English',
    switchLabel: '中文',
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
    switchLabel: 'English',
    dateLocale: 'zh',
    ogLocale: 'zh_CN',
    homePath: '/zh/',
    aboutPath: '/zh/about.html',
    privacyPath: '/zh/privacy-policy.html',
    clockmaxPath: '/zh/clockmax.html',
    blogLabel: '文章',
    productLabel: '产品',
    aboutLabel: '关于'
  }
];

export const LOCALE_BY_CODE = Object.fromEntries(BLOG_LOCALES.map((l) => [l.code, l]));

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
 * Sitemap entries for the blog (index + articles, all supported locales).
 * Consumed by scripts/build-i18n.mjs so there is a single sitemap.xml.
 */
export function blogSitemapEntries() {
  const entries = [];

  const alternatesFor = (pathFor) =>
    BLOG_LOCALES.map((locale) => ({
      hreflang: locale.hreflang,
      href: SITE + pathFor(locale)
    })).concat([{ hreflang: 'x-default', href: SITE + pathFor(BLOG_LOCALES[0]) }]);

  for (const locale of BLOG_LOCALES) {
    entries.push({
      loc: SITE + blogIndexUrl(locale),
      lastmod: latestModified(),
      changefreq: 'weekly',
      priority: '0.8',
      alternates: alternatesFor((l) => blogIndexUrl(l))
    });
  }

  for (const article of ARTICLES) {
    for (const locale of BLOG_LOCALES) {
      entries.push({
        loc: SITE + blogArticleUrl(locale, article.slug),
        lastmod: article.dateModified,
        changefreq: 'monthly',
        priority: '0.7',
        alternates: alternatesFor((l) => blogArticleUrl(l, article.slug))
      });
    }
  }

  return entries;
}
