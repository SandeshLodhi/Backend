const fs = require('fs'); /// this is use for write file

 const userRequestHandler = (req, res) => {
    console.log(req.url, req.method);
    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Complete Coding</title></head>');
        res.write('<body><h1>Enter Your Details :  </h1>');
        res.write('<form action="/submit-details" method="POST">');
        res.write('<input type="text" name="username" placeholder="Enter Your Name" > <br>');
        res.write('<input type="radio" id="male" name="gender" value="male"/>');
        res.write('<label for="male">Male</label>');
        res.write('<input type="radio" id="female" name="gender" value="female" />');
        res.write('<label for="female"> Female </label> <br>');
        res.write('<input type="submit" value="Submit" >');
        res.write('</form>');

        res.write('</body>');
        res.write('</html>');
        return res.end();

    } else if (req.url.toLowerCase() === "/submit-details" && req.method == "POST") {

        const body = [];
        req.on('data' , chunk => {
            // Chuck is a small packet of that use for data transfer user to server and s to u
            console.log(chunk);
            body.push(chunk);
        });

        req.on('end', ()=>{
            // It is store the input data   
          const fullBody =  Buffer.concat(body).toString();
          console.log(fullBody);
           
          // It is store the data in Key value form 
          const params = new URLSearchParams(fullBody);
        //   const bodyObject ={};  // standar way 
        //   for(const [key ,val] of params.entries()) {
        //     bodyObject[key] = val;
        //   }
        // easy way 
        const bodyObject = Object.fromEntries(params);
          console.log(bodyObject);
        fs.writeFile('user.txt', JSON.stringify(bodyObject), error => { // This is use for write the input in file in the string form
        console.log("Data written Successfully");
        
        res.statusCode = 302;
        res.setHeader('Location', '/');
        return res.end();
    });
     });
  }
else{
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title> Complete Coding</title> </head>');
    res.write('<body><h1>Like / Share / Subscribe</h1></body>');
    res.write('</html>');
    res.end();
}};


module.exports = userRequestHandler;