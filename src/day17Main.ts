export{};

//---------object types-----------
interface Expense {
    id: number;
    title: string;
    amount: number;
    paid: boolean;
    note?: string;
}
const rent: Expense ={ id:1, title:"Rent", amount:20000, paid:true };
const coffee: Expense = { id:2, title:"Coffee", amount:50000, paid:false, note:"It's the coffee."};
const cake: Expense = { id:3, title:"Cake", amount:25000, paid:true, note: "It's the cake!"};

function describeExpense( e: Expense): string {
    return `${e.title}: ${e.amount}(${e.paid ? 'paid' : 'unpaid'}) ${e.note ? `, ${e.note}` : ""}`;
}

function totalOf(expenses: Expense[]): number {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
}

console.log(describeExpense(rent));
console.log(describeExpense(coffee));
console.log(describeExpense(cake));
console.log("Total: " , totalOf([rent, coffee, cake]));

//--------Unions and narrowing----------
function formatId(id: string | number): string{
    if(typeof id === "string"){
        return id.toUpperCase();
    }
    return id.toFixed(0);   
}
console.log(formatId("YKPT-22394"), formatId(394));

function greet(name?: string): string{
    return `Hello, ${name ?? "Stranger"}`;
}
console.log(greet("Mya Mya"), greet());

type Status = "pending" | "paid" | "overdue";
let status: Status = "pending";
status = "paid";
console.log("Status: ",status);

//----------Discriminated Unions----------
interface byCar{
    kind: "By Car";
    carNumber: string;
    distance: number;
}
interface byBus{
    kind: "By Bus";
    busNumber: string;
    distance: number;
}   
interface byPlain{
    kind: "By Plain";
    plainNumber: string;
    distance: number;
}

type Travel = byCar | byBus | byPlain ;

function typeOfTravel(type: Travel): string{
    if(type.kind === "By Car"){
        return `They are traveled ${type.kind} with ${type.carNumber}, ${type.distance.toFixed(2)} km!`;
    }else if(type.kind === "By Bus"){
        return `They are traveled ${type.kind} with ${type.busNumber}, ${type.distance.toFixed(2)} km!`;
    }else{
        return `They are traveled ${type.kind} with ${type.plainNumber}, ${type.distance.toFixed(2)} km!`;
    }
}

console.log(typeOfTravel({kind: "By Bus", busNumber: "Y5-4456", distance: 34.55}));
console.log(typeOfTravel({kind: "By Plain", plainNumber: "AYA-55", distance: 35.48}));

//----------Unknown----------
function describeUnknown(value: unknown): string{
    if(typeof value === "number") return `Number is ${value.toFixed(4)}!`;
    if(typeof value === "string") return `${value}`;
    return `Something Else!`;
} 
console.log(describeUnknown(3.1442));
console.log(describeUnknown("This is the value!"));
console.log(describeUnknown(true));