import { LandingTemplate } from '@/components/templates/LandingTemplate';
import { site } from '@/lib/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  description: site.description,
  telephone: `+${site.phone}`,
  sameAs: [site.instagram],
  knowsAbout: ['Criação de sites', 'SEO', 'Automação de atendimento'],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingTemplate />
    </>
  );
}
