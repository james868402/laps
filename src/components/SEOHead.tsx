import { Helmet } from 'react-helmet-async';

interface Props {
  title: string;
  description: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown>;
  canonicalPath?: string;
}

export default function SEOHead({ title, description, ogImage, jsonLd, canonicalPath }: Props) {
  const siteUrl = 'https://laps-test.com';
  const imageUrl = ogImage ? `${siteUrl}${ogImage}` : `${siteUrl}/images/og-default.png`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="人格测试,性格测试,LAPS,城市动物,心理学测试,自我认知" />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="zh_CN" />
      <meta property="og:site_name" content="LAPS 现代生活适应模式测试" />
      {canonicalPath && <meta property="og:url" content={`${siteUrl}${canonicalPath}`} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Canonical */}
      {canonicalPath && <link rel="canonical" href={`${siteUrl}${canonicalPath}`} />}

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
