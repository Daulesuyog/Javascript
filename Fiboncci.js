// function fibonacciGenerator (n) {
//         var output=[];
//         if(n===1){
//             output=[0];
//         }else if(n===2){
//             output=[0,1];
//         }else{
//             output=[0,1];
//         for(var i=2 ; i<=n ; i++){
//         output.push(output[output.length - 2] + output[output.length -1]);
//         }
//     }
//         return output;
//     }
        
         
//         console.log(fibonacciGenerator(5));
    
  function Fibonacciseries(n){
    var series=[0,1];
    var i =2;
    while(i < n){
        series.push(series[series.length - 2] + series[series.length - 1]);
        i++;
    }
    return series;
  }  
  console.log(Fibonacciseries(10));