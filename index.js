import inquirer from 'inquirer';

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
        console.log(answers);
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // Something else went wrong
        }
    });