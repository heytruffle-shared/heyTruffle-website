import type { Metadata } from "next";
import Pricing from "@/components/marketing/Pricing";
import PricingIncludes from "@/components/marketing/PricingIncludes";
import PricingPilotBanner from "@/components/marketing/PricingPilotBanner";
import PricingRoiCalculator from "@/components/marketing/PricingRoiCalculator";
import CaseStudiesMarquee from "@/components/case-study/CaseStudiesMarquee";
import FaqList from "@/components/faq/FaqList";
import { FAQS, PRICING_COST_FAQ } from "@/lib/data/faqs";
import PricingUndecidedCta from "@/components/marketing/PricingUndecidedCta";

const META_DESCRIPTION =
  "heytruffle plans run $299, $399 and $499 a month, each with a 90-day pilot. Weekly tuning and English and Spanish included. Volume pricing for groups.";

export const metadata: Metadata = {
  title: "Restaurant AI Voice Agent Pricing: From $299 | heytruffle",
  description: META_DESCRIPTION,
  alternates: { canonical: "/pricing/" },
};

/** The FAQ list shown on this page; also the source of the FAQPage schema,
 *  so the markup always matches the visible questions and answers. */
const PRICING_FAQS = [PRICING_COST_FAQ, ...FAQS];

const SITE_URL = "https://heytruffle.ai";
const PAGE_URL = `${SITE_URL}/pricing/`;
const ORG = { "@id": `${SITE_URL}/#organization` };

/** One monthly plan as a schema.org Offer. Keep name/price in step with the
 *  tiers in components/marketing/Pricing.tsx. */
function planOffer(name: string, price: string, description: string) {
  return {
    "@type": "Offer",
    name,
    description,
    url: PAGE_URL,
    price,
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "USD",
      unitCode: "MON",
      billingDuration: "P1M",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
    availability: "https://schema.org/InStock",
    seller: ORG,
  };
}

/* Page-specific structured data. Organization and WebSite are rendered
   site-wide by SiteJsonLd (root layout) under the same @ids, so they are
   referenced here rather than repeated. */
const PRICING_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "AI Voice Agent for Restaurants Pricing | heytruffle",
      description:
        "Pricing for heytruffle's AI voice agent for restaurants: trained for your brand, monitored by our team and improved every week. Plans from $299/mo, each starting with a 90-day pilot.",
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${PAGE_URL}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/heytruffle-logo.svg`,
      },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#faq` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Pricing", item: PAGE_URL },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "heytruffle AI Voice Agent for Restaurants",
      alternateName: "heytruffle AI Concierge",
      serviceType: "AI voice agent for restaurants",
      description:
        "An AI voice agent for restaurants, built and trained for one restaurant's menu, hours and policies, monitored by humans and tuned every week. Handles calls, reservations, orders and FAQs in English and Spanish. Every plan starts with a 90-day pilot; multi-location groups get volume pricing on the Enterprise plan.",
      provider: ORG,
      brand: ORG,
      areaServed: { "@type": "Country", name: "United States" },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Restaurants and multi-location restaurant groups",
      },
      availableChannel: {
        "@type": "ServiceChannel",
        name: "Phone",
        description: "Inbound restaurant phone calls answered by the AI voice agent",
        availableLanguage: ["English", "Spanish"],
      },
      offers: [
        planOffer(
          "Standard",
          "299",
          "Phones handled, no integrations. AI voice agent trained on your menu, hours and policies; reservations by SMS link, FAQs, hours and directions; human escalation and routing; weekly tuning and monthly analysis; bilingual English/Spanish.",
        ),
        planOffer(
          "Executive",
          "399",
          "For takeout or reservation driven restaurants. Everything in Standard plus one live integration, orders written into your POS, reservations written into your book, real-time availability and party rules, and 24/7 priority support.",
        ),
        planOffer(
          "Executive · full",
          "499",
          "For full service restaurants at volume. Everything in Executive plus order taking and reservations, catering and private events routing, real-time wait times, and a dedicated CSM team with weekly call review, analytics and tuning.",
        ),
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      isPartOf: { "@id": `${PAGE_URL}#webpage` },
      mainEntity: PRICING_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function PricingPage() {
  return (
    <main className="flex-1 mt-[80px] bg-[#f6f3ec]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRICING_SCHEMA) }}
      />
      {/* ---- Hero ---- */}
      <section className="pb-14 pt-28 md:pb-20 md:pt-24">
        <div className="mx-auto max-w-[720px] px-6 text-center">
          <p className="font-body text-[13px] font-bold uppercase tracking-[0.2em] text-[#251f21]/50">
            Pricing
          </p>
          <h1 className="mt-4 font-serif text-[40px] font-bold! leading-[110%] text-[#251f21] md:text-[52px]">
            Simple pricing<span className="text-brand-orange">.</span>
            <br />
            Full service<span className="text-brand-orange">.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[520px] font-body text-[16px] leading-relaxed text-[#251f21]/70 md:text-[18px]">
            An AI Concierge trained for your brand, monitored by our team and
            improved every week. Hospitality first.
          </p>
        </div>
      </section>

      {/* ---- Tiers ---- */}
      <Pricing />

      {/* ---- ROI calculator ---- */}
      <PricingRoiCalculator />

      {/* ---- Case studies ---- */}
      <CaseStudiesMarquee />

      {/* ---- 90-day pilot CTA ---- */}
      <PricingPilotBanner />

      {/* ---- What every plan includes ---- */}
      <PricingIncludes />

      {/* ---- FAQ ---- */}
      <section className="pt-16">
        <div className="mx-auto max-w-[820px] px-6 lg:px-10">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="mt-3 font-serif text-3xl text-[#251f21] md:text-4xl">
             Questions operators ask about AI voice agents for restaurants
            </h2>
          </div>
          <div className="mt-12">
            <FaqList faqs={PRICING_FAQS} />
          </div>
        </div>
      </section>

      {/* ---- Not sure which plan fits ---- */}
      <PricingUndecidedCta />

    </main>
  );
}
