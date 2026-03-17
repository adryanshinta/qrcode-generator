import inquirer from 'inquirer';
import qr from "qr-image";
import fs from "fs";

inquirer
    .prompt([
        //buat object kemudian liat dokumentasi
        {
            type: "input",
            name: "url",
            message: "Input your URL here: "
        }
    ])
    .then((answers) => {
        //buat variable untuk tampung input user - inquirer
        const url = answers.url;

        //qr-image
        var qr_png = qr.image(url);
        qr_png.pipe(fs.createWriteStream("qr-generated.png"));

        //untuk melihat log url yang sudah di generate
        fs.writeFile('log.txt', url, (err) => {
            if (err) throw err;
            console.log('The file has been saved!');
        });
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // Something else went wrong
        }
    });