function counter(){
    let ct = 0;

    return function(){
        ct++;
        console.log(ct);
    }
}

let c = counter();
c();
c();