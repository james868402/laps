import type { PersonalityType } from '../types';

export function getResultMeta(personality: PersonalityType): { title: string; description: string } {
  return {
    title: `LAPS测试结果: 你是${personality.nickname}(${personality.code}) | ${personality.formalName}`,
    description: personality.description.slice(0, 150) + '...',
  };
}

export function getResultJsonLD(personality: PersonalityType): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${personality.nickname} - ${personality.formalName} | LAPS人格测试结果`,
    description: personality.description,
    image: `/images/${personality.imageFile}`,
    author: {
      '@type': 'Organization',
      name: 'LAPS 现代生活适应模式测试',
    },
  };
}

export function getBreadcrumbLD(items: { name: string; url?: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

export function getFAQPageLD(faqs: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
