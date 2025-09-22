import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Page from "@/app/gestionar/page";
import { A1 } from "./fixtures/authors";

const applyEdit = jest.fn();
const removeAuthor = jest.fn();
const cancelEdit = jest.fn();
const push = jest.fn();

jest.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
jest.mock("@/context/AuthorsContext", () => ({
  useAuthors: () => ({ editing: A1, applyEdit, removeAuthor, cancelEdit }),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

test("precarga datos, guarda cambios y vuelve a /autores", async () => {
  render(<Page />);

  const name = screen.getByLabelText(/name/i);
  await userEvent.clear(name);
  await userEvent.type(name, "Nuevo Nombre");

  const save = screen.getByRole("button", { name: /saveChanges/i });
  await userEvent.click(save);

  expect(applyEdit).toHaveBeenCalled();
  expect(push).toHaveBeenCalledWith("/autores");
});

test("elimina y vuelve a /autores", async () => {
  const confirmSpy = jest.spyOn(window, "confirm").mockReturnValue(true);
  render(<Page />);

  // El botón tiene texto "delete" (key)
  const del = screen.getByRole("button", { name: /delete/i });
  await userEvent.click(del);

  expect(removeAuthor).toHaveBeenCalledWith(A1.id);
  expect(push).toHaveBeenCalledWith("/autores");
  confirmSpy.mockRestore();
});
