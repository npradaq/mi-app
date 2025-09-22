"use client";

import AuthorList from "@/components/AuthorList";
import "@/i18n/config";
import { useTranslation } from "react-i18next";

export default function CrearPage() {
  const { t } = useTranslation();
  return (
    <section className="space-y-4">
      <main className="container mx-auto p-8">
        <h1>{t("showAuthorPortal")}</h1>
        <AuthorList />
      </main>
    </section>
  );
}
