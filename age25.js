let users = [
    {name:"Sai", age:22},
    {name:"Ram", age:28},
    {name:"Krishna", age:30}
];

let result = users.filter(u => u.age > 25);

console.log(result);