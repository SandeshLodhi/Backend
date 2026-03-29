const {sumRequestHandler} = require('./sum'); // ye specific name required hai isiliye hame { } ander dala hai
const requestHandler = (req, res) => {
   console.log(req.url , req.method);
   if(req.url === '/' || req.url.toLowerCase() === '/home'){
    res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<head><title>Calculator</title></head>');
    res.write('<body>');
    res.write('<h1>Welcome to My First Node.js Page </h1>');
    res.write('<a href="/calculator" >Calculator</a>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
   } else if(req.url.toLowerCase() === '/calculator'){
    res.write('<html>');
    res.write('<head><title>Calculator</title></head>');
    res.write('<body>');
    res.write(' <h1>Here is Result </h1>');
    res.write('<form action="/calculate-result" method="POST" >');
    res.write('<lable for="First">First Number </label>');
    res.write('<input type="number" id="First" placeholder="Enter a Number" name="First_Number" /> <br>');
    res.write('<lable for="Second">Second Number </label>');
    res.write('<input type="number" id="Second" placeholder="Enter a Number" name="Second_Number" /> <br>');
    res.write('<input type="submit" value="Sum" />');
    res.write('</form>');
    res.write('</body>');
    res.write('</html>');
    return res.end();
   }else if(req.url === '/calculate-result' && req.method === 'POST'){
    return  sumRequestHandler(req,res);   
    
   }
     res.setHeader('Content-Type','text/html');
     res.write(`
        <html> 
         <head> <title>Practice Set </title> </head>
         <body>
         <h1>404 Page is Not Found !  </h1>
         <a href="/Home" >Go to Home</a>
         </body>
         </html>
         `);
};
module.exports = requestHandler;

