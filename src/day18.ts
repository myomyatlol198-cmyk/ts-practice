//Generic Functions
function first<T>(items: T[]): T | undefined{
    return items[0];
}
const n = first([10,20,30]);
const s = first(['Hello','Hi','Nice to meet you!']);
const b = first<boolean>([]);

console.log(n);
console.log(s);
console.log(b);

function wrapInArray<T>(value: T): T[]{
    return [value];
}
const nums = wrapInArray(5);
const words = wrapInArray("Hello");

console.log(nums);
console.log(words);

//Generic functions with two types parameters
function makePair<A,B>(a: A, b: B): [A,B]{
    return [a, b];
}
const pair = makePair('age', 20);
console.log(pair);

//Generic Interfaces
interface ApiResponse<T>{
    data: T;
    status: number;
    message?: string;
}
interface User{
    id: number;
    name: string;
}

const userResponse: ApiResponse<User> = {
    data : {id: 1, name: "Mya Hnin"},
    status : 200,
    message : "Hello this is a Human!"
}
console.log(userResponse.data.name);
console.log(userResponse.status, userResponse.message); 

const listResponse: ApiResponse<string[]> = {
    data : ["ab", "a"],
    status : 404,
    message : "Not Found!"
}
console.log(listResponse.data, listResponse.status, listResponse.message);

//Generic type aliases
type Nullable<T> = T | null;
type Result<T> = {ok: true, value: T} | {ok: false, error: "error"};

const sth: Nullable<string> = "Hello";
const showSth: Result<string> = {ok: true, value: sth};
console.log(showSth);

//Constraints with extends
function longest<T extends {length: number}>(a: T, b: T): T{
    return a.length>=b.length? a: b;
}
console.log(longest("Hello","hi"));
console.log(longest([123],[33.3])); 

//Generic with keyof**
function getProp<T,K extends keyof T>(obj: T, key: K): T[K]{
    return obj[key];
}
const person = {id: 1, name: "Ko Ko", age: 23, active: true};
const name = getProp(person, "name");
const active = getProp(person, "active");
const age = getProp(person, "age"); 
//Object = person, name, age, active are the inside keys of person object
console.log(name, age, active);

//Generic class
class Stack<T> {
    private items: T[] = [];

    push(item: T): void{
        this.items.push(item);
    }
    pop(): T | undefined{
        return this.items.pop();
    }
    get size(): number{
        return this.items.length;
    }
}
const stack = new Stack<number>;

stack.push(1);
stack.push(2);
console.log(stack.pop(), stack.size);

const word = new Stack<string>;
word.push("Hello");
console.log(word.pop(), word.size);

//Utility types
interface Expense{
    id: number;
    title: string;
    amount: number;
    paid: boolean;
    note?: string;
}

//Utility => Readonly<T>, Partial<T>, Required<T>, Pick<T,K>, Omit<T,K>,Record<K,V>
//Partial
function updateExpense(original: Expense, changes: Partial<Expense>): Expense{
    return {...original, ...changes};
}

const current: Expense = {id:1, title:"Books", amount:19000.00, paid:false, note:"This is the book!"};
const updated = updateExpense(current, {paid: true});

console.log(current);
console.log(updated);

//Omit
type NewExpense = Omit<Expense, "id">;
function createExpense(data: NewExpense, id: number): Expense{
    return {id, ...data};
}
const lunch= createExpense({title: "lunch", amount: 20000, paid: true, note: "For Lunch"},1);
console.log(lunch); 

//Pick
type expenseSummary = Pick< Expense, "title" | "amount">;
function summarize(e: Expense): expenseSummary{
    return {title: e.title, amount: e.amount};
}
const dinner: Expense = {id:1, title:"Books", amount:19000.00, paid:false, note:"This is the book!"};
const pickDinner = summarize(dinner);
console.log(pickDinner);

//Readonly
const config: Readonly<{currency: string, amount: number}>= {currency: 'SGD', amount: 800};
console.log(config);

//Record
type Category = "food" | "rent" | "travel";
const Usage: Record<Category, number> = {
    food: 400,
    rent: 300,
    travel: 500
};
const userById: Record<number, string> = {
    1: "Mya",
    2: "Nu",
    3: "Khaing"
};
console.log(`$ ${Usage.travel}, used by ${userById[3]}`);
