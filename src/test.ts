interface Expense{
    id: number;
    title: string;
    amount: number;
    paid: boolean;
}
const rent: Expense[] = [{
        id: 1,
        title: 'Kyaw Gyi',
        amount: 19000.455,
        paid: true
    },{
        id: 2,
        title: 'Tha Zin',
        amount: 20000.455,
        paid: false     
    }
]
const chosen = rent[0] ?? rent[1];

console.log(
    chosen ? `${chosen.title}: ${chosen.amount.toFixed(2)}: ${chosen.paid}` : 'No rent found'
)

