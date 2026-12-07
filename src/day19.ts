export{};

//Types
type Category = "food" | "rent" | "travel" | "other";

interface Expense {
    id: number;
    title: string;
    amount: number;
    category: Category;
    paid: boolean;
    note?: string;
}

const categories: Category[] = ["food", "rent", "travel", "other"];

type newExpense = Omit<Expense, "id">;
type expenseUpdate = Partial<Omit<Expense, "id">>;
type Result<T> = {ok: true; value: T} | {ok: false; error: string};


//Functions
function addExpense(list: Expense[], data: newExpense): Expense[]{
    const nextId = list.length === 0 ? 1: Math.max(...list.map(e => e.id)) + 1;
    return [...list, {id: nextId, ...data}];
}

function updateExpense(list: Expense[], id: number,changes: expenseUpdate): Result<Expense[]>{
    const exists = list.some (e => e.id === id);
    if(!exists){
        return {ok: false, error:`No Expense with id ${id}.`}
    }
    return{
        ok: true,
        value: list.map(e => (e.id === id ? {...e, ...changes} : e)),
    };  
}

function totalByCategory(list: Expense[]): Record<Category,number>{
    const totals: Record<Category,number> = {food: 0, rent: 0, travel: 0, other: 0};
    for(const e of list){
        totals[e.category]+= e.amount;
    }
    return totals;
}

function findLargest(list: Expense[]): Expense | undefined {
    let largest: Expense | undefined;
    for( const e of list){
        if (largest === undefined || e.amount > largest.amount){
            largest = e;
        }
    }
    return largest;
}

function groupBy<T> (items: T[],getKey: (item: T) => string):Record <string,T[]>{
    const groups: Record<string, T[]> = {};
    for (const item of items){
        const key = getKey(item);
        const group = groups[key] ?? [];
        group.push(item);
        groups[key] = group;
    }
    return groups;
}

function parseExpense(input: unknown): Result<newExpense>{
    if(typeof input!=="object" || input === null){
        return {ok: false, error: `Input must be an Object!`};
    }
    const record = input as Record<string, unknown>;
    const {title, amount, category: rawCategory} = record;

    if(typeof title !== "string" || typeof amount !== "number"){
        return {ok: false, error: `need a string title and number amount!`};
    }

    const category = categories.find(c => c === rawCategory);
    if( category === undefined){
        return {ok: false, error: `Unknown category!`};
    }

    return {ok: true, value: {title, amount, category, paid: false}};  
}


//Scripts
let expenses: Expense[] = [];
expenses = addExpense(expenses, {title: "Rent", amount: 800, category: "rent", paid: true});
expenses = addExpense(expenses, {title: "Lunch", amount: 900, category: "food", paid: false});
expenses = addExpense(expenses, {title: "TrainPass", amount: 40, category: "travel", paid: false});

const updated = updateExpense(expenses, 2, {paid: true});
if(updated.ok){
    expenses = updated.value;
}else{
    console.log(updated.error);
}

const missing = updateExpense(expenses, 99,{paid: true});
if(!missing.ok){
    console.log("Expected Error: ", missing.error);
}

const good = parseExpense(JSON.parse('{"title": "coffee", "amount": 3.5, "category": "food"}'));
if(good.ok){
    expenses = addExpense(expenses, good.value);
}

const bad = parseExpense({title: "Oops", amount: "free", category: "food"});
if(!bad.ok){
    console.log("Rejected: ", bad.error);
}

console.log("Totals by category: ", totalByCategory(expenses));

const largest = findLargest(expenses);
if(largest !== undefined){
    console.log("Largest: ", largest.title, largest.amount.toFixed(2));
}

const byStatus = groupBy(expenses, e => (e.paid ? "paid" : "unpaid"));
for (const [status, group] of Object.entries(byStatus)){
    console.log(status, group.length, group.map(e => e.title));
}