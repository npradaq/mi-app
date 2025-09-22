"use client";

import FavAuthorList from "@/components/FavAuthorList";
import "@/i18n/config";
import { useTranslation } from "react-i18next";

export default function CrearPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-4">
      <main className="container mx-auto p-8">
        <h1>{t("showFavAuthorPortal")}</h1>
        <FavAuthorList />
      </main>
    </section>
  );
}
