// Arrays

const scores: number[] = [90, 85, 78, 92, 88];
const names: Array<string> = ['Kyaw Gyi', 'Thazin', 'Khant Htoo', 'Myo Myat'];

const prices = [19.99, 29.99, 9.99, 14.99];
const tags = ['electronics', 'clothing', 'books', 'home'];

scores.push(100);

const doubled = scores.map(score => score * 2);
const passed = scores.filter(score => score >= 75);
const totalScore = scores.reduce((sum, score) => sum + score, 0);
const first = names.find(name => name.startsWith('M'));
console.log(doubled, passed, totalScore, first);

if (first !== undefined){
    console.log(first.toUpperCase());
}

const items: string[] = []; 
items.push('books');

const grid: number[][] = [[2,4],[4,6]];
const days: readonly string[] = ['Monday', 'Tuesday', 'Friday'];

//Tuples

const points: [number, number] = [10, 20];
const user: [string, number] = ['Kyaw Gyi', 22];
const [name, age] = user;
console.log(`${name}: ${age}`);

console.log(user[0].toUpperCase());
console.log(user[1].toFixed(2));

const expenses:[name: string, amount: number, paid: boolean, date: Date] = ['Book', 19000, true, new Date()];

//Typed Functions

function add(a: number, b: number): number{
    return a+b;
}
console.log (add(2,3));

function double(a: number): string{
    // return a * 2;              // Error: number is not assignable to string
    return String(a * 2);
}

const multiply = (a: number, b: number): number => a*b;
const greet = (name: string): string => `Hello: ${name}!`;

//Optional and default parameter

function formatPrice (amount: number, currency: string = 'USD'): string{
    return `${currency}: ${amount.toFixed(2)}`;
}

function describes (name: string, age: number, nickname?: string): string{
    return nickname ? `${name} , ${nickname}, ${age}` : name;
}

console.log(formatPrice(19.99));
console.log(formatPrice(19990, 'MMK'));
console.log(describes('Kyaw Gyi', 22));
console.log(describes('Kyaw Gyi', 22, 'KG'));

//Rest Parameters

function sum (...numbers: number[]): number{
    return numbers.reduce((total, number) => total+number, 0);
}

console.log(sum(1,2,3,4,5,6,7,8,9,10));

//void return type 

function logTotal (total: number): void{
    console.log(`Total: ${total}`);
}

//Functions that take and return arrays and tuples

function average (values: number[]): number{
    if (values.length === 0) return 0;
    return values.reduce((sum, value) => sum+value, 0) / values.length;
}

function minMax (values: number[]): [number, number]{
    if (values.length === 0) return [0, 0];
    return [Math.min(...values), Math.max(...values)];
}

const [lowest, highest] = minMax([4, 6, 2, 8, 1]);
console.log(average([4, 6, 2, 8, 1]), lowest, highest);

//Function Types

function applyTwice (value: number, fn: (n: number) => number): number{
    return fn(fn(value));
}
console.log(applyTwice(6, n => n*2));