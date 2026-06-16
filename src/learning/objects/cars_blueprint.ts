// src/learning/objects/cars_blueprint.ts

export type carColor = "Červená" | "Modrá" | "Šedá" | "Černá" | "Zelená"; // ? Vlastní typ - union. Můžeme použít jako typ pro parametry, proměnné, návratové typy atp. TS bude vyžadovat aby hodnoty byly dle výběru výše.

export class CarsBlueprint {
  color: carColor; // ? Použití vlastního typu carColor
  private engineType: string; // ? private: možné použít pouze uvnitř class, ne na objektu
  fuel: "Benzín" | "Diesel" | "Elektřina"; // ? Typ union - nelze přepoužít, ale jinak funguje stejně jako carColor
  public carName: string; // ? public: neomezený přístup, redudantní, protože se chová stejně, jako kdybychom žádný modifikátor nepoužili
  readonly wheels = 4; // ? readonly: property se nemůžu měnit. Musíme ji nastavit buď napřímo nebo v constructoru.

  constructor(
    color: carColor,
    engineType: string,
    fuel: "Benzín" | "Diesel" | "Elektřina", // ! Jelikož jsme type pro palivo neuložili do typu, musíme zkopírovat - duplicita - toto je pouze pro ukázku, v reálném světe bychom vytvořili type tak, jako v rámci carColor
    carName: string,
  ) {
    this.color = color;
    this.engineType = engineType;
    this.fuel = fuel;
    this.carName = carName;
    console.log(
      `Auto ${this.carName} bylo vyrobeno.\n\t- Motor: ${this.engineType}\n\t- Barva: ${this.color}\n\t- Palivo: ${this.fuel}\n\t- Počet kol: ${this.wheels}`,
    );
    this.logDivider();
  }

  logCarProperties() {
    console.log(
      `Informace o autě: ${this.carName}\n\t- Motor: ${this.engineType}\n\t- Barva: ${this.color}\n\t- Palivo: ${this.fuel}\n\t- Počet kol: ${this.wheels}`,
    );
    this.logDivider();
  }

  // ? Stejné  chování jako u property private - nelze použít mimo class
  private logDivider() {
    console.log("------------------------------");
  }

  getEngineType() {
    console.log(`Vracím hodnotu typu motoru: ${this.engineType}`);
    return this.engineType;
  }

  // ! Nelze měnit this.wheels, je to readonly property (chová se jako const)
  // changeWheelNumber(wheels: number) {
  //   this.wheels = wheels;
  // }
}
