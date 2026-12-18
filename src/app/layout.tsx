import type { Metadata } from "next";
import { Inter, Silkscreen } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const silkscreen = Silkscreen({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

export const metadata: Metadata = {
  title: {
    default: "Diego Silva - Engenheiro de Software",
    template: "%s | Diego Silva",
  },
  description:
    "Portfólio de Diego Silva, engenheiro de software, educador e pesquisador em Educação em Computação.",
  metadataBase: new URL("https://diegocs.dev"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Diego Silva - Engenheiro de Software",
    description: "Engenharia de software, educação em computação e pesquisa.",
    url: "https://diegocs.dev",
    siteName: "Di3goCS",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/pixel.png", width: 1200, height: 1200, alt: "Avatar em pixel art de Diego Silva" }],
  },
  twitter: {
    card: "summary",
    title: "Diego Silva - Engenheiro de Software",
    description: "Engenharia de software, educação em computação e pesquisa.",
    images: ["/pixel.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      data-theme="dark"
      className={`${inter.variable} ${silkscreen.variable}`}
    >
      <head>
        <style>{`body{visibility:hidden}`}</style>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";var l=localStorage.getItem("language");document.documentElement.lang=l==="en"?"en":"pt-BR";}catch(e){document.documentElement.dataset.theme="dark";document.documentElement.lang="pt-BR";}})();`,
          }}
        />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
