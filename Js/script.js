//task1

// function func (m)
// {
//     if (m>10 && m<30) {
//         return m*2
//     }
//     else{
//         return m/2
//     }
// }
// // const func = (m) => (m > 10 && m < 30 ? m * 2 : m / 2);
// console.log(func(15));

//task2

// function func (a,b) {
//     if (a % 2 == 1 || b % 2 == 1) {
//         return (a+b)**3
//     }
//     else{
//         return false
//     }

// }
// const func2 = (a,b) => (a % 2 == 1 || b % 2 == 1 ? (a+b)**3 : false)

// console.log(func(1,2));
// console.log(func2(1,2));

//task3 

// function func (m)
// {
//     if (m<10) 
//     {
//         m**2   
//     }
//     else 
//     {
//         m**3
//     }
// }

// const func2 = (m) => (m<10 ? m**2 : m**3)


// console.log(func(2));

// console.log(func2(2));

//task4

// function func(m)
// {
//     res = 1
//     for (let i = 1; i <= m ; i++) {
//         res*=i
//     }
//     return res;
// }
// const func = (m) => 
// {
//         res = 1
//         for (let i = 1; i <= m; i++) 
//         (
//               res *= i
//         )
//         return res;
// }
// console.log(func(3));

//task5

// function func (m,n) 
// {
//     sum = 0;
//     for (let i = m; i < n; i++) {
//         sum += i;
//     }
//     return sum;
// }
// const func2 = (m,n) => {
//     sum = 0;
//     for (let i = m; i < n; i++) {
//         sum += i;
//     }
//     return sum;
// }
// console.log(func2(1,5));

//task6

// function func(a)
// {
//     res = 1
//     for (let i = 1; i <= a ; i++) {
//         res*=i
//     }
//     return res;
// }
// const func2 = (a) => 
// {
//         res = 1
//         for (let i = 1; i <= a; i++) 
//         (
//               res *= i
//         )
//         return res;
// }
// console.log(func(3));
// console.log(func2(3));

//task7

// function func (m,n) 
// {
//     sum = 1;
//     for (let i = m; i < n; i++) {
//         if (i<0) {
//             sum *= i;
//         }
//     }
//     return sum;
// }
// const func2 = (m,n) => {
//     sum = 1;
//     for (let i = m; i < n; i++) {
//             if (i<0) {
//             sum *= i;
//         }
//     }
//     return sum;
// }
// console.log(func2(-3,5));
// console.log(func(-3,5));

//task8

// function func (m,n) {
//     count = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 1) {
//             count += 1
//         }
//     }
//     return count;
// }

// const func2 = (m,n) => {
//     count = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 1) {
//             count += 1
//         }
//     }
//     return count;
// }

// console.log(func(1,5));
// console.log(func2(1,5));

//task9

// function func (m,n) 
// {
//     sumT = 0;
//     sumC = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 0) {
//             sumC += i
//         }
//         else{
//             sumT += i
//         }
//     }
//     return sumT * sumC
// }

// const func2 = (m,n) => 
//     {
//         sumT = 0;
//         sumC = 0;
//         for (let i = m; i < n; i++) {
//             if (i % 2 == 0) {
//                 sumC += i
//             }
//             else{
//                 sumT += i
//             } 
//         }
//         return sumT * sumC
//     }
// console.log(func(1,4));
// console.log(func2(1,4));


//task10

// function func (m,n)
// {
//     res = 1;
//     for (let i = m; i < n; i++) {
//         if (i %2 == 0) {
//             res *= i
//         }
//     }
//     return res
// }

// const func2 = (m,n) => 
//     {
//             res = 1;
//     for (let i = m; i < n; i++) {
//         if (i %2 == 0) {
//             res *= i
//         }
//     }
//     return res
//     }

// console.log(func(1,5));
// console.log(func2(1,5));

//task11

// function func (m) 
// { 
//     sum = 0;
//     for (let i = 1; i < m; i++) {
//         sum += i
//     }
//     return sum;
// }
// const func2 = (m) => {
//         sum = 0;
//     for (let i = 1; i < m; i++) {
//         sum += i
//     }
//     return sum;
// }
// console.log(func(5));
// console.log(func2(5));

//task12

// function func (m) 
// { 
//     sum = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 0) {
//             sum += i
//         }
//     }
//     return sum;
// }
// const func2 = (m) => {
//         sum = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 0) {
//             sum += i
//         }
//     }
//     return sum;
// }
// console.log(func(5));
// console.log(func2(5));

//task13

// function func (m) 
// { 
//     res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 1) {
//             res *= i
//         }
//     }
//     return res;
// }
// const func2 = (m) => {
//         res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 1) {
//             res *= i
//         }
//     }
//     return res;
// }
// console.log(func(5));
// console.log(func2(5));

//task14

// function func (m) 
// { 
//     count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 5 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// const func2 = (m) => {
//         count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 5 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// console.log(func(50));
// console.log(func2(50));

//task15

// function func (m) 
// { 
//     sum = 0;
//     for (let i = 1; i < m; i++) {
//         if (i > 0) {
//             sum += i
//         }
//     }
//     return sum;
// }
// const func2 = (m) => {
//         sum = 0;
//     for (let i = 1; i < m; i++) {
//         if (i > 0) {
//             sum += i
//         }
//     }
//     return sum;
// }
// console.log(func(5));
// console.log(func2(5));

//task16

// function func (m,n) 
// {
//     count = 0;
//     for (let i = m; i < n; i++) {
//         if (i<0) {
//             count += 1
//         }
//     }
//     return count 
// }

// const func2 = (m,n) => 
//     {
//             count = 0;
//     for (let i = m; i < n; i++) {
//         if (i<0) {
//             count += 1
//         }
//     }
//     return count 
//     }

// console.log(func(-5,5));
// console.log(func2(-5,5));

//task17

// function func (m,n) 
// {
//     res = 1;
//     for (let i = m; i < n; i++) {
//         if (i>0) {
//             res *= i
//         }
//     }
//     return res; 
// }

// const func2 = (m,n) => 
//     {
//             res = 1;
//     for (let i = m; i < n; i++) {
//         if (i>0) {
//             res *= i
//         }
//     }
//     return res 
//     }

// console.log(func(-5,5));
// console.log(func2(-5,5));

//task18

// function func (m,n) 
// { 
//     sum = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 1) {
//             sum += i
//         }
//     }
//     return sum;
// }
// const func2 = (m,n) => {
//         sum = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 1) {
//             sum += i
//         }
//     }
//     return sum;
// }
// console.log(func(1,5));
// console.log(func2(1,5));

//task19

// function func (m) 
// { 
//     sum = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 3 == 0 && i % 7 == 0) {
//             sum += i
//         }
//     }
//     return sum;
// }
// const func2 = (m) => {
//         sum = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 3 == 0 && i % 7 == 0) {
//             sum += i
//         }
//     }
//     return sum;
// }
// console.log(func(30));
// console.log(func2(30));

//task20

// function func (m) 
// { 
//     sum = 0;
//     for (let i = 1; i < m; i++) {
//         sum += i**2
//     }
//     return sum;
// }
// const func2 = (m) => {
//         sum = 0;
//     for (let i = 1; i < m; i++) {
//         sum += i**2
//     }
//     return sum;
// }
// console.log(func(4));
// console.log(func2(4));

//task21

// function func (n) 
// { 
//     res = 1;
//     for (let i = 1; i < n; i++) {
//         res *= i
//     }
//     return res;
// }
// const func2 = (n) => {
//         res = 1;
//     for (let i = 1; i < n; i++) {
//         res *= i
//     }
//     return res;
// }
// console.log(func(4));
// console.log(func2(4));

//task22

// function func (m) 
// { 
//     res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 0) {
//             res *= i
//         }
//     }
//     return res;
// }
// const func2 = (m) => {
//         res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 0) {
//             res *= i
//         }
//     }
//     return res;
// }
// console.log(func(3));
// console.log(func2(3));

//task23

// function func (m) 
// { 
//     res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 1) {
//             res *= i
//         }
//     }
//     return res;
// }
// const func2 = (m) => {
//         res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 1) {
//             res *= i
//         }
//     }
//     return res;
// }
// console.log(func(3));
// console.log(func2(3));

//task24

// function func (m,n) 
// {
//     res = 1;
//     for (let i = m; i < n; i++) {
//         if (i % 3 == 0) {
//             res *= i
//         }
//     }
//     return res; 
// }

// const func2 = (m,n) => 
//     {
//             res = 1;
//     for (let i = m; i < n; i++) {
//         if (i % 3 == 0) {
//             res *= i
//         }
//     }
//     return res 
//     }

// console.log(func(1,5));
// console.log(func2(1,5));

//task25

// function func (m,n) 
// {
//     res = 1;
//     for (let i = m; i < n; i++) {
//         if (i < 0 && i % 2 == 0) {
//             res *= i
//         }
//     }
//     return res; 
// }

// const func2 = (m,n) => 
//     {
//             res = 1;
//     for (let i = m; i < n; i++) {
//         if (i < 0 && i % 2 == 0) {
//             res *= i
//         }
//     }
//     return res 
//     }

// console.log(func(-5,5));
// console.log(func2(-5,5));

//task26

// function func (m) 
// { 
//     res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 4 == 0) {
//             res *= i
//         }
//     }
//     return res;
// }
// const func2 = (m) => {
//         res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 4 == 0) {
//             res *= i
//         }
//     }
//     return res;
// }
// console.log(func(9));
// console.log(func2(9));

//task27

// function func (a,b) 
// { 
//     resA = 1;
//     resB = 1;
//     for (let i = 1; i <= a; i++) {
//         resA *= i
//     }
//         for (let i = 1; i <= b; i++) {
//         resB *= i
//     }
//     return resA +resB

// }
// const func2 = (a,b) => {
//     resA = 1;
//     resB = 1;
//     for (let i = 1; i <= a; i++) {
//         resA *= i
//     }
//         for (let i = 1; i <= b; i++) {
//         resB *= i
//     }
//     return resA +resB
// }
// console.log(func(3,4));
// console.log(func2(3,4));

//task28

// function func (m) 
// {
//     sum = 0
//     for (let i = 1; i < m; i++) {
//         sum += i**3
//     }
//     return sum;
// }

// const func2 = (m) => 
//     {
//         sum = 0
//     for (let i = 1; i < m; i++) {
//         sum += i**3
//     }
//     return sum;
//     }

// console.log(func(3));
// console.log(func2(3));

//task29

// function func (m,n) 
// {
//     sumC = 0;
//     prodT = 1;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 0) {
//             sumC += i;
//         }
//         else
//             {
//                 prodT *= i;
//             }
//     }
//     return {sumC,prodT}
// }

// const func2 = (m,n) => 
//     {
//     sumC = 0;
//     prodT = 1;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 0) {
//             sumC += i;
//         }
//         else
//             {
//                 prodT *= i;
//             }
//     }
//         return {sumC,prodT}
//     } 

// console.log(func(1,3));
// console.log(func2(1,3));

//task30

// function func (m) 
// { 
//     res = 1;
//     for (let i = 1; i < m; i++) {
//         if (i % 3 == 0 && i % 7 == 0) {
//             res *= i
//         }
//     }
//     return res;
// }
// const func2 = (m) => {
//         res = 1;
//         hasNumber = false;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 0 && i % 3 == 0) {
//             res *= i
//         }
//     }
//     return res;
// }

// console.log(func(3));
// console.log(func2(3));

//task31

// function func (m,n) 
// { 
//     count = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// const func2 = (m,n) => {
//         count = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// console.log(func(1,5));
// console.log(func2(1,5));

//task32

// function func (m,n) 
// { 
//     count = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 1) {
//             count += 1
//         }
//     }
//     return count;
// }
// const func2 = (m,n) => {
//         count = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 1) {
//             count += 1
//         }
//     }
//     return count;
// }
// console.log(func(1,5));
// console.log(func2(1,5));

//task33

// function func (m) 
// {
//     count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 7 == 0) {
//             count += 1;
//         }
//     }
//     return count;
// }

// const func2 = (m) => 
// {
//         count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 7 == 0) {
//             count += 1;
//         }
//     }
//     return count;
// }

// console.log(func(1,3));
// console.log(func2(1,3));

//task34

// function func (m,n) 
// {
//     sum = 0;
//     for (let i = m; i < n; i++) {
//         if (i > 0 && i % 2 == 0) {
//             sum += i
//         }
//     }
//     return sum; 
// }

// const func2 = (m,n) => 
//     {
//             sum = 0;
//     for (let i = m; i < n; i++) {
//         if (i > 0 && i % 2 == 0) {
//             sum += i
//         }
//     }
//     return sum; 
//     }

// console.log(func(-5,5));
// console.log(func2(-5,5));

//task35

// function func (m,n) 
// {
//     sum = 0;
//     for (let i = m; i < n; i++) {
//         if (i < 0 && i % 2 == -1) {
//             sum += i
//         }
//     }
//     return sum; 
// }

// const func2 = (m,n) => 
//     {
//             sum = 0;
//     for (let i = m; i < n; i++) {
//         if (i < 0 && i % 2 == -1) {
//             sum += i
//         }
//     }
//     return sum; 
//     }

// console.log(func(-10,5));
// console.log(func2(-10,5));

//task36

// function func (m) 
// { 
//     count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 0 && i % 3 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// const func2 = (m) => {
//         res = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 2 == 0 && i % 3 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// console.log(func(10));
// console.log(func2(10));

//task37

// function func (m) 
// { 
//     count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 5 == 0 && i % 10 == 5 ) {
//             count += 1
//         }
//     }
//     return count;
// }
// const func2 = (m) => {
//         count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 5 == 0 && i % 10 == 5 ) {
//             count += 1
//         }
//     }
//     return count;
// }
// console.log(func(51));
// console.log(func2(51));

//task38

// function func (m) 
// {
//     sum5 = 0;
//     sum7 = 0;
//     for (let i = 0; i < m; i++) {
//         if (i % 5 == 0) {
//             sum5 += i
//         }
//         else if (i % 7 == 0) {
//             sum7 += i
//         }
//     }
//     return {sum5,sum7}
// }

// const func2 = (m) => 
//     {
//             sum5 = 0;
//     sum7 = 0;
//     for (let i = 0; i < m; i++) {
//         if (i % 5 == 0) {
//             sum5 += i
//         }
//         else if (i % 7 == 0) {
//             sum7 += i
//         }
//     }
//     return {sum5,sum7}
//     }

// console.log(func(20));
// console.log(func2(20));

//task39

// function func (m,n) 
// {
//     sumC = 0;
//     sumT = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 0) {
//             sumC += i;
//         }
//         else
//             {
//                 sumT += i;
//             }
//     }
//     return sumC * sumT
// }

// const func2 = (m,n) => 
//     {
//     sumC = 0;
//     sumT = 0;
//     for (let i = m; i < n; i++) {
//         if (i % 2 == 0) {
//             sumC += i;
//         }
//         else
//             {
//                 sumT += i;
//             }
//     }
//         return sumC * sumT
//     } 

// console.log(func(1,3));
// console.log(func2(1,3));

//task40

// function func (m) 
// { 
//     count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 3 == 0 && i % 5 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// const func2 = (m) => {
//         count = 0;
//     for (let i = 1; i < m; i++) {
//         if (i % 3 == 0 && i % 5 == 0) {
//             count += 1
//         }
//     }
//     return count;
// }
// console.log(func(30));
// console.log(func2(30));

//task41

// function func (m,n) 
// {
//     if (m>n) {
//        return m-1
//     }
//     else 
//     {
//         return n-1
//     }
// }

// const func2 = (m,n) =>
// {
//        if (m>n) {
//         return m-1
//     }
//     else 
//     {
//         return n-1
//     }
// }
// console.log(func(1,11));
// console.log(func2(1,11));

//task42

// function func (m,n) 
// {
//     if (m>n) {
        
//        for (let i = n+1; i < m; i++) {
//         if (i>0) {
//             min = i;
//             break;
//         }
//        }
//     }
//     else 
//     {
//    for (let i = m+1; i < n; i++) {
//         if (i>0) {
//             min = i;
//             break;
//         }
//        }
//     }
//     return min;
// }

// const func2 = (m,n) =>
// {
//     if (m>n) {
        
//        for (let i = n+1; i < m; i++) {
//         if (i>0) {
//             min = i;
//             break;
//         }
//        }
//     }
//     else 
//     {
//    for (let i = m+1; i < n; i++) {
//         if (i>0) {
//             min = i;
//             break;
//         }
//        }
//     }
//     return min;
// }
// console.log(func(-5,11));
// console.log(func2(-5,11));

//task43

// function func (m) 
// {
//     sum = 0;
//     count = 0;
//     for (let i = 1; i < m; i++) {
//         sum += i;
//         count += 1;
//     }
//     return sum /count
// }

// const func2 = (m) => 
//     {
//             sum = 0;
//     count = 0;
//     for (let i = 1; i < m; i++) {
//         sum += i;
//         count += 1;
//     }
//     return sum /count
//     }

// console.log(func(5));
// console.log(func2(5));

//task44

// function func (m) 
// {
//     const arr = []
//     arrIndex = 0;
//     for (let i = 2; i <= m / 2; i++) {
//         if (m % i == 0) {
//             arr[arrIndex] = i;
//             arrIndex += 1;
//         }
//     }
//     return arr;
// }
// console.log(func(18));


//task45

// function func (m) 
// {
//     let count = 0;
//     for (let i = 2; i < m; i++) {
//         if (m % i == 0) {
//             if (i % 2 == 0) {
//                 count += 1
//             }
            
//         }
//     }
//     return count
// }

// const func2 = (m) => 
//     {
//             let count = 0;
//     for (let i = 2; i < m; i++) {
//         if (m % i == 0) {
//             if (i % 2 == 0) {
//                 count += 1
//             }
            
//         }
//     }
//     return count
//     }
// console.log(func2(20));

//task46

// function func (m) 
// {
//     let count = 0;
//     for (let i = 2; i < m; i++) {
//         if (m % i == 0) {
//             if (i % 2 == 0) {
//                 count += 1
//             }
            
//         }
//     }
//     if (count>0) {
//          console.log("murekkebdir");
//     }
//     else
//     {
//         console.log("sadedir");
//     }
// }

// const func2 = (m) => 
//     {
//             let count = 0;
//     for (let i = 2; i < m; i++) {
//         if (m % i == 0) {
//             if (i % 2 == 0) {
//                 count += 1
//             }
            
//         }
//     }
//     if (count>0) {
//          console.log("murekkebdir");
//     }
//     else
//     {
//         console.log("sadedir");
//     }
//     }
// func(5);
// func2(10);

//task47

// function func (m) 
// {
//     if (m < 2) 
//     {
//         return false;    
//     }
//     for (let i = 2; i < m ; i++) {
//        let isPrime = true; 
//         for (let a = 2; a < i; a++) {
//             if (i % a === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//             if (isPrime) {
//                 console.log(i);
                
//             }
//     }
// }
// func(10)


// const func2 = (m) =>
// {
//     if (m < 2) 
//     {
//         return false;    
//     }
//     for (let i = 2; i < m; i++) 
//     {
//         isPrime = true;
//         for (let a = 2; a < i; a++) 
//         {
//             if (i % a === 0) 
//             {
//                 isPrime = false;
//                 break;    
//             }
//         }
//         if (isPrime) 
//         {
//             console.log(i);
//         }    
//     }
// }
// func2(15);

//task48 
// function digitSum (m)
// {
// let sum = 0;
// for (const d of String(m)) {
//     sum += Number(d);
// }
// return sum;
// }

// console.log(digitSum(123));

// //task49

// function digitSum (m)
// {
// let prod = 1;
// for (const d of String(m)) {
//     prod *= Number(d);
// }
// return prod;
// }

// console.log(digitSum(123));


// // 54565 / 10 = 5456 5
// 5456 / 10 = 545 6
// 545 / 10 = 54 5
// 54 / 10 = 5 4
// 5 /10 =   5 