function parseJson(text: string): unknown {
    return JSON.parse(text);
}
const data = parseJson('{"title": "Linn Linn", "amount": 19000.455}');

if(typeof data === "object" && data !== null && "title" in data && "amount" in data){
    console.log(`${data.title}: Look like an expense.`);
}