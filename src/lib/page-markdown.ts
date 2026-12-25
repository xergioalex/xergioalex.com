import type { CollectionEntry } from 'astro:content';

import { getTimelineIndex } from './blog';
import type { Language } from './i18n';
import { serializePageToAgentMarkdown } from './markdown-for-agents';
import { getTranslations } from './translations';

/** Pages that end in a timeline of posts, with the tag that feeds it. */
const TIMELINE_TAGS = {
  dailybot: { tag: 'dailybot', page: 'dailybotPage' },
  entrepreneur: { tag: 'entrepreneur', page: 'entrepreneurPage' },
  portfolio: { tag: 'portfolio', page: 'portfolioPage' },
  'tech-talks': { tag: 'talks', page: 'techTalksPage' },
  trading: { tag: 'trading', page: 'tradingPage' },
} as const;

/** Render the Markdown twin of a static page, including its post timeline. */
export async function renderPageMarkdown(
  page: CollectionEntry<'pages'>,
  slug: string,
  lang: Language
): Promise<string> {
  const source = TIMELINE_TAGS[slug as keyof typeof TIMELINE_TAGS];
  const timeline = source && {
    heading: getTranslations(lang)[source.page].timelineTitle,
    entries: await getTimelineIndex(source.tag, lang),
  };
  return serializePageToAgentMarkdown(page, { slug, lang, timeline });
}
