import "./globals.css";
import type { Metadata } from "next";
import { Outfit, Manrope, Fira_Code } from "next/font/google";
import Contact from "../components/contact";
import Navbar from "../components/Navbar";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800", "900"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "AI/ML & Quantum Tech for Antenna/RF Design | 5-Day Seminar | ECE, NIT Rourkela",
  description:
    "A 5-Day Hybrid Seminar on Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design (22nd – 26th January, 2027), organized by the Department of Electronics and Communication Engineering, NIT Rourkela.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  keywords: [
    "AI/ML Antenna Design",
    "Quantum Technology RF Design",
    "Quantum Antenna Toolbox",
    "ECE Seminar NIT Rourkela",
    "Qiskit Antenna Seminar",
    "Quantum Rydberg Receiver",
    "Physics Informed Machine Learning Electromagnetics",
    "Edge ML Raspberry Pi ESP32",
    "NIT Rourkela ECE 2027",
  ],
  authors: [{ name: "Department of ECE, NIT Rourkela" }],
  creator: "Department of ECE, NIT Rourkela",
  publisher: "National Institute of Technology Rourkela",
  openGraph: {
    title:
      "5-Day Seminar: AI/ML & Quantum Technology for Antenna/RF Design | NIT Rourkela",
    description:
      "22nd – 26th January, 2027 (Hybrid Mode) • Organized by Department of Electronics and Communication Engineering, NIT Rourkela.",
    siteName: "ECE Quantum & AI/ML Antenna Seminar 2027",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "5-Day Seminar: AI/ML & Quantum Technology for Antenna/RF Design | NIT Rourkela",
    description:
      "22nd – 26th January, 2027 (Hybrid Mode) • Department of ECE, NIT Rourkela.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${manrope.variable} ${firaCode.variable}`}
      suppressHydrationWarning
    >
      <body
        className={`${manrope.className} bg-[#FAF7F2] text-stone-900 antialiased`}
        suppressHydrationWarning
      >
        <Navbar />
        <main>{children}</main>
        <Contact />
      </body>
    </html>
  );
}
