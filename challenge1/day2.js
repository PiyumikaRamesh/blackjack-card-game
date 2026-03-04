/* function abTest(a, b) {
    if(a < 0 || b < 0){
        return undefined;
    }
    
    return Math.round(Math.pow(Math.sqrt(a) + Math.sqrt(b), 2));
}

console.log(abTest(2,2)); */

/*var count = 0;

function cc(card){
    switch(card){
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
            count++
            break;
        
        case 10:
        case 'J':
        case 'Q':
        case 'K':
        case 'A':
            count--
            break;
    }

    var holdbet = 'Hold';
    if (count > 0){
        holdbet = 'Bet';
    }

    return count + " " + holdbet;

}

cc(2); cc(3); cc(7); cc('K'); cc('A');
console.log(cc(4)); */

/*var testObj ={
    12: "Namath",
    16: "Montana",
    19: "Unitas"
};

var playerNumber = 16;
var player = testObj[playerNumber];


console.log(player);
console.log(testObj[16]);*/


// var myDog = { 
//     "name": "Coder",
//     "legs": 4,
//     "tails": 1,
//     "friends": ["freeCodeCamp Campers"]
// };

// myDog["bark"] = "woof";

// delete myDog.bark;

// console.log(myDog);

// function phoneticLookup(val)  {

//     var result = "";

//     var lookup = {
//     "alpha": "Adams",
//     "bravo": "Boston",
//     "charlie": "Chicago",
//     "delta": "Denver",
//     "echo": "Easy",
//     "foxtrot": "Frank"  
// };

// result = lookup[val];

// return result;

// }


// console.log(phoneticLookup("delta")); 

// var myArray = [];

// var i = 0;

// while (i < 5) {
//     myArray.push(i);
//     i++;
// }

// console.log(myArray);

// var myArray = [];

// for(var i = 10; i > 0; i--) {
//     myArray.push(i);
// }

// console.log(myArray)

// var myArray = [2, 3, 4, 5, 6];

// var arrayTotal = 0;

// for(i=0; i < myArray.length; i++) {
//     arrayTotal += myArray[i]
// }

// console.log(arrayTotal)

// function multiplyAll(arr) {
//     var product = 1;

//     for(var i = 0; i < arr.length; i++) {
//         for(var j = 0; j < arr[i].length; j++){
//             product *= arr[i][j];
//         }
//     }

//     return product;

// }


// var product = multiplyAll([[1,2],[3,4],[5,6,7]]);


// console.log(product)

// var myArray = [];
// var i = 10;

// do {
//     myArray.push(i);
//     i++;

// }while (i < 20)

// console.log(i, myArray);


// var contacts = [
//     {
//         "firstName": "Akira",   
//         "lastName": "Laine",
//         "number": "0543236543",
//         "likes": ["Pizza", "Coding", "Brownie Points"]
//     },
//     {
//         "firstName": "Harry",
//         "lastName": "Potter",
//         "number": "0994372684",
//         "likes": ["Hogwarts", "Magic", "Hagrid"]
//     },  
//     {
//         "firstName": "Sherlock",
//         "lastName": "Holmes",
//         "number": "0487345643",
//         "likes": ["Intriguing Cases", "Violin"]
//     },  
//     {
//         "firstName": "Kristian",
//         "lastName": "Vos",
//         "number": "unknown",
//         "likes": ["JavaScript", "Gaming", "Foxes"]
//     }
// ];

// function lookupProfile(name, prop){

//    for(i=0; i < contacts.length; i++) {
//     if(contacts[i].firstName === name){
//         return contacts[i][prop] || "No such property"
//     }
//    }
//    return "No such contact"


// }

// var data = lookupProfile("Kristian","likes")

// console.log(data)


// function randomWholeNum(){

//     return randomNum = Math.floor(Math.random() * 20)
    
// }

// console.log(randomWholeNum())

// 15 - 5 + 1
//11

// function myRandomNumber(myMin, myMax) {
//     return Math.floor(Math.random() * (myMax - myMin + 1)) + myMin;

// }

// var myRandom = myRandomNumber(5, 15);

// console.log(myRandom)


//  function convertToIntiger(str){
//     return parseInt(str)
//  }

//  num = convertToIntiger("56")

//  console.log(typeof(num))

// function convertToIntiger(str) {
//     return parseInt(str, 2)
// }

// console.log(convertToIntiger("10011"));

// function checkEqual(a, b) {
//     return a === b ? true : false;

//     return a === b;
// }

// console.log(checkEqual(1, 2)); 


//    function checkSign(num) {
//     return num > 0 ? "positive" : num < 0 ? "negetive" : "Zero"
//    }

//    console.log(checkSign(-1))

// function checkScope() {
// "use strict";
//     let i = "function scope";
//     if(true) {
//          let i = "block scope";
//          console.log("Block scope i is: ", i);

//     }
//     console.log("function scope i is: ", i);
//     return i;

// }

// checkScope();

// const myContact = (arr1, arr2) => arr1.concat(arr2);

// console.log(myContact([1,2], [3,4,5]));

// const realNumberArray = [4, 5.6, -9.8, 3.14, 42, 6, 8.34, -2];

// const squirList = (arr) => {
//     const squaredIntigers = arr.filter(num => Number.isInteger(num) && num > 0 ).map(x => x * x);
//     return squaredIntigers;
// }

// const squaredIntigers = squirList(realNumberArray)

// console.log(squaredIntigers);


// const sum = (function() {
//     return function sum(...args) {
//         return args.reduce((a,b) => a + b, 0);
//     }
// })();

// console.log(sum(1,2,3,4));


// const arr1 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'];
// let arr2;
// (function() {
//     arr2 = [...arr1];
//     arr1[0] = 'potato'

// }) ();
// console.log(arr2);

// const createPerson = (name, age, gender) => ({name, age, gender});

// console.log(createPerson("Zodiac Hasbro", 56, "male"));