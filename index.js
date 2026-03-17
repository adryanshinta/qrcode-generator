import inquirer from 'inquirer';
import qr from "qr-image";

inquirer
    .prompt([
        //buat objek kemudian liat dokumentasi
        {
            type: "input",
            name: "url",
            message: "Input your URL here: "
        }
    ])
    .then((answers) => {
        //buat variabel untuk tampung input user
        const url = answers.url;
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // Something else went wrong
        }
    });