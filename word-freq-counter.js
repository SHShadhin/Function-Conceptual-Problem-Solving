// Problem 1: Word Frequency Counter
// Statement: Count how many times each word appears in a sentence and return the result as an object.

/*Rules:
Ignore case differences
Ignore extra spaces
*/

/*
 * Test case 1
    Input: "I love JS and I love coding and JS is fun"
    Output: { i: 2, love: 2, js: 2, and: 2, coding: 1, is: 1, fun: 1 }
 */ 


// function  wordFrequency(sentence) {
//         let words = sentence.split(' ') // string sentece ke array te convert korlam.
//         // console.log(words)
//         let wordscount = {};
//         for (const word of words) {
//             // console.log(word)
//             let wordLowerCase = word.toLowerCase(); // sectence er word gula ke sob lowercase a convert korlam.

//             if(wordscount.hasOwnProperty(wordLowerCase)) {
//                 wordscount[wordLowerCase] = wordscount[wordLowerCase] + 1;
//             }
//             else{
//                 wordscount[wordLowerCase] = 1;
//             }
//         }
//         return wordscount;

// }

// const output = wordFrequency('I love Love Love JS and I love coding and JS is fun')
// console.log(output);



function  wordFrequency(sentence) {
    let words = sentence.split(' '); // convert sectence an array.
    // console.log(words); 
    let wordscount = {};

    for(const word of words) {
        let wordLowerCase = word.toLowerCase(); // word convert lowercase.
        if(wordscount.hasOwnProperty(wordLowerCase)) {
            wordscount[wordLowerCase] = wordscount[wordLowerCase] + 1;
        }
        else{
            wordscount[wordLowerCase] = 1;
        }
    }
    return wordscount;
}

const output = wordFrequency('Hello hello HELLO')
console.log(output);