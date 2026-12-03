import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

/**
 * Contenu SEO bilingue de la page d'accueil :
 * intro, guide « Comment ça marche », FAQ (balises sémantiques).
 */
export default function HomeSeoSections() {
  const { t, i18n } = useTranslation();

  const jumps = t('homeSeo.jumps', { returnObjects: true });
  const steps = t('homeSeo.how.steps', { returnObjects: true });
  const factors = t('homeSeo.sizing.factors', { returnObjects: true });
  const sizes = t('homeSeo.sizing.sizes', { returnObjects: true });
  const buttLines = t('homeSeo.butt1000.lines', { returnObjects: true });
  const buriedChecks = t('homeSeo.buried.checks', { returnObjects: true });
  const buriedCases = t('homeSeo.buried.cases', { returnObjects: true });
  const usagePoints = t('homeSeo.usage.points', { returnObjects: true });
  const sources = t('homeSeo.usage.sources', { returnObjects: true });
  const faqItems = t('homeSeo.faq.items', { returnObjects: true });

  const safeJumps = Array.isArray(jumps) ? jumps : [];
  const safeSteps = Array.isArray(steps) ? steps : [];
  const safeFactors = Array.isArray(factors) ? factors : [];
  const safeSizes = Array.isArray(sizes) ? sizes : [];
  const safeButtLines = Array.isArray(buttLines) ? buttLines : [];
  const safeBuriedChecks = Array.isArray(buriedChecks) ? buriedChecks : [];
  const safeBuriedCases = Array.isArray(buriedCases) ? buriedCases : [];
  const safeUsage = Array.isArray(usagePoints) ? usagePoints : [];
  const safeSources = Array.isArray(sources) ? sources : [];
  const safeFaq = Array.isArray(faqItems) ? faqItems : [];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: (i18n.resolvedLanguage || i18n.language || 'fr').slice(0, 2),
    mainEntity: safeFaq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {safeFaq.length > 0 && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        </Helmet>
      )}

      <section
        id="recuperation-eau-pluie"
        aria-labelledby="home-seo-intro-title"
        className="mx-auto mt-4 max-w-4xl px-4 sm:px-6"
      >
        <h2
          id="home-seo-intro-title"
          className="font-display text-2xl font-bold text-sky-deep sm:text-3xl"
        >
          {t('homeSeo.intro.title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.intro.body')}
        </p>
        {safeJumps.length > 0 && (
          <nav
            aria-label={t('homeSeo.jumpLabel')}
            className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold"
          >
            {safeJumps.map((jump) => (
              <a
                key={jump.href}
                href={jump.href}
                className="inline-flex min-h-12 items-center text-sky-mid underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-mid"
              >
                {jump.label}
              </a>
            ))}
          </nav>
        )}
      </section>

      <section
        id="comment-ca-marche"
        aria-labelledby="home-seo-how-title"
        className="mx-auto mt-8 max-w-4xl px-4 sm:px-6"
      >
        <h2
          id="home-seo-how-title"
          className="font-display text-2xl font-bold text-sky-deep sm:text-3xl"
        >
          {t('homeSeo.how.title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.how.lead')}
        </p>

        <ol className="mt-5 space-y-4">
          {safeSteps.map((step, index) => (
            <li key={step.title} className="border-l-2 border-aqua/60 pl-4 sm:pl-5">
              <h3 className="font-display text-lg font-bold text-sky-deep">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-deep/70 sm:text-base">
                {step.body}
              </p>
              <span className="sr-only">
                {t('homeSeo.how.title')} — {index + 1}/{safeSteps.length}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="taille-cuve"
        aria-labelledby="home-seo-sizing-title"
        className="mx-auto mt-8 max-w-4xl px-4 sm:px-6"
      >
        <h2
          id="home-seo-sizing-title"
          className="font-display text-2xl font-bold text-sky-deep sm:text-3xl"
        >
          {t('homeSeo.sizing.title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.sizing.lead')}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.sizing.compare')}
        </p>

        <div className="mt-5 space-y-4">
          {safeFactors.map((factor) => (
            <div key={factor.title}>
              <h3 className="font-display text-lg font-bold text-sky-deep">{factor.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-deep/70 sm:text-base">
                {factor.body}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-6 font-display text-lg font-bold text-sky-deep">
          {t('homeSeo.sizing.sizesTitle')}
        </h3>
        <ul className="mt-3 space-y-3">
          {safeSizes.map((size) => (
            <li key={size.range} className="text-sm leading-relaxed text-sky-deep/75 sm:text-base">
              <span className="font-semibold text-sky-deep">{size.range}.</span> {size.body}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.sizing.note')}
        </p>
        <a
          href="#calculateur"
          className="mt-5 inline-flex min-h-12 items-center rounded-2xl bg-sky-mid px-5 py-3 font-display text-sm font-bold text-white transition hover:bg-sky-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-mid"
        >
          {t('homeSeo.sizing.cta')}
        </a>
      </section>

      <section
        id="recuperateur-1000-l"
        aria-labelledby="home-seo-butt1000-title"
        className="mx-auto mt-8 max-w-4xl px-4 sm:px-6"
      >
        <h2
          id="home-seo-butt1000-title"
          className="font-display text-2xl font-bold text-sky-deep sm:text-3xl"
        >
          {t('homeSeo.butt1000.title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.butt1000.lead')}
        </p>
        <h3 className="mt-6 font-display text-lg font-bold text-sky-deep">
          {t('homeSeo.butt1000.exampleTitle')}
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.butt1000.exampleIntro')}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.butt1000.setup')}
        </p>
        {safeButtLines.length > 0 && (
          <ul className="mt-3 max-w-3xl space-y-2">
            {safeButtLines.map((line) => (
              <li key={line} className="text-sm leading-relaxed text-sky-deep/75 sm:text-base">
                {line}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.butt1000.reading')}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.butt1000.garden')}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.butt1000.check')}
        </p>
        <a
          href="#calculateur"
          className="mt-4 inline-flex min-h-12 items-center font-semibold text-sky-mid underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-mid"
        >
          {t('homeSeo.butt1000.calculatorLink')}
        </a>
      </section>

      <section
        id="cuve-enterree"
        aria-labelledby="home-seo-buried-title"
        className="mx-auto mt-8 max-w-4xl px-4 sm:px-6"
      >
        <h2
          id="home-seo-buried-title"
          className="font-display text-2xl font-bold text-sky-deep sm:text-3xl"
        >
          {t('homeSeo.buried.title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.buried.lead')}
        </p>
        <p className="mt-2">
          <a
            href={t('homeSeo.buried.sourceHref')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center text-sm font-semibold text-sky-mid underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-mid"
          >
            {t('homeSeo.buried.sourceLabel')}
          </a>
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.buried.when')}
        </p>
        <h3 className="mt-6 font-display text-lg font-bold text-sky-deep">
          {t('homeSeo.buried.checksTitle')}
        </h3>
        <div className="mt-4 space-y-4">
          {safeBuriedChecks.map((check) => (
            <div key={check.title}>
              <h3 className="font-display text-lg font-bold text-sky-deep">{check.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-deep/70 sm:text-base">
                {check.body}
              </p>
            </div>
          ))}
        </div>
        <h3 className="mt-6 font-display text-lg font-bold text-sky-deep">
          {t('homeSeo.buried.casesTitle')}
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.buried.casesLead')}
        </p>
        <div className="mt-4 space-y-4">
          {safeBuriedCases.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg font-bold text-sky-deep">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-deep/70 sm:text-base">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.buried.close')}
        </p>
        <a
          href="#calculateur"
          className="mt-4 inline-flex min-h-12 items-center font-semibold text-sky-mid underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-mid"
        >
          {t('homeSeo.buried.calculatorLink')}
        </a>
      </section>

      <section
        id="consommation-eau"
        aria-labelledby="home-seo-usage-title"
        className="mx-auto mt-8 max-w-4xl px-4 sm:px-6"
      >
        <h2
          id="home-seo-usage-title"
          className="font-display text-2xl font-bold text-sky-deep sm:text-3xl"
        >
          {t('homeSeo.usage.title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.usage.lead')}
        </p>
        <div className="mt-5 space-y-4">
          {safeUsage.map((point) => (
            <div key={point.title}>
              <h3 className="font-display text-lg font-bold text-sky-deep">{point.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-deep/70 sm:text-base">
                {point.body}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.usage.assumptions')}
        </p>
        {safeSources.length > 0 && (
          <div className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-deep/70">
            <p className="font-semibold text-sky-deep">{t('homeSeo.usage.sourcesLabel')}</p>
            <ul className="mt-1 space-y-1">
              {safeSources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center text-sky-mid underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-mid"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section
        id="faq"
        aria-labelledby="home-seo-faq-title"
        className="mx-auto mt-8 mb-2 max-w-4xl px-4 sm:px-6"
      >
        <h2
          id="home-seo-faq-title"
          className="font-display text-2xl font-bold text-sky-deep sm:text-3xl"
        >
          {t('homeSeo.faq.title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-deep/75 sm:text-base">
          {t('homeSeo.faq.lead')}
        </p>

        <div className="mt-5 space-y-4">
          {safeFaq.map((item) => (
            <article
              key={item.question}
              className="border-b border-sky-mid/10 pb-4 last:border-b-0"
            >
              <h3 className="font-display text-base font-bold text-sky-deep sm:text-lg">
                {item.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-deep/70 sm:text-base">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
