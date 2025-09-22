export interface Author {
  id: number;
  name: string;
  birthDate: string;
  description: string;
  image: string;
}

export interface AuthorInput {
  name: string;
  birthDate: string;
  description: string;
  image: string;
}

export interface Editorial {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  name: string;
  isbn: string;
  image: string;
  publishingDate: string;
  description: string;
  editorial: Editorial;
}

export type OrganizationType = "PUBLICA" | "FUNDACION" | string;

export interface Organization {
  id: number;
  name: string;
  tipo: OrganizationType;
}

export interface Prize {
  id: number;
  premiationDate: string;
  name: string;
  description: string;
  organization: Organization;
}

export interface AuthorApi {
  id: number;
  birthDate: string;
  name: string;
  description: string;
  image: string;
  books: Book[];
  prizes: Prize[];
}