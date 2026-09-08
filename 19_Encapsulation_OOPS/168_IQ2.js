class Envioronment{
    constructor(name = "Staging", port = 3000){     //default parameter
        this.name = name;
        this.port = port;
    }

    getUrl(){
        return "https://" + this.name + ":" + this.port
    }
}

let env1 = new Envioronment()
let env2 = new Envioronment("Production", 4000)

console.log(env1.getUrl());
console.log(env2.getUrl());