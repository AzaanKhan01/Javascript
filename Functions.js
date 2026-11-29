/* function msg(){
console.log("A");
console.log("Z");
console.log("A");
console.log("A");
console.log("N");
console.log(" ");
}
console.log(msg()); */

/* function add(num1, num2){
    let sum = num1 + num2
    return sum // after return statement, the function terminates
    
}
const sum = add(32423,45543)
console.log(sum); */

/* function msg(username){
    return `${username}! You will become a SWE OR SDE`
}
console.log(msg("Azaan")); */
// if no value is passed and the function is called, and you try to display the result
// on console, you will see  undefined

// now let's learn about passing multiple values at once to a function
/* function cartPrice(num1){
    return num1
}

console.log(cartPrice(200, 500)) */ // this will return first value i.e 200

// to solve this problem we use "rest operator which is also called as spread operator"
// calling it rest ot spread depends on its use case

/* function cartPrice(...num1){  // we are using the rest operator here
    return num1
}

console.log(cartPrice(200, 500)) */ //[ 200, 500 ] returns as an array

//another unique case asked in interviews
function cartPrice(val1, val2, ...num1){  // we are using the rest operator here
    return num1
}

console.log(cartPrice(200, 500,545,322)) 
// so result will be like this : 
//val1 = 200
//val2 = 500
//num1 = [545,322]

// Passing objects in functions 

const user = {
    name : "Azaan",
    age : 24,
    aim : "SDE"
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.name} and age is ${anyObject.age} and wanna be  ${anyObject.aim}`);
    
}
// function calling
//handleObject(user)
//we can call the function in below manner aswell

handleObject({
    name : 'Zuanira',
    age : 21,
    aim : "SWE"
})