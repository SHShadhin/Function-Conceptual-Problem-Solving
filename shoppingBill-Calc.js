// Problem 4: Shopping Bill Calculator
// Statement:  Calculate total bill amount and count how many times each item appears.

/*
Test case 1
Input: 
     prices = { rice: 70, oil: 180, egg: 12, sugar: 90 };
     items = ["egg", "egg", "rice", "oil", "egg", "sugar"];

Output:
{
  total: 376,
  itemCount: { egg: 3, rice: 1, oil: 1, sugar: 1 }
}
*/

/*
Test case 2
Input:
prices = { pen: 10, book: 50 };
items = ["pen", "pen", "book", "pen"];

Output:
{
  total: 80,
  itemCount: { pen: 3, book: 1 }
}
*/

function calcBill(prices, items) {
  let total = 0;

  let itemsCount = {};

  for (let item of items) {
    // console.log(item)
    if (itemsCount.hasOwnProperty(item)) {
      itemsCount[item]++;
    } else {
      itemsCount[item] = 1;
    }
  }

  for (let item in itemsCount) {
    let price = prices[item];
    let quantity = itemsCount[item];
    let totalPriceWithQuantity = quantity * price;
    total = total + totalPriceWithQuantity;
  }

  return {
    total,
    itemsCount,
  };
}

let output = calcBill({ pen: 10, book: 50 }, ["pen", "pen", "book", "pen"]);
console.log(output);
