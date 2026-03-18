import validator from 'validator';
import chalk from 'chalk';

const email = "test@gmail.com";
const url = "wrong-link";
const phone = "555-123-456";

const isEmailValid = validator.isEmail(email);
const isUrlValid = validator.isURL(url);

console.log(
    isEmailValid
        ? chalk.green("Email is valid ✅")
        : chalk.red("Email is NOT valid ❌")
);

console.log(
    isUrlValid
        ? chalk.green("URL is valid ✅")
        : chalk.red("URL is NOT valid ❌")
);