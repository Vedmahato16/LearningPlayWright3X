class TestDataStorage<T>{
    private items : T[] = [];
    add(item:T) : void {
        this.items.push(item);
    }

    getFirst() : T {
        return this.items[0]!;
    }

    getAll() :T[] {
        return this.items
    }

    count() : number {
        return this.items.length

    }
}

let statusCode = new TestDataStorage<number>()      //statusCode will only accept number
statusCode.add(34);
statusCode.add(57);
console.log(statusCode.getFirst());
console.log(statusCode.getAll());
console.log(statusCode.count());

let testNameStore = new TestDataStorage<string>()   //testNameStore will accept only string
testNameStore.add("First");
testNameStore.add("Second");
console.log(testNameStore.getFirst());
console.log(testNameStore.getAll());
console.log(testNameStore.count());

//we can ignore providing the type and use it as a normal class object
let arr = new TestDataStorage()
arr.add(56);
arr.add("Amit");
arr.add(true);
arr.add(45);
console.log(arr.getFirst());
console.log(arr.getAll());
console.log(arr.count());

