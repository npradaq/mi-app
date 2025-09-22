import "@testing-library/jest-dom";

jest.mock("@/i18n/config", () => ({}));

type TOptions = { defaultValue?: string } & Record<string, unknown>;

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (k: string, opts?: TOptions) =>
      typeof opts?.defaultValue === "string" ? opts.defaultValue : k,
  }),
  initReactI18next: { type: "3rdParty", init: jest.fn() },
}));
