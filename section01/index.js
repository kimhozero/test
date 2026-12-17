function main( value ) {
    console.log( value );
}


function sub() {
    console.log('sub function');
}

main(sub);


function repeat(count) {
    for (let idx = 1; idx <= count; idx++) {
        console.log(idx);
    }
}

console.log(1);