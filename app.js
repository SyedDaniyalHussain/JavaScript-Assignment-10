// question 01
// function raised (a,b ) {
//     ans = a ** b
//     console.log(a,'^',b,' =' ,ans);
// }

// raised(10, 2) 

// question 02
// function leapYear(year) {
//    if (year % 4 == 0 && year % 100 != 0 || year % 400 == 0) {
//     console.log("LEAP YEAR"); }
//     else {
//         console.log("NOT A LEAP YEAR");
//     }
// }
// var a = parseInt(prompt("Enter any year"))
// leapYear(a);

// question 03
// function triangle (a,b,c) {
//     var S = (a + b + c) / 2;
//     return S;
// }

// function area (a, b, c, S) {
//     var ans = Math.sqrt(S * (S - a) * (S - b) * (S - c))
//     return ans;
// }


// var askUser1 = parseInt(prompt("Enter the one side of triangle"));
// var askUser2 = parseInt(prompt("Enter the second side of triangle"));
// var askUser3 = parseInt(prompt("Enter the third side of triangle"));

// var S = triangle(askUser1, askUser2, askUser3)
// var ans = area(askUser1, askUser2, askUser3, S)
// console.log("Area of triangle = " + ans);


// question 04
// function Marks (a,b,c) {
//     return [a,b,c];

// }

// function CalculateAverage (a,b,c) {
//     var average = (a + b + c) / 3;
//     return average;
// }

// function CalculatePercentage (a,b,c) {
//     var totalMarks = 300;
//     var percentage = ((a + b + c) / totalMarks) * 100 
//     return percentage ;
// }

// function Main () {
// var a = parseFloat(prompt("Enter first subject marks"));
// var b = parseFloat(prompt("Enter second subject marks"));
// var c = parseFloat(prompt("Enter third subject marks"));

// var marksObtained = Marks(a,b,c);
// var average = CalculateAverage(a,b,c);
// var percentage = CalculatePercentage(a,b,c);
// console.log("Marks obtained ", marksObtained);
// console.log("Average marks ", average);
// console.log("Percentage ", percentage);
// }

// Main (); 

// question 05
// function customIndexOf(str, ch) {
//     for (var i = 0; i < str.length; i++) {
//         if (str[i] === ch) {
//             return i;
//         }
//     }
//     return -1;
// }

// var index = customIndexOf("Syed Daniyal Hussain", "a");
// console.log(index);

//  question 06

// function vowelsDeletion() {
//   var sentense = prompt("Enter anyb string not more than 25 characters")
//   var result = "";
//   for (var i = 0; i < sentense.length; i++) {
//     var ch = sentense[i];

//     if (ch !== "a" &&
//       ch !== "e" &&
//       ch !== "i" &&
//       ch !== "o" &&
//       ch !== "u") {
//       result += ch;
//     }
//   }
//   console.log(result);
// }
// vowelsDeletion();

// question 07
// function vowelsConsonent() {
//   var sentense = "Pleases read this application and give me gratuity";
//   var count = 0;

//   for (var i = 0; i < sentense.length - 1; i++) {
//     var current = sentense[i].toLowerCase();
//     var next = sentense[i + 1].toLowerCase();

//     switch (current) {
//       case 'a':
//       case 'e':
//       case 'i':
//       case 'o':
//       case 'u':
//         switch (next) {
//           case 'a':
//           case 'e':
//           case 'i':
//           case 'o':
//           case 'u':
//             count++;
//             break;
//         }
//         break;
//     }
//   }
//   console.log(count);
// }

// vowelsConsonent();


// question 08

// var distance = parseFloat(prompt("Enter the distance between hyderabad and karachi, I'll convert it into meters,feet, inches & centimeters"));

// function Tometers() {
//  var meter = distance * 1000;
//  return meter;
// }

// function Tofeet() {
//   var feet = distance * 3280.84;
//   return feet;
// }

// function ToInches () {
//   var inches = distance * 39370.1
//   return inches;
// } 

// function ToCentimeter () {
//   var centimeter = distance * 100000;
//   return centimeter;
// }

// var meter = Tometers();
// var feet = Tofeet();
// var inches = ToInches();
// var centimeter = ToCentimeter();

// console.log("km = ", distance);
// console.log("Km into meter ", meter);
// console.log("Km into feet ", feet);
// console.log("Km into inches ", inches);
// console.log("Km into centimeters ",centimeter);

// question 09
// var WorkingTime = parseInt(prompt("Enter total working hour of an employee in a week"));
// var totalTime = 40;
// var overtime = WorkingTime - totalTime; //45 - 40=5

// function overTimePay() {
//     if (WorkingTime > totalTime) {
//       var pay = overtime * 12;
//       return pay;   
//     }
//   }

// var pay = overTimePay();
// console.log(pay);


// question 10
// var amount = parseInt(prompt("Enter amount in hundreds"));

// function currencyExchange() {
//   var notes100 = Math.floor(amount / 100);
//   amount = amount % 100;

//   var notes50 = Math.floor(amount / 50);
//   amount = amount % 50;

//   var notes10 = Math.floor(amount / 10);

//   console.log("100 notes:", notes100);
//   console.log("50 notes:", notes50);
//   console.log("10 notes:", notes10);
// }

// currencyExchange();






