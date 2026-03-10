let arr = [1,2,2,3,3,3,4,4,4,4,5,5,5,5,5];
let ct = {};

for(let i=0;i<arr.length;i++){
    if(ct[arr[i]]){
        ct[arr[i]]++;
    }else{
        ct[arr[i]] = 1;
    }
}

console.log(ct);