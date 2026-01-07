// # day -41 - JavaScript Questions

// ## **1. Higher-Order Function**

// Write a higher-order function `runTwice(fn)` that takes another function and executes it two times.

// ---

//         // // console.log("hi");
//         // function runTwice(fn){
//         //     fn();
//         //     fn();
//         // }

//         // runTwice(function (){
//         //     console.log("Hello");
//         // });

        


// ## **2. Pure & Impure Functions**

// Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

            // function pure(a,b){
            //     console.log(a+b);
                
            // }

            // let global = 0;

            // function impure(a){
            //     global++;
            //     console.log(a+global);
            // }

            // impure(2);
            // impure(2);

            // pure(1,2);
            // pure(1,2);



// ## **3. Object Destructuring**

// Write a function that uses object destructuring inside parameters to extract and print `name` and `age`.

            // function abcd({name, age}){
            //     console.log(name, age);
                
            // }

            // abcd({name:"hi",age:20});

// ---

// ## **4. Normal Function vs Arrow Function (this Issue)**

// Demonstrate the difference between a normal function and an arrow function when used as object methods.
            // let obj = {
            //     name : "Sanjana",
            //     fnc: function (){
            //         let fnc2 = () =>{
            //             console.log(this);
                        
            //         }
            //         fnc2();
            //     },
            // }

            // obj.fnc();
            // obj.fnc2();
// ---



// ## **5. map() Task**

// Given an array of numbers, use `map()` to create a new array where each number is squared.

                // let arr = [1,2,3,4,5];

                // let newarr = arr.map(function(val){
                //     return val*val;
                // });

                // console.log(newarr);


// ---

// ## **6. filter() to get only even numbers from an array 

// let arr = [1,2,3,4,5,7,8,9];
// let newarr = arr.filter(function(val){
//     return val%2==0;
// });

// console.log(newarr);



// & reduce() to find the total salary from an array of numbers [1000,2000,300].     Tasks**



// ## **7. some() & every() Task**

// Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 characters).

let names = ["avi", "tol", "bol","lol", "shol", "mol"];

let ans = names.some(function(val){
    return val.length>2;
});
// ---

// ## **8. Object.freeze() & Object.seal()**

// Create an object `user` and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.

let user = {
     name : "hello",
     age : 20,
     email : "bjhgbnbj",
};

// Object.freeze(user);
user.name= " hi ";
console.log(user);


// ---

// ## **9. Nested Object Access**

// Create a nested object (`user → address → city`) and access the city name inside it.
// Displaying day 41 Questions.md.


let obj = {
    user: {
        name : "harsh",
        address : {
            city : "bhopal",
        },
    },
};

let {city} = obj.user.address;

console.log(city);
