// Problem 3: Password Strength Checker
// Rules:
// Length must be at least 8
// Must contain at least 1 number
// Must contain at least 1 uppercase letter
// Must not contain spaces

/*
Test case 1
Input:  "helloWorld"
Output:
{ valid: false, reasons: ["missing number"] }
*/ 

/*
Test case 2
Input:  "Hello123"
Output: { valid: true, reasons: [] }
*/


function checkPassword(password) {
    // console.log(password); parameter er man check korlam
    let length = password.length;
    let reasons = [];
    let hasUpperCase = false;
    let hasNumber = false;
    let hasSpace = password.includes(' ') 

    for (i = 0; i < length; i++) {
        let character = password[i];
        // console.log(character);
        if (character >= '0' && character <= '9') {
            hasNumber = true;
        }
        if (character >= 'A' && character <= 'Z') {
            hasUpperCase = true;
        }
    }

    if (!hasUpperCase) {
        reasons.push('Missing UpperCase')
    }
    if (!hasNumber) {
        reasons.push('Missing Number')
    }
    if (hasSpace === true) {
            reasons.push('Space found !!!!')
        }


    let isValid = reasons.length == 0;
    // console.log(hasNumber, hasUpperCase)

    return {
        valid : isValid,
        reasons,
    }
}


const output = checkPassword("helloWorld1")
console.log(output);

const output2 = checkPassword("Hello 123")
console.log(output2)