

const studentName = "ugochukwu Tina"
const age = 20
const course = "Backend Development"
const isRegistered = true;

console.log(studentName);
console.log(age);
console.log(course);
console.log(isRegistered)

//operators
const assignment1 = 40;
const assignment2 = 50;

const totalScore = assignment1 + assignment2
const averageScore = totalScore/2

console.log(`Total score: ${totalScore}`);
console.log(`AverageScore: ${averageScore}`)

//conditional statement
let grade ='';
if (averageScore >= 70) {
  grade = "A";
}
else if (averageScore >=60 && averageScore <70){
  grade = "B";
}
else if (averageScore >=50 && averageScore <60){
  grade = "C";
}
else if(averageScore >=40 && averageScore < 50) {
 grade = "D";
} 
else {
  grade ="F";
}
console.log(`Grade: ${grade}`);



//Array
 let language = [
  "JavaScript",
  "Python",
 "Java",
  "PHP",
  "C#"
];
console.log(language);

language.push("TypeScript");
console.log(language);

language.pop();
console.log(language);

language.unshift("Ruby");
console.log(language);

language.shift();
console.log(language);

language.length;
 let totalNumberOfLanguages = language
 console.log(totalNumberOfLanguages);


 //Array Method
 
 let numbers = [
  10,20,30,40,50
 ];

 let extracted = numbers.slice(2);
 console.log("Extracted Numbers:", extracted);

 numbers.splice(1,0,"Backend");

 //objects

 const student = {
  name: "Tina",
  age:20,
  course:"Backend Developement",
  Level: "Beginner"
 };

 console.log("Student Name:", student.name);
 console.log("Student Age:", student.age);
 console.log("Student Course:", student.course);
 console.log("Student Level:", student.Level);


 //Functions
  function multiply (a,b) {
    return a*b
  }

  console.log("Result:", multiply (4,6));
  console.log("Result:",multiply(2,3));
  console.log("Result:", multiply(50, 19));
  console.log("Result:", multiply(20,0));

  
  //Student Result Checker


  function checkResult (score) {
    if (score>=50){
      return "Pass";
    }
    else {
      return "Fail";
    };
  };

  console.log("75-" + checkResult(75));
  console.log("30-" + checkResult(30));
