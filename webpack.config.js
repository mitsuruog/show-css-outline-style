const CopyPlugin = require("copy-webpack-plugin");
const ESLintPlugin = require("eslint-webpack-plugin");
const path = require("path");

module.exports = {
  mode: "development",
  devtool: "inline-source-map",
  bail: true,
  entry: {
    background: "./src/background.ts",
  },
  module: {
    rules: [{
      test: /\.tsx?$/,
      use: "ts-loader",
      exclude: /node_modules/,
    },
    {
      test: /\.s[ac]ss$/i,
      use: ["style-loader", "css-loader", "sass-loader"],
    },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  output: {
    filename: "[name].js",
    path: path.resolve("dist"),
    clean: true,
  },
  plugins: [
    new ESLintPlugin({
      extensions: ["ts", "tsx"],
      fix: true,
    }),
    new CopyPlugin({
      patterns: [
        "_locales/**/*",
        "assets/icons/**/*",
        "manifest.json",
      ]
    }),
  ],
};
