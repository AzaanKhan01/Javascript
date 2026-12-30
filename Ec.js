// we are going to learn Execution Context in JavaScript. Execution context is an abstract concept that holds information about the environment within which the current code is being executed.
// It consists of three main components: Variable Object (VO), Scope Chain, and 'this' value.
//it happens in 3 steps: Creation Phase, Execution Phase, and Global Execution Context.


// Creation Phase: In this phase, the JavaScript engine scans the code and creates a 
// variable object (VO) for the current execution context. It also sets up the scope chain 
// and determines the value of 'this'.


// Execution Phase: In this phase, the JavaScript engine executes the code line by line.
//  It assigns values to variables and executes functions.
//  The variable object is updated with the values of variables and functions as they are declared
// 
// and executed.
// Global Execution Context: This is the default execution context that is created when the
//  JavaScript engine starts executing code.
//  It is created for the global scope and contains the global object (window in browsers)
//  and the 'this' value, which refers to the global object in non-strict mode.

//1 GLOBAL EXECUTION CONTEXT
//2 FUNCTION EXECUTION CONTEXT
//3 EVAL EXECUTION CONTEXT

// it happens in 2 phases : 
//1 : Memory Creation Phase : Memory is allocated for variables and functions,
//  and the variable object is created.
//  The scope chain is also set up, and the value of 'this' is determined.

// lets se an example using code : 
let val1 = 10;
let val2 = 20;
function add(num1, num2) {
  return total = num1 + num2;
}
result1 = add(val1, val2);
result2 = add(30, 40);
console.log(result1);
console.log(result2);

/* 1 : first the global execution is created and allocated under this;
2 : Memory phase 
    val1 = undefined
    val2 = undefined
    add = defintion of function add
    result1 = undefined
    result2 = undefined
    total = undefined */


//3 : Code Execution Phase 

/* val1 gets assigned 10
val2 gets assigned 20

/* add function is called with arguments 10 and 20 ,
    a new execution context is created for the add function and allocated under this;
    Memory phase for add function execution context:
    num1 = undefined
    num2 = undefined
    total = undefined Execution Phase for add function execution context:
    num1 gets assigned 10
    num2 gets assigned 20
    total gets assigned 30
    result1 gets assigned 30


add function is called with arguments 30 and 40 ,
    a new execution context is created for the add function and allocated under this;
    Memory phase for add function execution context:    
    num1 = undefined
    num2 = undefined
    total = undefined Execution Phase for add function execution context:
    num1 gets assigned 30
    num2 gets assigned 40
    total gets assigned 70
    result2 gets assigned 70 */