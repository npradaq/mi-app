import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { AuthorsProvider, useAuthors } from "@/context/AuthorsContext";
import { AUTHORS, A1 } from "./fixtures/authors";

let fetchMock: jest.Mock;

beforeEach(() => {
  fetchMock = jest.fn().mockResolvedValue({
    json: async () => AUTHORS,
  });

  globalThis.fetch = fetchMock as unknown as typeof fetch;
});

afterEach(() => {
  jest.resetAllMocks();
});

function Consumer() {
  const { authors, addAuthor, removeAuthor, startEdit, applyEdit, cancelEdit, editing } = useAuthors();
  return (
    <div>
      <div data-testid="count">{authors.length}</div>
      <div data-testid="editing">{editing ? editing.name : "none"}</div>

      <button onClick={() => addAuthor({ name: "Nuevo", birthDate: "2000-01-01", description: "", image: "" })}>
        add
      </button>
      <button onClick={() => removeAuthor(A1.id)}>removeA1</button>
      <button onClick={() => startEdit(A1)}>start</button>
      <button onClick={() => applyEdit({ ...A1, name: "Editado" })}>apply</button>
      <button onClick={() => cancelEdit()}>cancel</button>
    </div>
  );
}

test("carga autores y soporta add/remove/edit", async () => {
  render(
    <AuthorsProvider>
      <Consumer />
    </AuthorsProvider>
  );

  await waitFor(() => expect(screen.getByTestId("count")).toHaveTextContent("2"));

  fireEvent.click(screen.getByText("add"));
  expect(screen.getByTestId("count")).toHaveTextContent("3");

  fireEvent.click(screen.getByText("start"));
  expect(screen.getByTestId("editing")).toHaveTextContent("J.K. Rowling");

  fireEvent.click(screen.getByText("apply"));
  expect(screen.getByTestId("editing")).toHaveTextContent("none");

  fireEvent.click(screen.getByText("removeA1"));
  expect(screen.getByTestId("count")).toHaveTextContent("2");
});
