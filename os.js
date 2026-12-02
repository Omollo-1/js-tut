
const os = require('os');

const toGB = (bytes) => Number((bytes / 1024 ** 3).toFixed(2));
const toMinutes = (seconds) => Math.round(seconds / 60);

const report = {
  osType: os.type(),
  release: os.release(),
  totalMemGB: toGB(os.totalmem()),
  freeMemGB: toGB(os.freemem()),
  uptimeMinutes: toMinutes(os.uptime()),
};

console.log(report);

const getSystemReport = () => {
  return report;
}
getSystemReport();

module.exports = getSystemReport;

