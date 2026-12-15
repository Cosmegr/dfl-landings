import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NICHES, WHATSAPP_NUMBER } from "@/config/niches";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "es_MX",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  telephone: `+${WHATSAPP_NUMBER}`,
  areaServed: { "@type": "Country", name: "México" },
  currenciesAccepted: "MXN",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Planes por vertical",
    itemListElement: Object.values(NICHES).map((niche) => ({
      "@type": "Offer",
      url: `${SITE_URL}/${niche.slug}`,
      name: niche.shortName,
      description: niche.planDetail,
      price: niche.monthlyPrice,
      priceCurrency: "MXN",
      priceSpecification: [
        {
          "@type": "UnitPriceSpecification",
          name: "Mensualidad",
          price: niche.monthlyPrice,
          priceCurrency: "MXN",
          unitCode: "MON",
          referenceQuantity: {
            "@type": "QuantitativeValue",
            value: 1,
            unitCode: "MON",
          },
          valueAddedTaxIncluded: false,
        },
        {
          "@type": "PriceSpecification",
          name: "Setup único",
          price: niche.setupPrice,
          priceCurrency: "MXN",
          valueAddedTaxIncluded: false,
        },
      ],
      itemOffered: {
        "@type": "Service",
        name: niche.shortName,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
