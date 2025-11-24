/*var i=11;
while(i <= 15){
    console.log(i);
    i++;
}*/

// let num=12345;
// while(num !==0){
//     let lastdigit=num % 10;
//     num=parseInt(num/10);
//     console.log(lastdigit);
// }

// var output=[];
// var count=1;
// function Fizzbuzz(n){
//     while(count <= n){
//         if(count % 3===0 && count % 5===0){
//             output.push("FizzBuzz");
//         }else if(count % 3===0){
//             output.push("Fizz");
//         }else if(count % 5===0){
//             output.push("Buzz")
//         }else{
//             output.push(count);
//         }
//         count++;
//         }
//         return output;
//     }
//     var fizzbuzzArray=Fizzbuzz(100);
//     console.log(fizzbuzzArray);

// var output=[];
// var count=1;
// function Fizzbuzz(){
//     while(count <= 100){
//         if(count % 3===0 && count % 5===0){
//             output.push("FizzBuzz");
//         }else if(count % 3===0){
//             output.push("Fizz");
//         }else if(count % 5===0){
//             output.push("Buzz")
//         }else{
//             output.push(count);
//         }
//         count++;
//         }
//         console.log(output);
//     }
//     Fizzbuzz();


// var numberOfBottles = 99
// while (numberOfBottles >= 0) {
//     var bottleWord = "bottle";
//     if (numberOfBottles === 1) {
//         bottleWord = "bottle";
//         console.log(numberOfBottles+" " +bottleWord+"of beer on the wall")
//     } else if(numberOfBottles ===0){
//         bottleWord = "No bottles"
//         console.log(numberOfBottles+" "+ bottleWord+ "No more bottles of beer on the wall");
//     }else{
//     console.log(numberOfBottles + " " + bottleWord + " of beer on the wall");
//     console.log(numberOfBottles + " " + bottleWord + " of beer,");
//     console.log("Take one down, pass it around,");
//     }
// 	numberOfBottles--;
//     console.log(numberOfBottles + " " + bottleWord + " of beer on the wall.");
// }

function Bottle(){
var numberOfBottles = 99
while (numberOfBottles >= 0) {
    var bottleWord = "bottle";
    if (numberOfBottles === 1) {
        bottleWord = "bottle";
        console.log(numberOfBottles+" " +bottleWord+"of beer on the wall")
    } else if(numberOfBottles ===0){
        bottleWord = "No bottles"
        console.log(numberOfBottles+" "+ bottleWord+ "No more bottles of beer on the wall");
    }else{
    console.log(numberOfBottles + " " + bottleWord + " of beer on the wall");
    console.log(numberOfBottles + " " + bottleWord + " of beer,");
    console.log("Take one down, pass it around,");
    }
	numberOfBottles--;
    console.log(numberOfBottles + " " + bottleWord + " of beer on the wall.");
}
}
Bottle();