import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const defaultImage = '/preview.jpg';
const siteUrl = 'https://your-portfolio-url.com';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  article?: boolean;
}

const SEO: React.FC<SEOProps> = ({ 
  title = 'Bernard Momanyi | Full Stack Developer & Cybersecurity Expert',
  description = 'Final-year CS student specializing in Full Stack Development, cybersecurity, predictive analytics, and rural development solutions. Certified in CEH, OSCP, and Security+.',
  image = '/preview.jpg',
  article = false
}) => {
  const { pathname } = useLocation();
  const seo = {
    title: title || 'Bernard Momanyi | Full Stack Developer & Cybersecurity Expert',
    description: description || 'Final-year CS student specializing in Full Stack Development, cybersecurity, predictive analytics, and rural development solutions. Certified in CEH, OSCP, and Security+.',
    image: image ? (image.startsWith('http') ? image : `${siteUrl}${image}`) : `${siteUrl}${defaultImage}`,
    url: `${siteUrl}${pathname}`,
  };

  // Only add canonical URL if it's not the homepage
  const canonicalUrl = pathname === '/' ? siteUrl : `${siteUrl}${pathname}`;

  return (
    <Helmet title={seo.title} titleTemplate="%s | Bernard Momanyi">
      <html lang="en" />
      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.image} />
      <link rel="canonical" href={canonicalUrl} />

      {/* OpenGraph / Facebook */}
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:site_name" content="Bernard Momanyi" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@yourtwitter" />
      <meta name="twitter:site" content="@yourtwitter" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      <meta name="twitter:image:alt" content={seo.title} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': article ? 'BlogPosting' : 'Person',
          ...(article ? {
            headline: seo.title,
            description: seo.description,
            image: seo.image,
            author: {
              '@type': 'Person',
              name: 'Bernard Momanyi',
              url: siteUrl
            },
            publisher: {
              '@type': 'Person',
              name: 'Bernard Momanyi',
              logo: {
                '@type': 'ImageObject',
                url: `${siteUrl}/logo192.png`
              }
            },
            datePublished: new Date().toISOString(),
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': seo.url
            }
          } : {
            name: 'Bernard Momanyi',
            url: siteUrl,
            sameAs: [
              'https://github.com/BernardMomanyi',
              'https://linkedin.com/in/bernard-momanyi',
            ],
            jobTitle: 'Full Stack Developer & Cybersecurity Expert',
            worksFor: {
              '@type': 'Organization',
              name: 'Self-Employed',
            },
            description: seo.description,
            image: seo.image
          })
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
