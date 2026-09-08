class ICICI{
    #balance        //class variable

    constructor(name, balance){
        this.#balance = balance
        this.name = name;
    }

    getBalance(){
        return this.#balance;
    }

    setBalance(role, newBalance){
        if(role == "Cashier"){
            this.#balance = newBalance;
        } else {
            console.log("Not Allowed")
        }
    }
}

const r = new ICICI("Amit", 1000);
console.log(r.getBalance());
r.setBalance("Employee", 2000);
console.log(r.getBalance());

r.setBalance("Cashier", 4000);
console.log(r.getBalance());