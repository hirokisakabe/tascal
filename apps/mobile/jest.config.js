/** @type {import('jest').Config} */
module.exports = {
  preset: "jest-expo",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
  // jest-expo のデフォルトに、override で ESM のみになった依存を追加する
  // (query-string 9 / decode-uri-component 0.5 などは CommonJS を提供しない)
  transformIgnorePatterns: [
    "/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|query-string|decode-uri-component|filter-obj|split-on-first|css-what))",
    "/node_modules/react-native-reanimated/plugin/",
  ],
};
