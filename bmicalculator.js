function bmiCalculator (weight, height) {
var bmi=weight/height*height;
let message;


if(bmi < 18.5){
    message=("Your Bmi Is"+" "+bmi+" "+ "you are underweight")
}
else if(bmi=>18.5 && bmi<=24.9){
    message=("Your Bmi Is"+" "+bmi+" "+"your weight is normal");
}
else{
    message=("Your weight is"+" "+bmi+" "+ "you weight is overweight");
}
return message;
}
console.log(bmiCalculator(65,1.24));