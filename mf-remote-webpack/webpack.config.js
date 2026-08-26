const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  devServer: {
    port: 3001,
    static: path.join(__dirname, "dist"),
    headers: { "Access-Control-Allow-Origin": "*" }, // needed so the host (different port) can fetch this remote's files
  },
  output: {
    publicPath: "http://localhost:3001/", // MUST be an absolute URL — host fetches assets from here
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
    ],
  },
  resolve: { extensions: [".js", ".jsx"] },
  plugins: [
    new ModuleFederationPlugin({
      name: "mf_remote", // the global namespace the host will import from, e.g. mf_remote/Button
      filename: "remoteEntry.js", // the manifest file the host fetches
      exposes: {
        "./Button": "./src/Button.jsx",
      },
      shared: {
        react: { singleton: true, requiredVersion: "^18.0.0" },
        "react-dom": { singleton: true, requiredVersion: "^18.0.0" },
      },
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" }),
  ],
};
