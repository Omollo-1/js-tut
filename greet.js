const patient = require('./patients.js');

const greet = (patient) => {
      console.log(`Hello ${patient.name} from ward ${patient.ward}.`);
}

module.exports = greet;
