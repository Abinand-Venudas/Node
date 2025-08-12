// // //readLine

// import { log } from 'console';

// const {stdin , stdout} = require('process');

// const readLine = require('readline')
// const rl = readLine.createInterface({
//     input:stdin,
//     output:stdout,
// });

// rl.question("Enter your name :", (name)=>{
//     console.log("You have entered "+name);
//     rl.close();
    
// });4


// rl.on("close" , ()=> {
//     console.log("Exit");
//     process.exit(0);
    
// })

const fs = require('fs')
const textFile= fs.readFileSync('./File/text-1.txt' , "utf-8")
console.log("textfile :",textFile);


const fs = require('fs')
fs.writeFileSync("./File/output.txt" , "Content writing using writeFilesync.Hello!");


const http = require('http');
const fs = require('fs')
const server = http.createServer((req , res) => {
    console.log("request recieved");

    if(req.url === '/'){
        res.end("Homepage");
    }
    else if(req.url === '/about'){
        res.end("Aboutpage")
    }
    else{
        res.end("404 page not found")
    }
});

const PORT = 5000;
server.listen(PORT , () => {
    console.log(`server running at http://localhost:${PORT}`);
})