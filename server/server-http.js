require("dotenv").config();
const http = require("http");
const fs = require("fs");
const path = require("path");
const bikes = require("./bikes");

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
  if (request.url === "/") {
    if (request.method !== "GET") {
      return sendJson(response, 405, { message: "Метод не поддерживается" });
    }
    fs.readFile(path.join(__dirname, "public", "index.html"), (error, html) => {
      if (error) {
        return sendJson(response, 500, { message: "Ошибка сервера" });
      }
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(html);
    });
  } else if (request.url === "/bikes") {
    if (request.method !== "GET") {
      return sendJson(response, 405, { message: "Метод не поддерживается" });
    }
    sendJson(response, 200, bikes);
  } else {
    sendJson(response, 404, { message: "Маршрут не найден" });
  }
});

server.listen(process.env.PORT, () => {
  console.log("http-сервер на порту " + process.env.PORT);
});