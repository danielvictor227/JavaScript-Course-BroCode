/* Error = An Object that is created to represet a problem that occurs
occur often with user input or establishing a connection */

/* // try {} = Encloses code that might potentially cause an error
// catch { } = Catch and handle any throw Errors from try { }
// finally { } = (optional) Alwys executes. Used mostly for clean up */
try {
    console.log("Hello");
} catch (error) {
    console.error(error);
}
finally {
    console.log("This always executes");
}
/* NETWORK ERRORS
PROMISE REJECTION
SECURITY */
console.log("You have reached the end!");
try {
    const dividend = window.prompt("Enter a dividend: ");
    const divisor = window.prompt("Enter a divisor: ");
    if(divisor == 0){
        throw new Error("You can't divide by zero!");
    }
    const result = dividend / divisor;
    console.log(result);
} catch (error) {
    console.error(error);
}


