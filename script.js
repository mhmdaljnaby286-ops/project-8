 (14)
function isEmpty(str) {
   if (str=="") {
    console.log("the string is empty");
    } 
    else{
  
    console.log("is not empty");
    
    }
}
isEmpty("");
isEmpty("mohammed");


  (15)

function strLength( ) {
  let stL = "Hello"
    console.log(stL.length);
}
strLength();


  (16)
function compareStrings(str1, str2) {
    if (str1 === str2) {
        return true;
    } else {
        return false;
    }
}
console.log(  compareStrings("ali","mohammed"));
console.log(  compareStrings("ali","ali"));


  (17)
function getMin(a, b) {
    if (a<b) {
        return a
}
else{
    return b ;
}
}
console.log(getMin(10,20));
console.log(getMin(10,9));


  (18)
function getMax(x, y) {
   if (  x>y ) {
    return x;
   }
     else{
        return y;
     }
}
 console.log(getMax(10,20));
 console.log(getMax(11,10));
 
  
   (19)
function kmToMeters(km) {
    return km*1000
}
console.log(kmToMeters(1));
console.log(kmToMeters(5));


  (20)

function celsiusToFahrenheit(c) {
    return (c * 9/5) + 32;
}

 console.log(celsiusToFahrenheit(0));   
console.log(celsiusToFahrenheit(25));  
   
