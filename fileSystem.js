var fs = require("fs");
// fs.writeFile("message.txt","shri swami samarth",(err) =>{
//     if(err) throw err;
//     console.log("Shri swami samarth");
// });

fs.readFile("./message.txt",(err , data)=>{
    if(err) throw err;
    console.log("jay mahakal");
})