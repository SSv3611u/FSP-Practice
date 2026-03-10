let employees = [
    {name:"A", salary:30000},
    {name:"B", salary:50000},
    {name:"C", salary:40000}
];

let highest = employees[0];

for(let emp of employees){
    if(emp.salary > highest.salary){
        highest = emp;
    }
}

console.log(highest);