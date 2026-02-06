// Problem 2: Student Marks Analyzer

// Statement:
//  Return total marks, average marks, highest scoring subject, and lowest scoring subject.

/*
Test case 1
Input: { math: 78, english: 65, physics: 88, bangla: 55 }
Output: { total: 286, average: 71.5, highest: "physics", lowest: "bangla" }
*/

/*
Test case 2
Input: { ict: 90, biology: 90, chemistry: 70 }
Output: { total: 250, average: 83.33, highest: "ict", lowest: "chemistry" }
*/

function analyzeMarks(marksObj) {
  let total = 0;
  let highestMarks = -Infinity;
  let lowestMarks = Infinity;
  let highestSub = null;
  let lowestSub = null;

  for (let subject in marksObj) {
    // object er khetre for in loop chalaite hoy.

    let marks = marksObj[subject];
    total = total + marks;

    if (marks > highestMarks) {
      highestMarks = marks;
      highestSub = subject;
    }
    if (marks < lowestMarks) {
      lowestMarks = marks;
      lowestSub = subject;
    }
  }

  let average = total / Object.keys(marksObj).length;

  return {
    total: total,
    average: average,
    highestSub,
    lowestSub,
  };
}

const result = analyzeMarks({ math: 78, english: 65, physics: 88, bangla: 55 });
console.log(result);
