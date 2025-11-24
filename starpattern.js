// function starpattern(size){
// for (let i=0 ; i<size; i++){
//     let row="";
//     for(let j=0; j<size; j++){
//         row +=" * ";
//     }
//     console.log(row);
// }
// }
// starpattern(5);

// function starpattern1(size){
//     for( i=0 ; i<size ; i++){
//         row="";
//         for( j=0 ; j<=i ; j++){
//             row +=" * ";
//         } 
//         console.log(row);
//     }
// }
// starpattern1(10);

// function starpattern2(size){
//     for( i=0 ; i<size ; i++){
//         row="";
//         for( j=0 ; j<=size-i ; j++){
//             row +="* ";
//         }
//         console.log(row);
//     }
// }
// starpattern2(7);

// function starpattern3(size){
//     for(i=0; i<size ; i++){
//         row ="";
//         for(j=0 ; j<=size-1 ; j++){
//             row+="";
//         }
//         for(k=0 ; k<=i ; k++){
//             row +="*";
//         }
//         console.log(row);
//     }
// }
// starpattern3(6);

// function starpattern3(size){
//     for(i=0; i<size ; i++){
//         row ="";
//         for(j=0 ; j<=size-1 ; j++){
//             row+="";
//         }
//         for(k=0 ; k<=2*i ; k++){
//             row +="*";
//         }
//         console.log(row);
//     }
// }
// starpattern3(6);

 function starpattern4(size){
     for(let i=1; i<=size ; i++){
        let  row ="";
         for(let j=1 ; j<=size-i ; j++){
             row+="";
         }
         for(let k=0 ; k<=i ; k++){
             row +="*";
         }
         console.log(row);
     }
 }
 starpattern4(6);
