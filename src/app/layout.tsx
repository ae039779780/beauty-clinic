import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ביוטי קליניק באר שבע | ד\"ר בירן - רפואה אסתטית מתקדמת",
  description:
    "קליניקת יופי ואסתטיקה רפואית בבאר שבע. טיפולי בוטוקס, חומצה היאלורונית, PRP לשיער. ד\"ר בירן - רופא עור בעל שם עולמי. קביעת תור אונליין.",
  keywords:
    "בוטוקס באר שבע, חומצה היאלורונית באר שבע, PRP שיער באר שבע, רופא עור באר שבע, קליניקה אסתטית באר שבע, טיפול התקרחות באר שבע",
  openGraph: {
    title: "ביוטי קליניק באר שבע | ד\"ר בירן",
    description: "קליניקת יופי ואסתטיקה רפואית מתקדמת בבאר שבע",
    locale: "he_IL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              "name": "ביוטי קליניק באר שבע",
              "description": "קליניקת יופי ואסתטיקה רפואית מתקדמת בבאר שבע. בוטוקס, חומצה היאלורונית, PRP לשיער.",
              "url": "https://beautyclinic-beersheva.co.il",
              "telephone": "+972-8-XXX-XXXX",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "באר שבע",
                "addressRegion": "דרום",
                "addressCountry": "IL"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 31.2529,
                "longitude": 34.7915
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
                "opens": "09:00",
                "closes": "19:00"
              },
              "priceRange": "$$",
              "medicalSpecialty": ["Dermatology", "PlasticSurgery"],
              "availableService": [
                { "@type": "MedicalProcedure", "name": "בוטוקס", "description": "הזרקות בוטוקס להפחתת קמטים" },
                { "@type": "MedicalProcedure", "name": "חומצה היאלורונית", "description": "פילרים לעיצוב ומילוי" },
                { "@type": "MedicalProcedure", "name": "PRP לשיער", "description": "טיפול PRP לנשירת שיער והתקרחות" }
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
