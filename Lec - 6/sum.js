const sumRequestHandler = (req, res)=> {
  console.log("1. In Sum Request Handller ", req.url);
  const body = [];
  let result;
  req.on('data' , chunk =>{
    body.push(chunk);
   // console.log(chunk);
    
    console.log("2. Chunk came.");
  });
  req.on('end', () =>{
    console.log("3. End event Came.");
    const bodyStr = Buffer.concat(body).toString();
    const params = new URLSearchParams(bodyStr);
    const bodyObj = Object.fromEntries(params);
    // console.log(bodyObj);
     result = Number(bodyObj.First_Number) + Number(bodyObj.Second_Number);
    console.log(result); 
 
});
  console.log("4. Sending the Response.")
  res.setHeader('Content-Type','text/html');
     res.write(`
        <html> 
         <head> <title>Practice Set </title> </head>
         <body>
         <h1>Your Sum is : ${result}  </h1>
         </body>
         </html>
         `);
     return res.end();

}

exports.sumRequestHandler = sumRequestHandler;