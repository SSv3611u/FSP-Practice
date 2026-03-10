let arr = [1,2,3,4,5]

let max = 0;
let secmax = 0;

for(let i=0;i<arr.length;i++){
    if(arr[i] > max){
        secmax = max;
        max =arr[i];
    }else if(arr[i] > secmax && secmax != max){
        secmax = arr[i];
    }
}

console.log(secmax);