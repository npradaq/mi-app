"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  es: {
    translation: {
      appTitle: "Mi Aplicación",
      Home: "Inicio",
      Create: "Crear",
      Authors: "Autores",
      Manage: "Gestionar",
      userFormTitle: "Datos del usuario",
      userFormSubtitle: "Completa la información básica",
      greeting: "Hola, {{name}}!",
      roleLine: "Rol actual: {{role}}",
      rolePlaceholder: "Define tu rol en el formulario",
      name: "Nombre: ",
      role: "Rol: ",
      favoriteColor: "Color Favorito",
      submit: "Enviar",
      language: "Idioma",
      spanish: "Español",
      english: "Inglés",
      nameRequired: "Campo obligatorio",
      roleMinChars: "Mínimo 2 caracteres",
      showAuthorPortal: "Lista de autores",
      createAuthorPortal: "Crear autor",
      edit: "Editar",
      delete: "Eliminar",
      noAuthors: "No hay autores aún.",
      noAuthorSelected: "No hay autor seleccionado para editar.",
      backToAuthors: "Volver a Autores",
      nameIsRequired: "El nombre es obligatorio",
      deleteConfirm: "¿Eliminar este autor?",
      birthDateShort: "Nacimiento:",
      editAuthor: "Editar autor",
      namePlaceholder: "Nombre",
      birthDate: "Fecha de nacimiento",
      description: "Descripción",
      imageUrl: "URL de imagen",
      urlPlaceholder: "https://...",
      saveChanges: "Guardar cambios",
      cancel: "Cancelar",
      back: "Volver",
      authorImageAlt: "Foto de {{name}}",
      createAuthor: "Crear:",
    },
  },
  en: {
    translation: {
      appTitle: "My Application",
      Home: "Home",
      Create: "Create",
      Authors: "Authors",
      Manage: "Manage",
      userFormTitle: "User Data",
      userFormSubtitle: "Fill in the basic information",
      greeting: "Hello, {{name}}!",
      roleLine: "Current role: {{role}}",
      rolePlaceholder: "Set your role in the form",
      name: "Name: ",
      role: "Role: ",
      favoriteColor: "Favorite Color",
      submit: "Save",
      language: "Language",
      spanish: "Spanish",
      english: "English",
      nameRequired: "Required field",
      roleMinChars: "Minimum 2 characters",
      showAuthorPortal: "List of Authors",
      createAuthorPortal: "Create Author",
      edit: "Edit",
      delete: "Delete",
      noAuthors: "No authors yet.",
      noAuthorSelected: "No author selected to edit.",
      backToAuthors: "Back to Authors",
      nameIsRequired: "Name is required",
      deleteConfirm: "Delete this author?",
      birthDateShort: "Birth date:",
      editAuthor: "Edit Author",
      namePlaceholder: "Name",
      birthDate: "Birth date",
      description: "Description",
      imageUrl: "Image URL",
      urlPlaceholder: "https://...",
      saveChanges: "Save changes",
      cancel: "Cancel",
      back: "Back",
      authorImageAlt: "Photo of {{name}}",
      createAuthor: "Create:"
    },
  },
};

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: "es",
      interpolation: { escapeValue: false },
      detection: {
        order: ["localStorage", "navigator"],
        caches: ["localStorage"],
      },
    });
}

export default i18n;
