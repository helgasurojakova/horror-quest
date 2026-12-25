import type { MetadataRoute } from 'next'
import { quests } from '@/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://questkaliningrad.ru'
  return [
    { url: base + '/' },
    ...quests
      .filter((quest) => quest.status === 'active')
      .map((quest) => ({ url: base + '/quest/' + quest.key })),
  ]
}
