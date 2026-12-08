const bikes = require("./bikes");

function calcPrice(bike, hourCount, isWeekend, needsHelmet) {
  let discount = 0;
  if (hourCount >= 4) {
    discount = 0.2;
  } else if (hourCount >= 2) {
    discount = 0.1;
  }
  let total = bike.pricePerHour * hourCount * (1 - discount);
  if (isWeekend) total += 100;
  if (needsHelmet) total += 50;
  return Math.round(total);
}

function validateRental(body, rentals) {
  if (typeof body.customerName !== "string" || body.customerName.trim().length < 2) {
    return { status: 400, message: "Укажите имя клиента" };
  }
  if (!Number.isInteger(body.hourCount) || body.hourCount < 1 || body.hourCount > 8) {
    return { status: 400, message: "Число часов: целое от 1 до 8" };
  }
  const bike = bikes.find((item) => item.id === body.bikeId);
  if (!bike) {
    return { status: 400, message: "Нет такого велосипеда" };
  }
  if (!bike.isFree || rentals.some((rental) => rental.bikeId === bike.id)) {
    return { status: 409, message: "Велосипед уже занят" };
  }
  return null;
}

module.exports = { calcPrice, validateRental };