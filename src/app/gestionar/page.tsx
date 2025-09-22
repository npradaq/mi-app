"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthors } from "@/context/AuthorsContext";
import type { AuthorInput } from "@/types/author";

import "@/i18n/config";
import { useTranslation } from "react-i18next";

export default function GestionarPage() {
  const router = useRouter();
  const { editing, applyEdit, cancelEdit, removeAuthor } = useAuthors();
  const { t } = useTranslation();

  const [form, setForm] = useState<AuthorInput>({
    name: "",
    birthDate: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name,
        birthDate: editing.birthDate,
        description: editing.description,
        image: editing.image,
      });
    } else {
      return;
    }
  }, [editing]);

  if (!editing) {
    return (
      <div className="container py-4">
        <div className="alert alert-info d-flex justify-content-between align-items-center">
          <span>{t("noAuthorSelected")}</span>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => router.push("/autores")}
          >
            {t("backToAuthors")}
          </button>
        </div>
      </div>
    );
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim()) {
      alert(t("nameIsRequired"));
      return;
    }
    if (!editing) return; 
    applyEdit({ ...editing, ...form });
    router.push("/autores");
  }

  function onDelete() {
    if (!editing) return; 
    if (confirm(t("deleteConfirm"))) {
      removeAuthor(editing.id);
      router.push("/autores");
    }
  }

  // si entran sin seleccionar autor
  if (!editing) {
    return (
      <div className="container py-4">
        <div className="alert alert-info d-flex justify-content-between align-items-center">
          <span>{t("noAuthorSelected")}</span>
          <button className="btn btn-primary btn-sm" onClick={() => router.push("/autores")}>
            {t("backToAuthors")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-12 col-lg-5">
          <div className="card shadow-sm">
            <img
              src={form.image || editing.image}
              alt={t("authorImageAlt", { name: form.name || editing.name })}
              className="card-img-top"
            />
            <div className="card-body">
              <h5 className="card-title mb-1">{form.name || editing.name}</h5>
              <div className="card-subtitle text-muted mb-2">
                {t("birthDateShort")} {form.birthDate || editing.birthDate}
              </div>
              <p className="card-text">{form.description || editing.description}</p>
              <div className="d-flex gap-2 mt-2">
                <button className="btn btn-outline-secondary" onClick={() => router.push("/autores")}>
                  {t("back")}
                </button>
                <button className="btn btn-danger" onClick={onDelete}>
                  {t("delete")}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">{t("editAuthor")}</h5>

              <form onSubmit={onSubmit} className="row g-3">
                <div className="col-12">
                  <label className="form-label" htmlFor="name">{t("name")}</label>
                  <input
                    id="name"
                    className="form-control"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t("namePlaceholder")}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="birthDate">{t("birthDate")}</label>
                  <input
                    id="birthDate"
                    type="date"
                    className="form-control"
                    value={form.birthDate}
                    onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label" htmlFor="description">{t("description")}</label>
                  <textarea
                    id="description"
                    className="form-control"
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label" htmlFor="image">{t("imageUrl")}</label>
                  <input
                    id="image"
                    className="form-control"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder={t("urlPlaceholder")}
                  />
                </div>

                <div className="col-12 d-flex gap-2">
                  <button className="btn btn-primary" type="submit">
                    {t("saveChanges")}
                  </button>
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => {
                      cancelEdit();
                      router.push("/autores");
                    }}
                  >
                    {t("cancel")}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
