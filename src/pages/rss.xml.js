import rss from '@astrojs/rss';
import { buildFeedOptions } from '@/lib/rss';

export async function GET(context) {
  return rss(await buildFeedOptions('en', context.site));
}
