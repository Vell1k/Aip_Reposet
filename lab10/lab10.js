/*
ЗАДАНИЕ 225
function func() {
	return '!';
}

console.log(func);

ЗАДАНИЕ 226(1)
function func() {
    return 'Сабвей серферс';
}

ЗАДАНИЕ 226(2)
console.log(func()); 

ЗАДАНИЕ 226(3)
console.log(func); 

ЗАДАНИЕ 226(4)
func = 123;
console.log(func); 

ЗАДАНИЕ 227(1)
function func1() {
    return 3;
}

ЗАДАНИЕ 227(2)
let func2 = func1;

ЗАДАНИЕ 227(3)
console.log(func1() + func2());

ЗАДАНИЕ 228
let func1 = function() {
    return 1;
};

let func2 = function() {
    return 2;
};

console.log(func1() + func2());

ЗАДАНИЕ 230(1)
Function Declaration

ЗАДАНИЕ 230(2)
Function Expression

ЗАДАНИЕ 231(1)
console.log(func1());
function func1() {
    return 'Работает';
}

ЗАДАНИЕ 231(2)
try {
    console.log(func2());
} catch (e) {
    console.log('Ошибка: ' + e.message);
}
let func2 = function() {
    return 'Работает';
};

ЗАДАНИЕ 232
let func1 = function() {console.log('!')};
let func2 = function() {
	console.log('!')
};
function func3() {
	console.log('!')
}

ЗАДАНИЕ 233(1)
Ответ: Function Declaration

ЗАДАНИЕ 233(2)
Ответ: Function Expression

ЗАДАНИЕ 233(3)
Ответ: Function Expression

ЗАДАНИЕ 233(4)
Ответ: Function Expression

ЗАДАНИЕ 233(5)
Ответ: Function Expression

ЗАДАНИЕ 233(6)
Ответ: Function Expression

ЗАДАНИЕ 233(7)
Ответ: Function Expression

ЗАДАНИЕ 233(8)
Ответ: Function Expression

ЗАДАНИЕ 236(1)
Ответ: Function Expression

ЗАДАНИЕ 236(2)
Ответ: Function Expression

ЗАДАНИЕ 236(3)
Ответ: Function Expression

ЗАДАНИЕ 236(4)
Ответ: Function Declaration

ЗАДАНИЕ 237(1)
Ответ: Function Expression

ЗАДАНИЕ 237(2)
Ответ: Function Declaration

ЗАДАНИЕ 237(3)
Ответ: Function Declaration

ЗАДАНИЕ 237(4)
Ответ: Function Declaration

ЗАДАНИЕ 237(5)
Ответ: Function Expression

ЗАДАНИЕ 238(1)
Ответ: Function Declaration

ЗАДАНИЕ 238(2)
Ответ: Function Expression

ЗАДАНИЕ 238(3)
Ответ: Function Expression

ЗАДАНИЕ 238(4)
Ответ: Function Expression

ЗАДАНИЕ 238(5)
Ответ: Function Expression

ЗАДАНИЕ 238(6)
Ответ: Function Expression

ЗАДАНИЕ 239
let arr = [
    function() { return 1; },
    function() { return 2; },
    function() { return 3; }
];

console.log(arr[2]());

console.log(arr[0]() + arr[1]() + arr[2]());

for (let func of arr) {
    console.log(func());
}

ЗАДАНИЕ 240
let obj = {
    func1: function() { return 1; },
    func2: function() { return 2; },
    func3: function() { return 3; }
};

console.log(obj.func1() + obj.func2() + obj.func3());

for (let key in obj) {
    console.log(obj[key]());
}

ЗАДАНИЕ 241
let obj = {
    sum: function(arr) {
        let res = 0;
        for (let i = 0; i < arr.length; i++) {
            res += arr[i];
        }
        return res;
    },
    sumSquares: function(arr) {
        let res = 0;
        for (let i = 0; i < arr.length; i++) {
            res += arr[i] * arr[i];
        }
        return res;
    },
    sumCubes: function(arr) {
        let res = 0;
        for (let i = 0; i < arr.length; i++) {
            res += arr[i] * arr[i] * arr[i];
        }
        return res;
    }
};


*/

