for (let i = 1; i <= 4; i++) {
    for (let j = 1; j <= i; j++) {
        process.stdout.write('*');
    }
    console.log('');

}
console.log('');


// piramida penuh
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= 5 + 1 - i; j++) {
        process.stdout.write(' ');
    }
    for (let k = 1; k <= i; k++) {
        process.stdout.write('*');
    }
    for (let l = 1; l < i; l++) {
        process.stdout.write('*');
    }
    console.log('');

}
console.log('');


// segitiga rata kanan terbalik
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= i; j++) {
        process.stdout.write(' ');
    }
    for (let k = 1; k <= 5 + 1 - i; k++) {
        process.stdout.write('*');
    }
    console.log('');

}
console.log('');


// 3 berlian
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= 5 + 1 - i; j++) {
        process.stdout.write(' ');
    }
    for (let k = 1; k <= i; k++) {
        process.stdout.write('*');
    }
    for (let l = 1; l < i; l++) {
        process.stdout.write('*');
    }
    console.log('');
}
// process.stdout.write(' ');
for (let i = 1; i <= 4; i++) {
    for (let j = 1; j <= i + 1; j++) {
        process.stdout.write(' ');
    }
    for (let j = 1; j <= 4 + 1 - i; j++) {
        process.stdout.write('*');
    }
    for (let j = 1; j <= 4 - i; j++) {
        process.stdout.write('*');
    }
    console.log('');

}
console.log('');

// 4 piramida berongga
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= 5 + 1 - i; j++) {
        process.stdout.write(' ');
    }
    process.stdout.write('*');
    for (let k = 1; k < i; k++) {
        process.stdout.write(' ');
    }
    for (let l = 1; l < i - 1; l++) {
        process.stdout.write(' ');
    }
    if (i > 1) {
        process.stdout.write('*');
    }
    console.log('');
}
for (let i = 1; i <= 5; i++) {
    process.stdout.write('*');
}
for (let i = 1; i <= 6; i++) {
    process.stdout.write('*');
}
console.log('');
console.log('');



// 5 jam pasir
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= i; j++) {
        process.stdout.write(' ');
    }
    for (let k = 1; k <= 5 + 1 - i; k++) {
        process.stdout.write('*');
    }
    for (let L = 1; L <= 5 - i; L++) {
        process.stdout.write('*');
    }
    console.log('');
}

for (let i = 1; i <= 4; i++) {
    for (let j = 1; j <= 4 + 1 - i; j++) {
        process.stdout.write(' ');
    }
    for (let k = 1; k <= i + 1; k++) {
        process.stdout.write('*');
    }
    for (let k = 1; k <= i; k++) {
        process.stdout.write('*');
    }
    console.log('');
}
console.log('');

// 6 kupu - kupu
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= i; j++) {
        process.stdout.write('*');
    }
    for (let k = 1; k <= 5 - i; k++) {
        process.stdout.write(' ');
    }
    for (let l = 1; l <= 5 - i; l++) {
        process.stdout.write(' ');
    }
    for (let m = 1; m <= i; m++) {
        process.stdout.write('*');
    }
    console.log('');
}
for (let i = 1; i <= 4; i++) {
    for (let j = 1; j <= 4 + 1 - i; j++) {
        process.stdout.write('*');
    }
    for (let k = 1; k <= i; k++) {
        process.stdout.write(' ');
    }
    for (let l = 1; l <= i; l++) {
        process.stdout.write(' ');
    }
    for (let m = 1; m <= 4 + 1 - i; m++) {
        process.stdout.write('*');
    }
    console.log('');

}
console.log('');

// 7
for (let i = 1; i <= 5; i++) {
    process.stdout.write('*');
}
console.log('');

for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        process.stdout.write(' ');
    } else {
        process.stdout.write('*');
    }
}
console.log('');

for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0){
        process.stdout.write(' ');
    }else{
        process.stdout.write('*');
    }
}
console.log('');

for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        process.stdout.write(' ');
    } else {
        process.stdout.write('*');
    }
}
console.log('');

for (let i = 1; i <= 5; i++) {
    process.stdout.write('*');
}
console.log('');
console.log('');

// 8
for(let i = 1; i<=5; i++){
    for(let j=1; j<=5+1-i; j++){
        process.stdout.write(' ');
    }
    process.stdout.write('*');
    for(let k=1; k<i; k++){
        process.stdout.write(' ');
    }
    for(let k=1; k<i-1; k++){
        process.stdout.write(' ');
    }
    if(i !== 1){
        process.stdout.write('*');
    }
    console.log('');
}
for(let i = 1; i<=4; i++){
    for(let j=1; j<=i+1; j++){
        process.stdout.write(' ');
    }
    process.stdout.write('*');
    for(let k=1; k<=4-i; k++){
        process.stdout.write(' ');
    }
    for(let k=1; k<=4-1-i; k++){
        process.stdout.write(' ');
    }
    if(i < 4){
        process.stdout.write('*');
    }
    console.log('');
    
}