export{};

//---------Generic Function-----------
function first<T>(items: T[]): T | undefined{
    return items[0];
}
console.log(first([10,20,30]), first(["hello", "hi", "Great!"]), first<boolean>([]));

function makePair<A, B>(a: A, b: B): [A, B]{
    return [a, b];
}
console.log(makePair(3,4), makePair("Make", "Pair"));

function longest<T extends {length: number}>(a: T, b: T): T{
    return a.length >= b.length ? a: b;
}
console.log(longest([3, 4], [55, 45, 46]), longest("What's up?","What up?"));

function getProp<T, K extends keyof T>(obj: T, key:K): T[K]{
    return obj[key];
}
const keys = {id: 1, name: "Lynn", age: 23, amount: 23000, note: "Give me my money!"};
console.log(getProp(keys, "name"), getProp(keys, "amount"));

//---------Generic Interface and Class-----------
interface ApiResponse<T>{
    data: T;
    status: number;
    note?: string;
}

const userResponse: ApiResponse<{id: number, name: string}> = {
    data: {id: 3, name: "Thazin"},
    status: 404,
    note: "Lynn's Ex not found!"
}

console.log(`${userResponse.data.name} is Lynn's Ex. ${userResponse.status}: ${userResponse.note}`);

class Stack<T> {
    private items: T[] = [];

push (items: T): void{
    this.items.push(items);
}

pop(): T | undefined{
    return this.items.pop();
}

get size(): number | string{
    return this.items.length;
}}

let stack = new Stack<number | string>();
stack.push(3);
stack.push(5);
stack.push("Hello");
stack.push("How are you?");
console.log(stack.pop(), stack.size);
