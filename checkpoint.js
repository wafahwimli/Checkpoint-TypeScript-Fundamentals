"use strict";
// checkpoint.ts
Object.defineProperty(exports, "__esModule", { value: true });
// 2️⃣ Implémentation de la classe Car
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
// 3️⃣ Création d'une instance et test
const myCar = new Car("Toyota", "Corolla", 2022);
myCar.start();
//# sourceMappingURL=checkpoint.js.map