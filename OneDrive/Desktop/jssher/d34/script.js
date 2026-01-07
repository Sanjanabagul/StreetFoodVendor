// #####################!!!  ARRAYS AND OBJECTS  !!!##################

// 1. Arrays 

                // WHAT ARE ARRAYS IN JS AND HOW TO CREATE AN ARRAY.

                // ARRAYS ==>  EK SE JYADA MEMBERS RAKHNE KI JAGAH 

                // ex 
                // let arr = [1,2,3,4,5];
                // arr.indexOf(4);


                // let arr = [1,2,3,4];

                //  ITERATIONS ON ARRAY USING - [`FOR LOOP`,`FOREACH`]

                // method 1 == for loop

                                // let arr = [1,2,3,4];
                                // for(let i=0; i<4; i++){
                                //         console.log(arr[i]);
                                // }

                                // output === 1 2 3 4

                // method 2 == forEach

                // for each loop sirf array me use kar sakte hai


                                        // let arr = [1,2,3,4];
                                        // arr.forEach(function(val){
                                        //         console.log(val);
                                                
                                        // });
                // counting like this {arr[0],arr[1],arr[2]...arr[5]}

                // how to create an array 
                // methos 1 === let arr = [];
                // method 2 === let arr2 = new Array();

                // **************** FUNCTION ON ARRAY **************
                // [push , pop, shift , unshift, filter, indexOf, array destructuring, filter, some , map, reduce, spread operator, slice, reverse, sort, join, toString]


// 2. OBJECTS


// let obj = {};  <-- syntax

        // export. -->

        // let obj = {
        //         name: "Sanju",
        //         age: 19,
        //         email : "sanju@gmail.com",
        // };

        // // console.log(obj);
        
        // let obj2 = new Object();

// creating objects, Assesing Properties, Deleting Properties and Nesting Objects

        // let obj = {
        //   name : "s",
        // };

        // obj['name']

// *************FUNCTIONS*************

        //  function=== appka kode jo turant nhi chalega tab chalega jab aap bologe ki ab chalo app use code ko kitni bhi baar chala sakte ho
// code ko reuse karne mai help karta hai

        // function aapke code ko tab chalat hai jab aap chaho



        // function dosomething(name,age,email){


        // }


        // function aalooParatha(){
        //   console.log("🍥")
        // }
 
        // aalooParatha();



        // ***************Arguiments,Parametres,`Rest parameteres , hoisting, Variable hoisting, function hoisting 

        // function abcd(age,name){
        //   //parametres

        // }

        // abcd(12,"Harsh")
        // arguiments


        // ==========rest parametres=============


        // function abcd(a,b,...c){ ////////// ,... karne se last element ik array ban jaata hai aur rest element array ke form me store kaeta hai 


        //   console.log(a,b,c);
        // }
        // abcd(1,2,3,4,5,6,7,8,9);


               // ans is 1 2 (7) 3,4,5,6,7,8,9


                // FUNCTION HOISTING ===> hioisting matlab declare karne se pahle use nhi kar sakte lekin fn me ye chalta hai
                // VARIABLE HOISTING ==>  var se fn declare karoge to vo error de dega (undefine)

    // PARAMETRES IN JAVA SCRIPT - [REQURED ,DESTRUCTED, REST , DEFAULT]
                

        // function abcd(){
        // undefine parametres bcoz arguiments nhi bheje
        // }
        // abcd();


        // *********  REST OPERATOR ***********

        // EX OF REST OPERATOR
        // function abcd(...val){

        //     console.log(val);
                
        // }
        // abcd(1,2,3,4,5);

        // rest yaani jodna 

        // +++++++++++++  CLOUSER ++++++++++++++

        // clouser ==>
                // ek function hai jo return karta hai function but returning fuction jo hai wo parent fnc ka koi variable use karta hai 

        // function abcd(){
        //         let a = 12;
        //         return function(){
        //                 console.log(a);
        //         }
        // }



// ****************RECURSION IN JS*********************

// function khud ko hi call karega 

// ---------------LEVEL II --------------------------

    //12. Ask user for words until they type “stop”. Count how many times they typed “yes”
    // Loop until "stop" is typed. Count "yes".
    
    // let word = prompt("bolo haa ke naa... ");
    // let count = 0;

    // while (word !== "stop") {
    //   if (word === "yes") {
    //     count++;
    //   }
    //   word = prompt("bolo haa ke naa... ");
    // }

    // console.log(`word count is : ${count}`);




    // 13. Print numbers divisible by 7 from 1 to 50
    // Use modulo % and loop.

  // for(let i = 1; i<=50; i++){
  //   if(i%7===0){
  //     console.log(i);
  //   }
  // }


    // 14. Sum of all odd numbers from 1 to 30
    // Add only odd numbers. Print final sum.

              // let sum = 0;

              // for(let i =0; i<=30; i++){
              //   if(i%2!==0){
              //     sum += i;
              //   }
              // }
              // console.log(`your sum is ${sum}`);
    

    // 15. Keep asking number until user enters an even number
    // Use while loop. Stop only if input is even.

          // let num = +prompt("Enter number");

          // while(num%2!==0){
          //   num = +prompt("Enter number its odd number enter even number");
          // }
          // console.log("number is ",num);
    

   

    // 16. Print numbers between two user inputs
    // Input start and end using prompt() → print all between.


          // let start = +prompt("Enter starting number");
          // let end = +prompt("Enter ending number");

          // if(start>end){
          //   console.error("Invalid");
          // }
          // for(let i=start; i<=end; i++){
          //   console.log(i);
          // }

    // 17. Print only first 3 odd numbers from 1 to 20
    // Use loop. Stop with break after 3 odd prints.

            // let count = 0;
            // for(let i = 1; i<=20; i++){
            //   if(count===3) break;
            //   if(i%2!==0){
            //     console.log(i);
            //     count++
            //   }
            // }

    // 18. Ask user 5 numbers. Count how many are positive
    // Use loop + condition + counter.

              // let count = 0;

              // for(let i=1; i<=5; i++){
              //   let num = prompt("number batao");
              //   if(num>=0){
              //     count++;
              //   }
              // }
              // console.log(`positive count is ${count}`)

    // 19. ATM Simulator – Allow 3 withdrawals
    // Start with ₹1000 balance. Ask withdrawal amount 3 times.
    // If enough balance → deduct
    // Else → print “Insufficient balance”

              //     let balance = 1000;

              // for (let i = 1; i <= 3; i++) {
              //     let withdraw = Number(prompt(`Attempt ${i}: Enter withdrawal amount`));

              //     if (withdraw <= balance) {
              //         balance = balance - withdraw;
              //         console.log(`Withdrawal successful. Remaining balance: ₹${balance}`);
              //     } else {
              //         console.log("Insufficient balance");
              //     }
              // }





        // Que. Allow only 3 attempts to enter correct Password
        // If user gets it right early , stop. If not "Account Locked"
        // let attempts = 0;
        // let pass = "sanjana"

        // let password = prompt("Password batao")

        // attempts++
        // while(password!=pass){
        //     if(attempts===3){
        //         console.error("Account Locked");
                
        //         break; 
        //     }
        //     password = prompt("Password batao")
        //     attempts++
        // }

        // // Que. Ask user for password aand print access ststus Hardcoded correct password . Compare with user input

        // let password = "Sanju"

        // let pass = prompt("Password batao")

        // if(pass===null){
        //     console.log("you cancelled it");
        // }
        // else
        // {
        //     if(pass===password){
        //         console.log("matched");
                
        //     }
        //     else{
        //         if(pass.trim()===""){
        //             console.log("e");
                    
        //         }
                
        //         else console.log("not matched");
        //     }
        // }

// que.count how many numbers betn 1 and 15 are greater thean 8 Loop and Count conditionally 
// let count = 0
// for(let i =1; i<16; i++){
//     if(i>8){
//         ++count;
//         console.log(i);
           
        
//     }
// }
// console.log(`total count is ${count}`);

  
  
  // que. Print multiplication table of 38 
            //  for(let i = 1; i<11; i++){
            //           console.log(`38 x ${i} = ${38*i}`)
            //     }




        // {
          // Que . Print multiplication table of five 
          // ***method 1 ***
          // for(let i=5; i<=50; i++){
          //     if(i%5===0){
          //         console.log(i); 
          //     }
          // }
          // }

          // ***method 2***
          // print table also 
          // for(let i = 1; i<11; i++){
          //     console.log(`5 x ${i} = ${5*i}`)
        // }




            //que . can vote 
            // let age = prompt("age batao");

            // if(age === null){
            //     console.error("You cancelled it");
            // }
            // else { 
            //     if(age.trim()===""){
            //     console.error("you entered nothing");
            //     }
            //     else 
            //     {
            //         age = Number(age);
            //         if(isNaN(age)){
            //     console.log("Pls Enter a number");
            //         }  
            //         else{

            //             if(age<0) console.error("amanya age");
            //             else if (age>=18){ console.log("You can vote");
            //             console.log(`your age is ${age}`);}
            //             else
            //                 { console.log("You cant vote")
            //                 }
            
            //         }
            // }
            // }
