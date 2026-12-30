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