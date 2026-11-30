/*
ЗАДАНИЕ 202(1)
function Name() {
    console.log('Велилла');
}

Name();

ЗАДАНИЕ 202(2)
function sumNumbers() {
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }
    console.log(sum);
}

sumNumbers();

ЗАДАНИЕ 203(1)
function cube(num) {
    console.log(num ** 3);
}

cube(2);
cube(3);

ЗАДАНИЕ 203(2)
function checkSign(num) {
    if (num >= 0) {
        console.log('+++');
    } else {
        console.log('---');
    }
}

checkSign(5);
checkSign(-3);

ЗАДАНИЕ 204(1)
function sumThree(num1, num2, num3) {
    console.log(num1 + num2 + num3);
}

sumThree(1, 2, 3);

ЗАДАНИЕ 205
function func(num1, num2, num3) {
    console.log(num1 + num2 + num3);
}

let par1 = 1;
let par2 = 2;
let par3 = 3;

func(par1, par2, par3);

ЗАДАНИЕ 206(1)
function func(num = 5) {
    console.log(num * num);
}

func(2); // 4 
func(3); // 9 
func(); // 25 

ЗАДАНИЕ 206(2)
function func(num1 = 0, num2 = 0) {
    console.log(num1 + num2);
}

func(2, 3); // 5 
func(3); // 3 
func(); // 0 

ЗАДАНИЕ 207(1)
function getCube(num) {
    return num ** 3;
}

let res = getCube(3);

console.log(res);

ЗАДАНИЕ 207(2)
function getSqrt(num) {
    return Math.sqrt(num);
}

let result1 = getSqrt(3);
let result2 = getSqrt(4);

console.log(result1 + result2);

ЗАДАНИЕ 208(1)
function sqrt(num) {
    return Math.sqrt(num);
}

function round(num) {
    return num.toFixed(3);
}

let result = round(sqrt(2));
console.log(result);

ЗАДАНИЕ 208(2)
function sqrt(num) {
    return Math.sqrt(num);
}

function sum(num1, num2, num3) {
    return num1 + num2 + num3;
}

let res = sum(sqrt(2), sqrt(3), sqrt(4));
console.log(res);

ЗАДАНИЕ 208(3)
function sqrt(num) {
    return Math.sqrt(num);
}

function sum(num1, num2, num3) {
    return num1 + num2 + num3;
}

function round(num) {
    return num.toFixed(3);
}

let res = round(sum(sqrt(2), sqrt(3), sqrt(4)));
console.log(res);

ЗАДАНИЕ 209(1)
function func(num) {
    return num; // Функция немедленно завершает работу и возвращает 3

    let res = num ** 2;
    return res; // Этот код никогда не выполнится, так как стоит после первого return
}

console.log( func(3) ); // Выведет 3

ЗАДАНИЕ 209(2)
function func(num) {
    if (num <= 0) {
        return Math.abs(num); // Выполняется, если число отрицательное или 0
    } else {
        return num ** 2; // Выполняется, если число положительное
    }
}

console.log( func(10) ); // 10 больше 0, срабатывает else: 10 ** 2 = 100
console.log( func(-5) ); // -5 меньше 0, срабатывает if: модуль -5 = 5

ЗАДАНИЕ 209(3)
function func(num) {
    if (num <= 0) {
        return Math.abs(num); // Если число <= 0, функция завершается здесь и возвращает модуль
    }

    return num ** 2; // Этот код выполняется только если число > 0 (после if)
}

console.log( func(10) ); // 10 > 0, условие if пропускается, срабатывает второй return: 100
console.log( func(-5) ); // -5 <= 0, срабатывает return внутри if: 5, до нижнего return дело не доходит

ЗАДАНИЕ 210
Выведется в консоль: 1
Почему: Команда return находится внутри цикла. На первой же итерации (когда i = 1) переменная sum становится равна 1, и return немедленно завершает работу функции, возвращая это значение. Цикл прерывается, остальные числа не суммируются.
Что хотел сделать автор: Он хотел найти сумму всех чисел от 1 до переданного числа num 

function func(num) {
    let sum = 0;

    for (let i = 1; i <= num; i++) {
        sum += i;
    }
    
    return sum; 
}

console.log( func(5) ); 

ЗАДАНИЕ 211
function countDivisions(num) {
    let count = 0;

    while (num >= 10) {
        num = num / 2;
        count++;
    }

    return count;
}

console.log(countDivisions(100)); 

ЗАДАНИЕ 212
function func(num1, num2) {
    if (num1 > 0 && num2 > 0) {
        return num1 * num2;
    } else {
        return num1 - num2;
    }
}

console.log(func(3, 4));

ЗАДАНИЕ 213(1)
function isAllEven(arr) {
    for (let elem of arr) {
        if (elem % 2 !== 0) {
            return false;
        }
    }
    return true;
}

ЗАДАНИЕ 213(2)
function isAllDigitsOdd(num) {
    let str = String(num);
    for (let digit of str) {
        if (Number(digit) % 2 === 0) {
            return false;
        }
    }
    return true;
}

ЗАДАНИЕ 213(3)
function hasAdjacentDuplicates(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i + 1]) {
            return true;
        }
    }
    return false;
}

ЗАДАНИЕ 214(1)
function func(a, b) {
    return a == b;
}

ЗАДАНИЕ 214(2)
function func(a, b) {
    return a != b;
}

ЗАДАНИЕ 214(3)
function func(a, b) {
    return a + b >= 10;
}

ЗАДАНИЕ 214(4)
function func(num) {
    return num >= 0;
}

ЗАДАНИЕ 215(1)
function getAverage(arr) {
    let res = 0;
    for (let elem of arr) {
        res += elem;
    }
    return res / arr.length;
}

Недостаток: имя sum не отражает действие (ищется среднее арифметическое).

ЗАДАНИЕ 215(2)
function getDivision(arr1, arr2) {
    let res1 = 0;
    for (let elem of arr1) {
        res1 += elem;
    }
    let res2 = 0;
    for (let elem of arr2) {
        res2 += elem;
    }
    return res1 / res2;
}

Недостатки: ошибки в переменных (arr вместо arr1/arr2), дублирование кода, имя func не глагол.

ЗАДАНИЕ 215(3)
function getProduct(arr) {
    let res = 1;
    for (let elem of arr) {
        res *= elem;
    }
    return res;
}

Недостатки: имя getSum не соответствует действию (ищется произведение), ошибка в накоплении (нужно 1 и *)

ЗАДАНИЕ 216(1)
function func1() {
    return 3;
}
function func2() {
    return 5;
}
console.log( func1() + func2() );

ЗАДАНИЕ 216(2)
function sum(arr) {
    let res = 0;
    for (let elem of arr) {
        res += elem;
    }
    return res;
}
console.log(sum([1, 2, 3, 4, 5]));

ЗАДАНИЕ 216(3)
let arr = [1, 2, 3, 4, 5];
function func(arr) {
    let res = 0;
    for (let elem of arr) {
        res += elem;
    }
    console.log(res);
}
func(arr);

ЗАДАНИЕ 216(4)
function func1() {
    return 3;
}
function func2() {
    return 5;
}
console.log( func1() + func2() );

ЗАДАНИЕ 216(5)
function sum(arr) {
    let sum = 0;
    for (let elem of arr) {
        sum += elem;
    }
    return sum;
}
let res = sum([1, 2, 3, 4, 5]);
console.log(res);

ЗАДАНИЕ 216(6)
function sum(arr) {
    let sum = 0;
    for (let elem of arr) {
        sum += elem;
    }
    return sum;
}
let res = sum([1, 2, 3, 4, 5]);
console.log(res);

ЗАДАНИЕ 216(7)
function add(num) {
    if (num <= 9) {
        return '0' + num;
    } else {
        return num;
    }
}

ЗАДАНИЕ 216(8)
let arr = [1, 2, 3, 4, 5];
let result = sum(arr);
console.log(result);

function sum(arr) {
    let res = 0;
    for (let elem of arr) {
        res += elem;
    }
    return res;
}

ЗАДАНИЕ 216(9)
function getDigitsSum(num) {
    let str = String(num);
    let arr = str.split('');
    let sum = 0;
    for (let elem of arr) {
        sum += Number(elem);
    }
    return sum;
}
let num = 12345;
let res = getDigitsSum(num);
console.log(res);

ЗАДАНИЕ 216(10)
function isPrime(num) {
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(isPrime(13));

ЗАДАНИЕ 217(1)
function getDivisors(num) {
    let res = [];
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            res.push(i);
        }
    }
    return res;
}

ЗАДАНИЕ 217(2)
function getCommonDivisors(num1, num2) {
    let res = [];
    let min = Math.min(num1, num2);
    for (let i = 1; i <= min; i++) {
        if (num1 % i === 0 && num2 % i === 0) {
            res.push(i);
        }
    }
    return res;
}

ЗАДАНИЕ 217(3)
function getDigitsSum(num) {
    let str = String(num);
    let sum = 0;
    for (let elem of str) {
        sum += Number(elem);
    }
    return sum;
}

ЗАДАНИЕ 217(4)
function getCurrentDay() {
    let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    return days[new Date().getDay()];
}

ЗАДАНИЕ 217(5)
function getDayOfWeek(date) {
    let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    return days[date.getDay()];
}

ЗАДАНИЕ 217(6)
function getDaysFromSeconds(seconds) {
    return Math.floor(seconds / (24 * 60 * 60));
}

ЗАДАНИЕ 217(7)
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

ЗАДАНИЕ 217(8)
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

ЗАДАНИЕ 218(1)
let num = 1;

function func() {
    console.log(num);
}

func();

Ответ: 1

ЗАДАНИЕ 218(2)
let num = 1;

function func() {
    console.log(num);
}

num = 2;
func();

Ответ: 2

ЗАДАНИЕ 218(3)
function func() {
    console.log(num);
}

let num;

num = 1;
func();

num = 2;
func();
Выведет один, затем 2

ЗАДАНИЕ 219(1)
function func() {
    let num = 5;
    return num;
}

console.log(num);

Выдаст ошибку (ReferenceError: num is not defined)

ЗАДАНИЕ 219(2)
function func() {
    let num = 5;
    return num;
}

console.log(func());

Выведет 5

ЗАДАНИЕ 220(1)
let num = 1;

function func() {
    num = 2;
}
func();

console.log(num);

Выведет 2

ЗАДАНИЕ 220(2)
let num = 1;

function func() {
    let num = 2;
}
func();

console.log(num);

Выведет 1

ЗАДАНИЕ 221(1)
Ответ: 2

ЗАДАНИЕ 221(2)
Ответ: 1

ЗАДАНИЕ 221(3)
Ответ: 1

ЗАДАНИЕ 221(4)
Ответ: 1

ЗАДАНИЕ 221(5)
Ответ: 1

ЗАДАНИЕ 221(6)
Ответ: 4

ЗАДАНИЕ 221(7)
Ответ: 1

ЗАДАНИЕ 221(8)
Ответ: 2

ЗАДАНИЕ 222(1)
Ответ: 1

ЗАДАНИЕ 222(2)
Ответ: 1

ЗАДАНИЕ 222(3)
Ответ: 1

ЗАДАНИЕ 222(4)
Ответ: 2

ЗАДАНИЕ 222(5)
Ответ: 1

ЗАДАНИЕ 222(6)
Ответ: 2

ЗАДАНИЕ 222(7)
Ответ: 1

ЗАДАНИЕ 223(1)
Ответ: 1

ЗАДАНИЕ 223(2)
Ответ: 2

ЗАДАНИЕ 223(3)
Ответ: 1

ЗАДАНИЕ 224(1)
Ответ: { a: '!', b: 2, c: 3 }

ЗАДАНИЕ 224(2)
Ответ: { a: 1, b: 2, c: 3 }

ЗАДАНИЕ 224(3)
Ответ: { a: 1, b: 2, c: 3 }

ЗАДАНИЕ 224(4)
Ответ: [1, 3]

ЗАДАНИЕ 224(5)
Ответ: [1, 2, 3]

ЗАДАНИЕ 224(6)
Ответ: ['!', 2, 3]
*/