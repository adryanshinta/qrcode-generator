import inquirer from 'inquirer';
import qr from "qr-image";
import fs from "fs";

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

        //eksekusi 
        var qr_png = qr.image(url);
        qr_png.pipe(fs.createWriteStream("qr-generated.png"));
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // Something else went wrong
        }
    });