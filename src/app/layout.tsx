import type { Metadata } from "next";

import "bootstrap/dist/css/bootstrap.min.css";

import { UserProvider } from "@/context/UserContext";
import { AuthorsProvider } from "@/context/AuthorsContext";
import HtmlLangSync from "./HtmlLangSync";

import Header from "@/components/Header";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "Mi App",
  description: "Demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh flex flex-col">
        <UserProvider>
          <HtmlLangSync />
          <Header />
          <AuthorsProvider>
          <main className="container mx-auto p-8 flex-1">
            {children}
          </main>
          <Footer />
          </AuthorsProvider>
        </UserProvider>
      </body>
    </html>
  );
}