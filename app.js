var cityName = prompt("Write any city name:","karachi")
if(cityName==="karachi"){document.write("<h1>Welcome to the City of light.</h1>");}
   else {document.write("<h1>Welcome to the City "+ cityName + "</h1>")}


var gender =  prompt("Write your gender")
if(gender==="male"){document.write("<h3>Good Morning Sir!</h3>");}
if(gender==="female"){document.write("<h3>Good Morning Ma'am!</h3>")}
else{document.write("<h3>Good Morning!</h3>")}


var trafficSignal = prompt("Write any traffic signal color")
if(trafficSignal==="red"){document.write("Red: Must stop!")}
if(trafficSignal==="yellow"){document.write("Yellow: Ready to move!")}
if(trafficSignal==="green"){document.write("Green: Move now!")}

var fuel = prompt("write remaining fuel in car (in litres) :")
if(fuel<0.25){document.write("<br><br>Please refill the fuel in your car!")}


// cindition a
var a =4;
if(++a === 5){alert("Given condition for variable a is true")}

// condition b
var b =82
if (b++ === 83){alert("Given condition for variable b is true")}

// condition c
var c=12
if(c++ === 13){alert("condition 1 is true")}
if(c === 13){alert("condition 2 is true")}
if(++c < 14){alert("condition 3 is true")}
if(c === 14){alert("condition 4 is true")}

// condition d
var materialCost = 20000
var labourCost = 2000
var totalCost = materialCost+labourCost




if(totalCost===labourCost+materialCost)
{alert("The cost equals");}

// condition e

if(true){alert("True");}
if(false){alert("False")}


// condition f

if("car"<"cat"){alert("car is smaller than cat")}

 document.write("<br><br>_________")

 var sub1Obtain =Number (prompt("write obtained marks of Maths subject "))
 var sub1Total =Number( prompt("write total marks of Maths subject."))

   var sub2Obtain = Number(prompt("write obtained marks of English subject "))
 var sub2Total = Number(prompt("write total marks of English subject."))

  var sub3Obtain =Number (prompt("write obtained marks of Urdu subject "))
 var sub3Total = Number(prompt("write total marks of Urdu subject."))
 var subObtain = sub1Obtain+sub2Obtain+sub3Obtain
 var subTotal = sub1Total+sub2Total+sub3Total
 var Percentage = subObtain/subTotal*100

 document.write("<h1>Marks Sheet</h1>")
 document.write("<br>Total Marks:  "+subTotal)
  document.write("<br>Marks Obtained:  "+subObtain)
  document.write("<br>Percentage:  "+Percentage+"%")
  if(Percentage>= 80){document.write("<br>Grade:  A-one<br>Remarks:  Excellent!")}
    if(Percentage>= 70){document.write("<br>Grade:  A<br>Remarks:  Good!")}
  if(Percentage>= 60){document.write("<br>Grade:  B<br>Remarks:  You need to improve!")}
  if(Percentage<60){document.write("<br>Grade:   Fail<br>Remarks:  Sorry!")}


document.write("<br>________")

var a = 6
var guess = Number(prompt("Guess the secret number from 1-10"))
if(a===guess){document.write("<br><br>Bingo!Correct Answer.")}
a++
 if (guess ===a){document.write("<br>Close enough to the correct answer!")}

 document.write("<br>________")

 var divisible3 = Number(prompt("Give me a number to check whether it is divisible by 3 or not."))
var modulus = divisible3%3
 if (modulus===0){alert( divisible3+"is divisible by 3")}
  if (modulus!=0){alert(divisible3 +" is not divisible by 3")}


 document.write("<br>________")

   var evenOdd = Number(prompt("Give me a number to check whether it is even or odd"))
   if(evenOdd%2===0){document.write("<br><br>"+evenOdd + " is an even number")}
   else{document.write("<br><br>"+evenOdd + " is an odd number")}



var temp =Number(prompt("Tell me today's Temperature."))
if(temp>40){alert("It is too hot outside!")}
else if(temp>30){alert("The weather today is normal.")}
else if(temp>20){alert("Today's weather is cool!")}
else if(temp>10){alert("OMG! Today's weather is so cool!")}

document.write("<br>________")



var num1 = Number(prompt("give me 1st number"))
var num2 = Number(prompt("give me 2nd number"))
var operation = prompt("give me an operation( + , - , * , /  and % )")
var add = num1+num2
var subtract = num1-num2
var division = num1/num2
var multiply = num1*num2
var modulus = num1%num2


if (operation==="+"){document.write("<br><br>"+ num1  +  operation +  num2 +  " ="+  add)}
if (operation==="-"){document.write("<br><br>"+ num1  +  operation  + num2  + "= "+  subtract)}
if (operation==="/"){document.write("<br><br>"+ num1 +   operation +  num2 + " ="  + division)}
if (operation==="*"){document.write("<br><br>"+ num1 +   operation +   num2 + " ="+  multiply)}
if (operation==="%"){document.write("<br><br>"+ num1  +  operation+  num2 + " ="+  modulus)}













