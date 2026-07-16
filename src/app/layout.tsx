import type { Metadata } from "next";
import { Playfair_Display, Inter, Aldrich } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "700"],
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const aldrich = Aldrich({
  weight: ["400"],
  variable: "--font-aldrich",
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  title: "Bijou | Africa's Next Generation Luxury Real Estate & Living",
  description:
    "Discover, market, buy, rent, and experience exceptional luxury properties across Ghana with Bijou Properties, Bijou Living, and Bijou Media.",
  keywords: [
    "Luxury Real Estate Ghana",
    "Bijou Properties",
    "Bijou Living",
    "Bijou Media",
    "Accra Luxury Apartments",
    "Rent Cantonments",
    "Airbnb Accra",
    "Ghana Real Estate Investment",
  ],
  authors: [{ name: "Bijou Real Estate" }],
  openGraph: {
    title: "Bijou | Luxury Real Estate & Short-Term Living",
    description: "Experience exceptional properties across Ghana. Buy, sell, invest, and stay with Bijou.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${aldrich.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storedTheme = localStorage.getItem('theme');
                  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const theme = storedTheme === 'dark' || (!storedTheme && systemPrefersDark) ? 'dark' : 'light';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {
                  console.error(e);
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans selection:bg-[#c5a981] selection:text-[#122221]">
        {children}
      </body>
    </html>
  );
}
