// Problem 5: Remove Duplicates From Array
// Statement:
//  Return a new array where duplicate values are removed, keeping the original order.

/*
Test case 1
Input:
 [5, 3, 5, 2, 3, 9, 2, 7]
Output:
[5, 3, 2, 9, 7]
*/ 

/*
Test case 2
Input:
 [1, 1, 1, 1]
Output:
[1]
*/


function removeDuplicates(arr) {
    let newArr = []
    for (let item of arr) {
        if(newArr.includes(item) === false) {
            newArr.push(item)
        }
    }
    return newArr;
}


const output = removeDuplicates([5, 3, 5, 2, 3, 9, 2, 7])
console.log(output)
// const output2 = removeDuplicates([1,1,1,1])