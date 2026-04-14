let addressLat = 10;
let addressLong = 20;
let positionLat = 5;
let positionLong = 15;

let deltaX = addressLat - positionLat;
let deltaY = addressLong - positionLong;

let distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
console.log(distance);