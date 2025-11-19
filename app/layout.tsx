import type { Metadata } from "next";
import { Montserrat, Inter } from 'next/font/google';
import "./styles.css"; // Renamed globals.css to styles.css to fix build cache issue

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: "--font-sans",
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-mono", // Using mono variable for body font to map to our theme
});

export const metadata: Metadata = {
  title: "Sheila Demons | Applied Cleaning Service Technician",
  description: "Professional cleaning services in Fort Walton Beach, FL. Residential, commercial, and specialty cleaning that shines.",
    generator: 'v0.app'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body key="body" className={`${montserrat.variable} ${inter.variable} font-sans antialiased relative overflow-x-hidden`}>
        {/* Fixed Background Elements for Molten Look */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5"></div>
        </div>
        {children}
      </body>
    </html>
  );
}
