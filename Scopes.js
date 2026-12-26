//in this module, let us understand the concept of scope

//console.log(a, b, c) // this will print 10 23 34
//now let's understand how these data types behave in different scopes
if(true){
    let a = 10 
    var b = 23
    const c = 34
    
}
/* console.log(a) // if we try to access a, it will give an error because a is declared using let and it is block scoped
console.log(b) // this will print 23 because b is declared using var and it is function scoped
console.log(c) */ // this will give an error because c is declared using const and it is block scoped

// hoisting is a concept in javascript where variable and function declarations are moved to the top of their containing scope during the compilation phase.
//  This means that you can use variables and functions before they are declared in the code. However, only the declarations are hoisted, not the initializations.
//let's see an example of hoisting

function addone(num){
    return num + 1
}                       // here we create function first and call it later
addone(5)               // this is how a normal function would work

// in hoisting, we can call the function before it is declared in the code. 
// Let's see an example of that


addtwo(5)  
function addtwo(num){
    return num + 2
}                       // here we create function first and call it later

// we can call the function addtwo before it is declared in the code because of hoisting.

// now let's see an example of hoisting with variables

addthree = function(num){
    return num + 3
}                           //this is a function expression, and it is not hoisted. So if we try to call it before it is declared, it will give an error.


//let's undestand arrow functions 
// suppose we have an object in which the usename can change 
//we can use this this keyword to refer theusername in current object context

const user = {
    username: 'John',
    sayHello: function(){
        console.log(`${this.username}`, 'Welcome to the world of Javascript')
    }
}        // here the message modifies according to the username in the object context. If we change the username, the message will change accordingly.

/* user.sayHello() // this will print "John Welcome to the world of Javascript"
user.username = "Azaan Khan"
user.sayHello() */



// let us start understanding arrow functions and this
//console.log(this)    // using this global scope gives empty object

//lets see what it prints when we use this in a function
function greet(){
    let username = "Azaan Khan"
    console.log(this)    // using this in a function gives the global object
}
//greet() // this will print the global object

//also let us see what we get on using this.username in a function

function greet2(){
    let username = "Azaan Khan"
    console.log(this.username)    // using this in a function gives the global object
}
//greet2() // this will print undefined because this.username is not defined in the global object

//now let's see what we get on using this in an arrow function

const greet3 = () => {
    let username = "Azaan Khan"
    console.log(this)    // using this in an arrow function gives the global object
}
//greet3() // this will print the global object

//also let us see what we get on using this.username in an arrow function   
const greet4 = () => {
    let username = "Azaan Khan"
    console.log(this.username)    // using this in an arrow function gives the global object
}
//greet4() // this will print undefined because this.username is not defined in the global object
// **************************************************************************//


// now lets learn purely about arrow functions, we can hold it in variable aswell


const add = (a, b) => {
    return a + b
} // this is a arrow function which takes two parameters and returns their sum

console.log(add(5, 10)) // this will print 15

// we can also write the above function in a shorter way usually for single line functions, we can omit the return statement and the curly braces
// we also dont need parenthesis for single parameter functions, but we need to use parenthesis for multiple parameter functions

//this is called implicit return.
const add2 = (a, b) => a + b // this is a arrow function which takes two parameters and returns their sum

//console.log(add2(5, 10)) // this will print 15

// if we want to return an object from an arrow function, we need to wrap the object in parenthesis otherwise it will give an error because it will be treated as a block of code instead of an object

const getUser = () => ({username: 'Azaan Khan', age: 20}) // this is a arrow function which returns an object
//console.log(getUser()); // this will print {username: 'Azaan Khan', age: 20}


//****************************************************************************
// Objects are always returned in parenthesis in arrow functions, otherwise it will be treated as a block of code instead of an object.

// IIFE(Immediately Invoked Function Expression) is a function that is executed immediately after it is defined. It is a design pattern which is also known as a Self-Executing Anonymous Function and contains two major parts. The first is the anonymous function with lexical scope enclosed within the Grouping Operator (). This prevents accessing variables within the IIFE idiom as well as polluting the global scope. The second part creates the immediately invoked function expression () through which the JavaScript engine will directly interpret the function.

// IIFE is a design pattern which is also known as a Self-Executing Anonymous Function and contains two major parts. The first is the anonymous function with lexical scope enclosed within the Grouping Operator (). This prevents accessing variables within the IIFE idiom as well as polluting the global scope. The second part creates the immediately invoked function expression () through which the JavaScript engine will directly interpret the function.

(function name(){
    console.log(`This is an IIFE function`);     // this will print 'This is an IIFE function'
})()                                            //this is an IIFE function which is executed immediately after it is defined

// if we wanna pass parameters to an IIFE function, we can do it like this
(function name(username){
    console.log(`This is an IIFE function and the username is ${username}`);     // this will print 'This is an IIFE function and the username is Azaan Khan'
})('Azaan Khan')                                            //this is an IIFE function which is executed immediately after it is defined and passed a parameter