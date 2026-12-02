const {report} = require('./os.js');

const {readFile} = require('fs');
const {patient} = require('./patients.js')
const getText = (path) => {
    return new Promise((resolve, reject) => {
       readFile(path, 'utf8', (err, data) => {
         if(err){
           console.log(err);
           reject(err);
        
         } else {
            resolve(data);
         }
    });
})
}


getText('./content/first.txt')
.then(result => console.log(result))
.catch(err => console.log(err));


const start = async () => {
    try {
        const first = await getText('./content/first.txt');
        const second = await getText('./content/second.txt');
        console.log(first);
        console.log(second);
    } catch (err) {
        console.log(err);
    }
};

start();

const arr = [12,7,9,21];
const total = arr.reduce((acc, n) => acc + n, 0);
const av = total/arr.length
console.log(av);




const greet = require('./greet.js');
const {patients} = require('./patients.js');


const greetPatient = (patients) => {
    for (const p of patients) {
        greet(p);
    }
};
greetPatient(patients);


const systemReport = report();
