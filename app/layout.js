import { Inter, Lexend } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata = {
  title: "LingoLevel",
  description: "Aplikasi Pembelajaran Bahasa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${inter.variable} ${lexend.variable}`}>
      <head>
        {/* Material Symbols via Google Fonts CDN */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.className} font-body-md text-body-md min-h-screen pb-24`}
      >
        {children}
      </body>
    </html>
  );
}
