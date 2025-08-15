//1- Write a program that allow to user enter number then printit

/*var num = +window.prompt("enter number");
 window.alert(num); */


 //Write a program that take number from user then print yes if that number can divide by 3
// and 4 otherwise print no
/*
var num= Number(window.prompt("enter umber"));

if (num % 3 == 0 && num % 4 == 0) {
    
    window.alert('yes')
    
}

else {
    window.alert('no')
} */



// 3- Write a program that allows the user to insert 2 integers then print the max

/*
var num1 = Number(window.prompt('enter num1'))

var num2 = Number(window.prompt('enter num2'))

if (num1 > num2) {
    window.alert(num1)
}

else {
    window.alert(num2)
}

*/



// 4- Write a program that allows the user to insert an integer then print negative if it is
// negative number otherwise print positive.

/*var num = +window.prompt('enter number')
if (num >= 0) {
    window.alert('positive')
}
else {
    window.alert('nagative')
} */


// 5- Write a program that take 3 integers from user then print the max element
// and the min element.

/*var num1 = Number(window.prompt('enter num1'));
var num2 = Number(window.prompt('enter num2'));
var num3 = Number(window.prompt('enter num3'));

if (num1 > num2 && num1 > num3) {
    window.alert(num1);
}
else if (num2 > num1 && num2 > num3) {
    window.alert(num2);
}

else {
    window.alert(num3);
}*/




// 6- Write a program that allows the user to insert integer number then
// check If a number is oven or odd

/*var num = Number(window.prompt('enter number'))

if (num % 2 == 0) {
    window.alert('number is even')
}

else {
     window.alert('number is odd')
}

*/





// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant


/*var char = window.prompt('enter character')
if (char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u')
{
    window.alert('vowel');
    
}

else {
    window.alert('consonant');
}*/









// 9- Write a program that allows user to insert integer then print all numbers between 1 to that’s number

/*var num = +window.prompt('enter number')

var output=""

for (var i = 1; i <= num; i++){
    output += i;
    if (i < num) {
        output += ',';
    }
}

window.alert(output) */













//10- Write a program that allows userto insert integerthen print a multiplication table up to 12.
/*var num = +window.prompt('enter number')
var output='' 

for (var i = 1; i <=12; i++){
    output+=(num*i)+" "
}

window.alert(output)
*/













// 11-Write a program that allows to user to insert number then print all even numbers
// between 1 to this number


/*
var num = window.prompt('enter number');
var output=""

for (var i = 1; i <= num; i++)
{

    if (i % 2 == 0)
        output += i + ' ';
    
}

window.prompt(output) */















// 12- Write a program that take two integers then print the power

/*var num1 = window.prompt('enter first number');

var num2 = window.prompt('enter second number');

var result=1;

for (var i = 1; i <= num2; i++){
    result = result*num1;
 
}

   window.alert(result);*/






   //12- Write a program to enter marks of five subjects and calculate total, average and
// percentage.

/*
var subject1 =+ window.prompt('enter marks for subject1');
var subject2 = +window.prompt('enter marks for subject2');
var subject3 = +window.prompt('enter marks for subject3');
var subject4 = +window.prompt('enter marks for subject4');
var subject5 = +window.prompt('enter marks for subject5');

var total=subject1+subject2+subject3+subject4+subject5;

var average =(subject1+subject2+subject3+subject4+subject5)/5;

var percentage = ((subject1 + subject2 + subject3 + subject4 + subject5) / 500) * 100;


window.alert(
    "total marks=" + total + "\n"+
   "Average Marks= " + average + "\n"+
   'Percentage=' + percentage + '%'
 ); */












 //13-Write a program to input month number and print number of days in that
// month.
/*
var monthNum = Number(window.prompt('enter month number'))
switch (monthNum) {
    case 1:
        window.alert( "Days in Month:"+31);
        break;
    
     case 2:
        window.alert("Days in Month:"+28);
        break;
    
     case 3:
        window.alert("Days in Month:"+31);
        break;
    
     case 4:
        window.alert("Days in Month:"+30);
        break;
    
     case 5:
        window.alert("Days in Month:"+31);
        break;
    
     case 6:
        window.alert("Days in Month:"+30);
        break;
    
    
     case 7:
        window.alert("Days in Month:"+31);
        break;
    
     case 8:
        window.alert("Days in Month:"+31);
        break;
    
     case 9:
        window.alert("Days in Month:"+30);
        break;
    
    
     case 10:
        window.alert("Days in Month:"+31);
        break;
    
     case 11:
        window.alert("Days in Month:"+30);
        break;
    
     case 12:
        window.alert("Days in Month:"+31);
        break;
}*/













//14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
// , Find percentage and grade
/*
var Physics = +window.prompt('enter Physics marks ');
var Chemistry =+ window.prompt('enter Chemistry marks ');
var Biology = +window.prompt('enter Biology marks ');
var Mathematics =+ window.prompt('enter Mathematics marks ');
var Computer = +window.prompt('enter Computer marks ');

var total = Physics + Chemistry + Biology + Mathematics + Computer;


var percentage = (total / 500) * 100;

if (percentage >= 90) {
    window.alert('percentage ='+percentage +'% :'+'Grad A')
}

else if (percentage >= 80) {
    window.alert('percentage ='+percentage +'% :'+'Grad B')
}

else if (percentage >= 70) {
    window.alert( 'percentage ='+percentage +'% :'+'Grad C')
}

else if (percentage >= 60) {
    window.alert('percentage ='+percentage +'% :'+'Grad D')
}

else {
     window.alert('percentage ='+percentage +'% :'+'Grad f')
}
*/








//15- Write a program to print total number of days in month
/*
var month = Number(window.prompt('Enter month number'));

switch (month) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        window.alert("31 days");
        break;

    case 4:
    case 6:
    case 9:
    case 11:
        window.alert("30 days");
        break;

    case 2:
        window.alert("28 or 29 days");
        break;

    default:
        window.alert("Invalid month number");
}
*/









//16- Write a program to check whether an alphabet is vowel or consonant
/*
var char = window.prompt('enter character');
switch (char) {
    case 'a':
    case 'i':
    case 'u':
    case 'e':
    case 'o':

        window.alert('vowel')
        break;
       
    default:
       window.alert('consonant') 
}
*/









//17- Write a program to find maximum between two numbers
/*
var num1 = Number(window.prompt('enter first number '));
var num2 = Number(window.prompt('enter second number'));

switch (true) {
    case (num1 > num2):
        window.prompt(num1)
        break;
    
    case (num2 > num1):
        window.prompt(num2)
        break;
    
    default:
        window.prompt('Both numbers are equal')
        
}*/
















//18- Write a program to check whether a number is even or odd

/*var num = window.prompt('enter number');

switch (true) {
    case (num % 2 == 0):
        window.alert('number is even');
        breake;

    default:
        window.alert('number is odd');
};*/











//19- Write a program to check whether a number is positive or negative or zero
/*
var num = Number(window.prompt('enter number'));

switch (true) {
    case (num > 0):
        window.alert('number is positive');
        break;
    
    
     case (num < 0):
        window.alert('number is negative');
        break;
    
    
     case (num == 0):
        window.alert('number is Zero');
        break;
}
*/




//20- Write a program to create Simple Calculator



// var num1 =Number(window.prompt('enter number1'));
// var num2= Number(window.prompt('enter number2'));
// var operator=window.prompt('switch operator(+,-,/,*):')

// switch (operator) {
//     case '+':
//         window.alert('Result ='+ (num1+ num2));
//         break;
    
    
//     case '-':
//         window.alert('Result ='+ (num1 - num2));
//         break;
    
    
//     case '/':

//         if (num2 == 0) {
            
//              window.alert("Error: Cannot divide by zero");
//         }

//         else {
//              window.alert('Result ='+  ( num1/num2));
//         break;
//         }
        
        

//     case '*':
//         window.alert( 'Result ='+ (num1 * num2));
//         break;
    
    
// }