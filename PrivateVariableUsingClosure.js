function secret(){
    let data = "hidden";

    return {
        get: function(){
            return data;
        }
    }
}

let obj = secret();

console.log(obj.get());