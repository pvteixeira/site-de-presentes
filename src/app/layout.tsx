import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Alex_Brush, WindSong } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const alexBrush = Alex_Brush({
  weight: "400",
  variable: "--font-signature",
  subsets: ["latin"],
});

const windSong = WindSong({
  weight: ["400", "500"],
  variable: "--font-windsong",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aline e Klécio - Lista de Presentes",
  description: "Agradecemos por fazer parte do nosso sonho. Contribua com nossa lista de presentes.",
  icons: {
    icon: [
      { url: "/favicon-round.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon-round.png",
    apple: "/favicon-round.png",
  },
  other: {
    'color-scheme': 'light',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      style={{ colorScheme: 'light' }}
      className={`${inter.variable} ${cormorant.variable} ${alexBrush.variable} ${windSong.variable} h-full antialiased light`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#09090B]" style={{ colorScheme: 'light' }}>
        {children}
      </body>
    </html>
  );
}
