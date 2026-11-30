/*
ЗАДАНИЕ 276
function func(arr) {
    console.log(arr.shift());

    if (arr.length !== 0) {
        func(arr);
    }
}

let arr = [1, 2, 3, 4, 5];
func(arr);

ЗАДАНИЕ 277
function getSumSquares(arr) {
    let sum = arr.shift() ** 2;
    
    if (arr.length !== 0) {
        sum += getSumSquares(arr);
    }
    
    return sum;
}

let arr = [1, 2, 3, 4, 5];
console.log(getSumSquares(arr));

ЗАДАНИЕ 278(1)
function func(obj) {
    for (let key in obj) {
        if (typeof obj[key] === 'object') {
            func(obj[key]);
        } else {
            console.log(obj[key]);
        }
    }
}

let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
func(obj);

ЗАДАНИЕ 278(2)
function flatten(arr) {
    let result = [];
    for (let elem of arr) {
        if (Array.isArray(elem)) {
            result = result.concat(flatten(elem));
        } else {
            result.push(elem);
        }
    }
    return result;
}

let arr = [1, [2, 7, 8], [3, 4, [5, [6, 7]]]];
console.log(flatten(arr));

ЗАДАНИЕ 279(1)
function getSum(obj) {
    let sum = 0;

    for (let key in obj) {
        if (typeof obj[key] === 'object') {
            sum += getSum(obj[key]);
        } else {
            sum += obj[key];
        }
    }

    return sum;
}

let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
console.log(getSum(obj));

ЗАДАНИЕ 279(2)
function joinElements(arr) {
    let str = '';

    for (let elem of arr) {
        if (Array.isArray(elem)) {
            str += joinElements(elem);
        } else {
            str += elem;
        }
    }

    return str;
}

let arr = ['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]];
console.log(joinElements(arr));

ЗАДАНИЕ 280(1)
function func(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] == 'object') {
            arr[i] = func(arr[i]);
        } else {
            arr[i] = arr[i] ** 2;
        }
    }
    
    return arr;
}

console.log(func([1, [2, 7, 8], [3, 4, [5, [6, 7]]]])); 


ПЕРЕБИРАЮЩИЕ МЕТОДЫ


ЗАДАНИЕ 281(1)
let arr1 = [4, 9, 16, 25];
let res1 = arr1.map(function(elem) {
    return Math.sqrt(elem);
});
console.log(res1);

ЗАДАНИЕ 281(2)
let arr2 = ['apple', 'banana', 'cherry'];
let res2 = arr2.map(function(elem) {
    return elem + '!';
});
console.log(res2);

ЗАДАНИЕ 281(3)
let arr3 = ['hello', 'world', 'javascript'];
let res3 = arr3.map(function(elem) {
    return elem.split('').reverse().join('');
});
console.log(res3);

ЗАДАНИЕ 281(4)
let arr4 = ['123', '456', '789'];
let res4 = arr4.map(function(elem) {
    return elem.split('').map(Number);
});
console.log(res4);

ЗАДАНИЕ 281(5)
let arr5 = [1, 2, 3, 4, 5];
let res5 = arr5.map(function(elem, index) {
    return elem * index;
});
console.log(res5);

ЗАДАНИЕ 282
let arr = [1, 2, 3, 4, 5];
let sum = 0;

arr.forEach(function(elem) {
    sum += elem * elem;
});

console.log(sum);

ЗАДАНИЕ 283(1)
let arr1 = [-2, 5, 1, -5, -1, 1, 3, 4, -1];
let res1 = arr1.filter(function(elem) {
    return elem > 0;
});
console.log(res1);

ЗАДАНИЕ 283(2)
let arr2 = [-2, 5, 1, -5, -1, 1, 3, 4, -1];
let res2 = arr2.filter(function(elem) {
    return elem < 0;
});
console.log(res2);

ЗАДАНИЕ 283(3)
let arr3 = [-2, 5, 1, 15, -5, 8, 4];
let res3 = arr3.filter(function(elem) {
    return elem > 0 && elem < 10;
});
console.log(res3);

ЗАДАНИЕ 283(4)
let arr4 = ['apple', 'cat', 'elephant', 'dog', 'banana'];
let res4 = arr4.filter(function(elem) {
    return elem.length > 5;
});
console.log(res4);

ЗАДАНИЕ 283(5)
let arr5 = [2, 5, 10, 3, 8, 1];
let res5 = arr5.filter(function(elem, index) {
    return elem * index < 30;
});
console.log(res5);

ЗАДАНИЕ 283(6)
let arr6 = [1, 2, [3, 4], 5, [6, 7]];
let res6 = arr6.filter(function(elem) {
    return !Array.isArray(elem);
});
console.log(res6);

ЗАДАНИЕ 284(1)
let arr1 = [1, 2, 3, 4, 5];
let res1 = arr1.every(function(elem) {
    return elem > 0;
});
console.log(res1);

ЗАДАНИЕ 284(2)
let arr2 = [1, 2, 3, 4, 5];
let res2 = arr2.every(function(elem, index) {
    return elem * index < 30;
});
console.log(res2);

ЗАДАНИЕ 285(1)
let arr1 = [-2, -5, 0, 4, -1];
let res1 = arr1.some(function(elem) {
    return elem > 0;
});
console.log(res1);

ЗАДАНИЕ 285(2)
let arr2 = [1, 2, 3, 4, 5, 6, 7, 8];
let res2 = arr2.some(function(elem, index) {
    return elem * index > 30;
});
console.log(res2);


*/