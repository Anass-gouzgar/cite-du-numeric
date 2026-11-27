import { Poppins } from "next/font/google";
import "@/styles/globals.css";
import { site } from "@/content/site";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

const description =
  "Incubateur pour entrepreneurs : accompagnement de l'idée au lancement, création de site web, design, étude de marché, espace événementiel, studios et domiciliation.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    title: site.name,
    description,
    images: [{ url: "/images/thumbnail.webp", width: 1200, height: 800, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#13181E" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
