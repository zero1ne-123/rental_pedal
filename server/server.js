require("dotenv").config();
const express = require("express");
const path = require("path");
const bikes = require("./bikes");
const { calcPrice, validateRental } = require("./rules");
const { loadRentals, saveRentals } = require("./storage");

const server = express();
server.use(express.json());
server.use((request, response, next) => {
  console.log(request.method, request.url);
  next();
});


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
server.get("/rentals", (request, response) => {
  response.status(200).json(loadRentals());
});

server.post("/rentals", (request, response) => {
  const rentals = loadRentals();
  const body = request.body;
  const error = validateRental(body, rentals);
  if (error) {
    return response.status(error.status).json({ message: error.message });
  }

  const bike = bikes.find((item) => item.id === body.bikeId);
  const rental = {
    id: rentals.length + 1,
    customerName: body.customerName,
    bikeId: bike.id,
    bikeName: bike.name,
    hourCount: body.hourCount,
    isWeekend: Boolean(body.isWeekend),
    needsHelmet: Boolean(body.needsHelmet),
    totalPrice: calcPrice(bike, body.hourCount, body.isWeekend, body.needsHelmet),
  };
  rentals.push(rental);
  saveRentals(rentals);
  response.status(201).json(rental);
});

server.use((request, response) => {
  response.status(404).json({ message: "Маршрут не найден" });
});

server.use((error, request, response, next) => {
  console.error(error);
  response.status(500).json({ message: "Ошибка сервера" });
});

server.listen(process.env.PORT, () => {
  console.log("Express на порту " + process.env.PORT);
});