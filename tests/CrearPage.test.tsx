import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Page from "@/app/crear/page";

const addAuthor = jest.fn();
const push = jest.fn();

jest.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
jest.mock("@/context/AuthorsContext", () => ({ useAuthors: () => ({ addAuthor }) }));

beforeEach(() => {
  jest.clearAllMocks();
});

test("crea autor y navega a /autores", async () => {
  render(<Page />);

  const name = screen.getByLabelText(/name/i);
  await userEvent.type(name, "Autor Test");

  const birth = screen.getByLabelText(/birthDate/i) as HTMLInputElement;
  fireEvent.change(birth, { target: { value: "2000-01-01" } });

  const desc = screen.getByLabelText(/description/i);
  await userEvent.type(desc, "desc");

  const image = screen.getByPlaceholderText(/^https?:\/\//i);
  await userEvent.type(image, "https://img");

  const create = screen.getByRole("button", { name: /create/i });
  await userEvent.click(create);

  expect(addAuthor).toHaveBeenCalledWith({
    name: "Autor Test",
    birthDate: "2000-01-01",
    description: "desc",
    image: "https://img",
  });
  expect(push).toHaveBeenCalledWith("/autores");
});

test("botón Create deshabilitado si el nombre está vacío", () => {
  render(<Page />);
  expect(screen.getByRole("button", { name: /create/i })).toBeDisabled();
});
