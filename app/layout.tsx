import type { Metadata } from "next";
import "./globals.css";
import Header from "../ui/Header";
import Footer from "../ui/Footer"; // <--- SIN LLAVES { }

export const metadata: Metadata = {
  title: "Pokedex PRO",
  description: "Futuristic Pokedex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        
        <div className="flex-1">
            {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}