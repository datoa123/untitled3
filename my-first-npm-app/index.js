const boxen = require('boxen').default;

const name = "dato mchedlishvili";

const output = boxen(name, {
    padding: 1,
    borderColor: 'blue',
    borderStyle: "single"
});

console.log(output);