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
if(false){a}
