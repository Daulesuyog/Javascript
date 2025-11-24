const req = new Promise((resolve, reject) =>{
    setTimeout(() => {
        console.log("Request data...")
        resolve({firstname:"Suyog"});
    }, 2000);
    })
    req.then((value)=>{
        console.log("Preparing data...")
    });
    req.catch(() => {
  console.log("Error occured");
    });
    req.finally(() => {
  console.log("Finally");
    });
    console.log("Hello World");