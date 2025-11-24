// var family=["Raosaheb","Usha","Rutuja","Suyog"];
// console.log(family.length);
// console.log(family[3]);
// var familymem=prompt("What is your name");
// if(family.includes(familymem)){
//     alert("You are at Daule family function");
// }else{
//     alert("UFFF! you are invited for daule family function");
// }
// var output=[];
// function fizzbuzz(n){
// for(let i=1 ; i<=n ; i++){
    
//     if(i % 3===0 && i % 5==0){
//         output.push("buzzfizz");
//     }
//     else if(i % 3 ===0){
//         output.push("fizz");
//     }
//     else if( i % 5===0){
//         output.push("Buzz");
//     }else{
//         output.push(i);
//     }
// }
// return output;
// }
// var fizzbuzzArray = fizzbuzz(100);
// console.log(fizzbuzzArray);


function FriendsInfo(names){
    var randomindex=Math.floor(Math.random()* names.length);

    var friend1=names[randomindex];

     var output=(friend1 +" "+"Is Going To Buy Lucnch Today!");

     return output;
}
names=["Angela","Ben" ,"Jenny" , "Chole" , "michael"];
var result=FriendsInfo(names);
console.log(names);