const analyaEmail = require("./src/services/emailAnalyzer");

const message = `your bank account will be blocked immediately 
verify your password and otp.
click here: http://bit.ly/example
tou won a free gitf! `;

const result = analyaEmail(message);

console.log(JSON.stringify(result, null, 2))