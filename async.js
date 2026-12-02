const {readFile, writeFile} = require('fs')
console.log('start')


readFile("./content/first.txt", 'utf8', (err, result) => {
    if (err) {
        console.log(err)
        return
    }
    const first = result
    readFile("./content/second.txt", 'utf8', (err, result) => {
        if (err) {
            console.log(err)
            return
        }
        const second = result
        writeFile("./content/result-async.txt", `Here is the result: ${first}, ${second}`, (err, result) => {
            if (err) {
                console.log(err)
                return
            }
            console.log("Files written successfully!")
        })
    })
})

console.log('Done with this task');
console.log('starting the next one');


const http = require('http');

const server = http.createServer((req, res) => {
   if (req.url === '/') {
        res.end('Home Page');
   }
    if (req.url === '/about') {
       //BLOCKING CODE !!!
     for(let i = 0; 1 < 1000; i++ ) {
        for(let j = 0; j< 1000; j++) {
            console.log(`This is the ${i} and ${j}`);
        }
      }
    };



    
});

server.listen(5000, () => {
    console.log('Server is listening on port : 5000...');
    
});