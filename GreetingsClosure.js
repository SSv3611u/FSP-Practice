function greet(name){
    return function(){
        console.log("Hello " + name);
    }
}

let sayHello = greet("Sai");
sayHello();