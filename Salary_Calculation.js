/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var salary = startingSalary * (1 + 5 / 100) ** experience;

console.log(salary.toFixed(2));
