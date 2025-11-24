/*for(i=0 ; i<5 ; i++){
    console.log(i);
}*/

/*for(i=0 ; i<10 ; i++){
    console.log("Shri Swami Samarth");
}*/

/*for(i=2 ; i<10 ; i++){
    console.log(i);
}*/

/*let sum=0;
const n=100;
for(i=0 ; i<=n ; i++){
    sum += i;
}
console.log("Sum of Natural Number:" +sum);*/


/*let sum=100;
const n=1000;
for(i=0 ; i<=n ; i++){
    sum += i;
}
console.log("Sum of Natural Number:" +sum);*/

/*var family =[ "Suyog" ,"Rutuja" ,"Usha" ,"Raosaheb" ];
for(i=0 ; i<family.length ; i++){
    console.log(family[i]);
}*/


/*let number=15;
for(i=1; i<11 ; i++){
    multi=number * i;
    console.log(multi);
}*/

//  


var output=[];
var count=1;
function Fizzbuzz(){
    for(let count=100 ; count>1 ; count--){
        if(count % 3===0 && count % 5===0){
            output.push("FizzBuzz");
        }else if(count % 3===0){
            output.push("Fizz");
        }else if(count % 5===0){
            output.push("Buzz")
        }else{
            output.push(count);
        }
        }
        console.log(output);
    }
Fizzbuzz();

