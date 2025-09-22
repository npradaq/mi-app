import type { Author } from "@/types/author";

export const A1: Author = {
  id: 1000,
  name: "J.K. Rowling",
  birthDate: "1965-07-31",
  description: "Writer",
  image: "https://example.com/jk.jpg",
};

export const A2: Author = {
  id: 1001,
  name: "Stephen King",
  birthDate: "1947-09-21",
  description: "Writer",
  image: "https://example.com/king.jpg",
};

export const AUTHORS: Author[] = [A1, A2];
