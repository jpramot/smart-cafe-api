/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/__test__/**/*.test.ts"],
  setupFilesAfterEnv: ["<rootDir>/__test__/utils/test-setup.ts"],
  testTimeout: 10000,
  clearMocks: true,
};
