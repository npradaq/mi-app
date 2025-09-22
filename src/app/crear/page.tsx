"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthors } from "@/context/AuthorsContext";
import type { AuthorInput } from "@/types/author";

import "@/i18n/config";
import { useTranslation } from "react-i18next";

export default function CrearPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { addAuthor } = useAuthors();

  const [form, setForm] = useState<AuthorInput>({
    name: "",
    birthDate: "",
    description: "",
    image: "",
  });

  const nameError = form.name.trim()
    ? ""
    : t("nameIsRequired");

  const isValid = !nameError;

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.currentTarget;
    setForm((prev) => ({
      ...prev,
      [name as keyof AuthorInput]: value,
    }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValid) return;

    addAuthor(form);
    setForm({ name: "", birthDate: "", description: "", image: "" });

    router.push("/autores");
  }

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-2xl font-semibold mb-4">{t("createAuthorPortal")}</h1>

      <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
        <div className="bg-gradient-to-r from-sky-500 to-cyan-500 p-5">
          <h2 className="text-black font-medium">
            {t("createAuthor")}
          </h2>
        </div>

        <form onSubmit={onSubmit} className="p-6 grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1">
              <span className="text-sm font-medium text-gray-700">
                {t("name")}
              </span>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={[
                  "w-full rounded-lg border p-2.5 outline-none transition",
                  nameError
                    ? "border-red-400 focus:ring-2 focus:ring-red-300"
                    : "border-gray-300 focus:ring-2 focus:ring-sky-300",
                ].join(" ")}
                placeholder={t("namePlaceholder")}
                aria-invalid={!!nameError}
              />
              {nameError && (
                <span className="text-xs text-red-600" role="alert">
                  {nameError}
                </span>
              )}
            </label>

            <div>

            </div>

            <label className="grid gap-1">
              <span className="text-sm font-medium text-gray-700">
                {t("birthDate")}
              </span>
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                value={form.birthDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-2.5 outline-none focus:ring-2 focus:ring-sky-300"
              />
            </label>
          </div>

          <label className="grid gap-1">
            <span className="text-sm font-medium text-gray-700">
              {t("description")}
            </span>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-2.5 outline-none focus:ring-2 focus:ring-sky-300"
            />
          </label>

          <div className="grid gap-2">
            <label className="grid gap-1">
              <span className="text-sm font-medium text-gray-700">
                {t("imageUrl")}
              </span>
              <input
                id="image"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder={t("urlPlaceholder", {
                  defaultValue: "https://...",
                })}
                className="w-full rounded-lg border border-gray-300 p-2.5 outline-none focus:ring-2 focus:ring-sky-300"
              />
            </label>

            {form.image && (
              <div className="mt-2">
                <img
                  src={form.image}
                  alt={t("authorImageAlt", { name: form.name || "preview" })}
                  className="w-40 h-32 object-cover rounded-lg ring-1 ring-gray-200"
                />
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={!isValid}
              className={[
                "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-black transition",
                isValid
                  ? "bg-gray-900 hover:bg-black"
                  : "bg-gray-300 cursor-not-allowed",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900",
              ].join(" ")}
            >
              {t("create")}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
