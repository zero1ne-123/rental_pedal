require("dotenv").config();
const express = require("express");
const path = require("path");
const bikes = require("./bikes");

const server = express();
server.use(express.json());

server.get("/", (request, response) => {
  response.sendFile(path.join(__dirname, "public", "index.html"));
});

server.get("/bikes", (request, response) => {
  const { type } = request.query;
  const result = type ? bikes.filter((bike) => bike.type === type) : bikes;
  response.status(200).json(result);
});

server.get("/bikes/:id", (request, response) => {
  const bike = bikes.find((item) => item.id === Number(request.params.id));
  if (!bike) {
    return response.status(404).json({ message: "Велосипед не найден" });
  }
  response.status(200).json(bike);
});

server.listen(process.env.PORT, () => {
  console.log("Express на порту " + process.env.PORT);
});