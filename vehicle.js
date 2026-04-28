"use strict";

class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}

const myCar = new Car("Toyota", "Camry", 2023);

myCar.start();

console.log(`Car: ${myCar.year} ${myCar.make} ${myCar.model}`);
