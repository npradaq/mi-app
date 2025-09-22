import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AuthorList from "@/components/AuthorList";
import { AUTHORS } from "./fixtures/authors";

const startEdit = jest.fn();
const removeAuthor = jest.fn();
jest.mock("@/context/AuthorsContext", () => ({
  useAuthors: () => ({ authors: AUTHORS, startEdit, removeAuthor }),
}));

const push = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

test("muestra tarjetas con los autores", () => {
  render(<AuthorList />);
  expect(screen.getByText("J.K. Rowling")).toBeInTheDocument();
  expect(screen.getByText("Stephen King")).toBeInTheDocument();
});

test("Editar: llama startEdit y navega a /gestionar", async () => {
  render(<AuthorList />);
  const btn = screen.getAllByRole("button", { name: /editar|edit/i })[0];
  await userEvent.click(btn);
  expect(startEdit).toHaveBeenCalledWith(AUTHORS[0]);
  expect(push).toHaveBeenCalledWith("/gestionar");
});

test("Eliminar: confirma y llama removeAuthor", async () => {
  const confirmSpy = jest.spyOn(window, "confirm").mockReturnValue(true);
  render(<AuthorList />);

  const btn = screen.getAllByRole("button", { name: /eliminar|delete/i })[0];
  await userEvent.click(btn);

  expect(removeAuthor).toHaveBeenCalledWith(AUTHORS[0].id);
  confirmSpy.mockRestore();
});
