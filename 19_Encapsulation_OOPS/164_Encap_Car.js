class Car{
    #engine

    constructor(name, engine){
        this.name = name;
        this.#engine = engine
    }

    getEngine(){
        return this.#engine;
    }
    setEngine(new_name){
        this.#engine = new_name;
    }
}

const C = new Car("Tesla", "Electric")
console.log(C.getEngine());
C.setEngine("Hybrid")
console.log(C.getEngine());