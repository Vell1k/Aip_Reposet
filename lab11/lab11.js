/*
ЗАДАНИЕ 242
test(
    function() { return 1; },
    function() { return 2; },
    function() { return 3; }
);

function test(func1, func2, func3) {
    console.log(func1() + func2() + func3());
}

ЗАДАНИЕ 243(1)
function test(func1, func2, func3) {
    return func1() + func2() + func3();
}

ЗАДАНИЕ 243(2)
function func1() { return 1; }
function func2() { return 2; }
function func3() { return 3; }

console.log(test(func1, func2, func3));

ЗАДАНИЕ 243(3)
let func1 = function() { return 1; };
let func2 = function() { return 2; };
let func3 = function() { return 3; };

console.log(test(func1, func2, func3));

ЗАДАНИЕ 244(1)
function test(func) {
    console.log(func(3));
}

test(function(num) {
    return num * num * num;
});

ЗАДАНИЕ 244(2)
function test(func) {
    console.log(func(3));
}

function func(num) {
    return num * num * num;
}

test(func);

ЗАДАНИЕ 244(3)
function test(func) {
    console.log(func(3));
}

let func = function(num) {
    return num * num * num;
};

test(func);

ЗАДАНИЕ 244(4)
function test(func) {
    console.log(func(2, 3));
}

test(function(num1, num2) {
    return num1 + num2;
});

ЗАДАНИЕ 245
function test(num, func1, func2) {
    return func1(num) + func2(num);
}

console.log(test(
    3,
    function(num) { return num * num; },
    function(num) { return num * num * num; }
));

ЗАДАНИЕ 246(1)
function test(arr, func) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = func(arr[i]);
    }
    return arr;
}

ЗАДАНИЕ 246(2)
let result = test([1, 2, 3], function(num) {
    return num * num * num;
});

console.log(result);

ЗАДАНИЕ 247
function func(num1, num2) {
    function square(num) {
        return num * num;
    }
    
    function cube(num) {
        return num * num * num;
    }
    
    return square(num1) + cube(num2);
}

ЗАДАНИЕ 248(1)
Ответ: 1

ЗАДАНИЕ 248(2)
Ответ: ничего не выведется (функция func не вызывается)

ЗАДАНИЕ 248(3)
Ответ: 1

ЗАДАНИЕ 248(4)
Ответ:
1
2

ЗАДАНИЕ 249(1)
Ответ: 3

ЗАДАНИЕ 249(2)
Ответ: 4

ЗАДАНИЕ 250(1)
Ответ: 1

ЗАДАНИЕ 250(2)
Ответ: 2

ЗАДАНИЕ 250(3)
Ответ: 1

ЗАДАНИЕ 250(4)
Ответ: 1

ЗАДАНИЕ 250(5)
Ответ: Ошибка (ReferenceError: localNum is not defined)

ЗАДАНИЕ 250(6)
Ответ: 1

ЗАДАНИЕ 251(1)
Ответ: 1

ЗАДАНИЕ 251(2)
Ответ: 1

ЗАДАНИЕ 251(3)
Ответ: 2

ЗАДАНИЕ 251(4)
Ответ: 1

ЗАДАНИЕ 252
function func1() {
    return function() {
        return 1;
    };
}

function func2() {
    return function() {
        return 2;
    };
}

console.log(func1()() + func2()());

ЗАДАНИЕ 253
function func() {
    return function() {
        return function() {
            return function() {
                return function() {
                    return '!';
                };
            };
        };
    };
}

ЗАДАНИЕ 254(1)
function func(num1) {
    return function(num2) {
        return function(num3) {
            return num1 + num2 + num3;
        };
    };
}

console.log(func(2)(3)(4));

ЗАДАНИЕ 254(2)
function func(num1) {
    return function(num2) {
        return function(num3) {
            return function(num4) {
                return [num1, num2, num3, num4];
            };
        };
    };
}

console.log(func(2)(3)(4)(5));

ЗАДАНИЕ 255(1)
let arr = [1, 2, 3];
let res = each(arr, function(num) {
    return num * 2;
});

ЗАДАНИЕ 255(2)
let arr = ['abc', 'def', 'ghi'];
let res = each(arr, function(str) {
    return str.split('').reverse().join('');
});

ЗАДАНИЕ 255(3)
let arr = ['abc', 'def', 'ghi'];
let res = each(arr, function(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
});

ЗАДАНИЕ 256
function cube(num) {
    return num ** 3;
}

let result = each([1, 2, 3, 4, 5], cube);
console.log(result);

ЗАДАНИЕ 258
let result = filter([1, 2, 3, 4, 5], elem => elem > 0);

ЗАДАНИЕ 261(1)
Ответ: 3 (В функции test создаются локальные переменные num1 и num2, замыкание сохраняет их, и возвращает их сумму).

ЗАДАНИЕ 261(2)
Ответ: 3 (Функция test возвращает анонимную функцию, которая сразу же вызывается с помощью test()(), вычисляя сумму 1 + 2).

ЗАДАНИЕ 261(3)
Ответ: Uncaught ReferenceError: num2 is not defined (Внутри анонимной функции используется переменная num2, которая не объявлена ни внутри функции test, ни в глобальной области видимости на момент создания функции. Объявление let num2 = 2; на 9-й строке находится вне области видимости функции test, поэтому при вызове func() возникает ошибка).

ЗАДАНИЕ 261(4)
Ответ: 1 (Локальная переменная num внутри test перекрывает глобальную переменную num. Замыкание ссылается на локальную переменную, поэтому возвращается 1, а не 2).

ЗАДАНИЕ 263(1)
function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter());
console.log(counter());
console.log(counter());


ЗАДАНИЕ 263(2)
function createCountdown() {
    let num = 10;
    return function() {
        console.log(num);
        num--;
    };
}

const countdown = createCountdown();
countdown();
countdown();
countdown();


ЗАДАНИЕ 263(3)
function createCountdownToZero() {
    let num = 10;
    return function() {
        if (num > 0) {
            console.log(num);
            num--;
        } else {
            console.log("Отсчет окончен");
        }
    };
}

const countdown2 = createCountdownToZero();
countdown2();
countdown2();
countdown2();

ЗАДАНИЕ 264(1)
Ответ:
0
0
0

ЗАДАНИЕ 264(2)
Ответ:
0
1
2

ЗАДАНИЕ 265(1)
0
1
2
3

ЗАДАНИЕ 265(2)
0
1
2
3

ЗАДАНИЕ 265(3)
0
0
1
1

ЗАДАНИЕ 266(1)
Ответ: !

ЗАДАНИЕ 266(2)
Ответ: SyntaxError: Function statements require a function name

ЗАДАНИЕ 267(1)
Ответ: !

ЗАДАНИЕ 267(2)
Ответ: ƒ result() {} 

ЗАДАНИЕ 267(3)
Ответ: !

ЗАДАНИЕ 268
Ответ: 3

ЗАДАНИЕ 269(1)
Ответ: !

ЗАДАНИЕ 269(2)
Ответ: !

ЗАДАНИЕ 269(3)
Ответ: ƒ () {}

ЗАДАНИЕ 269(4)
Ответ: !

ЗАДАНИЕ 270
Ответ: 3

ЗАДАНИЕ 271(1)
return function() {
    return function() {
        console.log('!');
    };
};

ЗАДАНИЕ 271(2)
return function(a) {
    return function(b) {
        console.log(a + b);
    };
};

ЗАДАНИЕ 271(3)
return function(a) {
    return function(b) {
        return function(c) {
            console.log(a + b + c);
        };
    };
};

ЗАДАНИЕ 273(1)
1

ЗАДАНИЕ 273(2)
Uncaught TypeError: "str" is not a function

ЗАДАНИЕ 274(1)
let func = (function() {
    let num = 1;
    return function() {
        console.log(num);
        num++;
    };
})();

ЗАДАНИЕ 274(2)
let func = (function() {
    let num = 1;
    return function() {
        console.log(num);
        num++;
        if (num > 5) {
            num = 1;
        }
    };
})();


*/