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

