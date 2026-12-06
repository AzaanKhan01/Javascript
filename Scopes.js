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