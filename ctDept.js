let users = [
    {name:"A", dept:"IT"},
    {name:"B", dept:"HR"},
    {name:"C", dept:"IT"}
];

let count = {};

users.forEach(u=>{
    if(count[u.dept]){
        count[u.dept]++;
    }else{
        count[u.dept] = 1;
    }
});

console.log(count);