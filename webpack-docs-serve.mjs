// import path from 'path';
import webpack from "webpack";
import webpackDevServer from "webpack-dev-server";
import { merge } from "webpack-merge";

// import VueLoaderPlugin from 'vue-loader/lib/plugin.js';
// import MiniCssExtractPlugin from 'mini-css-extract-plugin';

import common from "./webpack-docs.mjs";

// @ts-ignore
const config = merge(common, {});

// @ts-ignore
// const app = webpack(config);
// // app.compile(function(e){
// //   console.log(e);
// // })
// app.run(function(e){
//   console.log('...',e||'done');
// });

const compiler = webpack(config);
const devServerOptions = { ...config.devServer, open: true };
const server = new webpackDevServer(devServerOptions, compiler);

const runServer = async () => {
  console.log("Starting server...");
  await server.start();
};

runServer();
