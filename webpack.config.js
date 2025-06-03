const path = require("path");
const webpack = require("webpack");

const entryFile = path.resolve(__dirname, "client", "src", "index.js")
const outputDir = path.resolve(__dirname, "client", "dist")

module.exports = {
    entry: entryFile,
    output: {
        path: outputDir,
        filename: "bundle.js",
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                use: [
                    "babel-loader",
                ],
                exclude: /node_modules/,
            },
            {
                test: /\.css$/,
                use: [
                    "style-loader",
                    "css-loader",
                ],
            }
        ]
    },
    devServer: {
        static: "client/dist/",
        hot: true,
    }
}