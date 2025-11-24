/*var a = 10;
var b = 20;
//swapping of number//
  var c = a;
  a = b;
  b = c;
  console.log("Now a is:"+a);
  console.log("Now b is:"+b);*/

  // var a=10;
  // var b=20;
  // var c=30;

  // var d = a;
  // a = b;
  // b = c;
  // c = a;
  // c = d;
  // b = d;

  // alert("Now a is:"+a);
  // alert("Now b is:"+b);
  // alert("Now c is:"+c);
  let a = 30;
  let b = 90;
  console.log("Before swapping the numbers a = " + a + " and b = " + b);
  
  [a, b] = [b, a]; // swap the values
  
  console.log("After swapping the numbers a = " + a + " and b = " + b);
