const {readFileSync} = require('fs');

console.log('Started a first task');

//check the file path
const readFile = (path, encoding, callback) => {
    const data = readFileSync(path, encoding);
    callback(null, data);
};

readFile('./content/first.txt', 'utf8', (err, result) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(result);
    console.log('Completed first task');
});
console.log('Starting next task');