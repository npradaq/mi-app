/** @type {import('jest').Config} */
module.exports = {
  rootDir: __dirname,
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["./jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "./src/$1",
    "\\.(css|less|sass|scss)$": "identity-obj-proxy",
  },
  transform: {
    "^.+\\.(ts|tsx)$": ["ts-jest", { tsconfig: "tsconfig.json" }],
  },

  testMatch: ["./tests/**/*.(test|tests|spec).[tj]sx?"],
};

