    //Objects shape with an interface

    interface Expense{
        id: number;
        title: string;
        amount: number;
        paid: boolean;
    }
    const rent: Expense = {
            id: 1,
            title: 'Kyaw Gyi',
            amount: 19000.455,
            paid: true
        }

    console.log(`${rent.title}: ${rent.amount.toFixed(2)}: ${rent.paid}`);

    //First way

    // const firstRent = rent[0];
    // const secondRent = rent[1];
    // if (firstRent) {
    //     console.log(`${firstRent.title}: ${firstRent.amount.toFixed(2)}`);
    // }
    // else if (secondRent) {
    //     console.log(`${secondRent.title}: ${secondRent.amount.toFixed(2)}`);
    // }
    // else {
    //     console.log('No rent found');
    // }

    //Optional properties in an interface

    interface User{
        readonly id: number;
        name: string;
        age: number;
        nickname?: string;
    }
    const user: User = {id: 1, name: 'Khant Htoo', age: 22, nickname: 'Aung Zabu'};
    console.log(`${user.name}(${user.age}) : ${user.nickname}`);

    user.name = 'Kyaw Zin';
    user.age = 23;
    user.nickname = 'Kyaw Gyi';
    console.log(`${user.name}(${user.age}) : ${user.nickname}`);

    type Point = {
        x: number;
        y: number;
    }
    const originPoint: Point = {x: 0, y: 0};

    type ID = number;
    type Pair = [string, number];
    type Formatter = (value: number) => string;

    //Nested objects and arrays of objects with interfaces
    interface Address{
        city: string;
        country: string;
    }
    interface Customer{
        name: string;
        address: Address;
        orders: Expense[];
    }
    const customer: Customer = {
        name: 'Kyaw Zin',
        address: {
            city: 'Yangon',
            country: 'Myanmar'
        },
        orders: [rent]
    }
    console.log(customer.name, customer.address.city, customer.address.country);
    // console.log(customer.orders[0]?.title, customer.orders[0]?.amount.toFixed(2));

    //Functions that use object types

    function describeExpense(expense: Expense): string{
        return `${expense.title}: ${expense.amount.toFixed(2)} (${expense.paid ? 'paid' : 'unpaid'})`;
    }

    function totalOf(expenses: Expense[]): number{
        return expenses.reduce((total, expense) => total + expense.amount, 0)
    }
    console.log(describeExpense(rent));

    //Extending interfaces

    interface Entity{
        id: number;
    }
    interface Product extends Entity{
        name: string;
        price: number;
    }

    const product: Product = {id: 6, name: 'Kiss', price: 50000};
    console.log(`${product.id} => ${product.name} : ${product.price.toFixed(2)}`);

    //Union types, literal types, and narrowing

    let id : number | string;
    id = 22394;
    id = "YKPT-22394";

    function formatId (id: string | number): string{
        if(typeof id === "string"){
            return id.toUpperCase();
        }
        return id.toFixed(0);
    }
    console.log(formatId("YKPT-22592"), formatId(22394));

    //Handling undefined and null, the safe way

    function greet( name : string | undefined): string{
        if(name === undefined){
            return "Hello, Stranger!";
        }
        return `Hello, ${name}!`;
    }
    console.log(greet("TZ-22"));
    function shout( name?: string): string{
        return (name ? name : "Stranger").toUpperCase();
    }
    console.log(shout(""));
    const mayBeEmail : string | null = "null@gmail.com";
    console.log(mayBeEmail.toUpperCase());

    type Status = 'pending' | 'paid' | 'overdue';
    let status: Status = 'pending';
    console.log(status);
    status = 'paid';
    console.log(status);

    interface cardPayment{
        kind: 'card';
        amount: number;
        last4: string;
    }
    interface cashPayment{
        kind: 'cash';
        amount: number;
        receivedBy: string;
    }
    type Payment = cardPayment | cashPayment;

    function describePayment(payment: Payment): string{
        if(payment.kind === 'card'){
            return `Card Payment: ${payment.amount.toFixed(2)}, card's last four digits: ${payment.last4}`;
        }
        return `Cash Payment: ${payment.amount.toFixed(2)}, received by: ${payment.receivedBy}`;
    }

    let payment: Payment = {kind: 'card', amount: 100.00, last4: '3456'};
    console.log(describePayment(payment));
    payment = {kind: 'cash', amount: 100.00, receivedBy: 'Nov Nov'};
    console.log(describePayment(payment));

    //Intersection types combine shapes with &
    type Timestamped = {createdAt: string};
    type TimestampedExpense = Expense & Timestamped;

    //any and unknown types
    //any switches the time checker off
    let anything: any = 42;
    anything = "Hello";
    // anything.toUpperCase();
    console.log(anything); //Will be undefined, but no error will be thrown

    //unknown is a safer alternative to any
    let input: unknown = 42;
    input = "Hello";
    if(typeof input === "number"){
        console.log(input.toFixed(2));
    }
    console.log(input);
            
    
