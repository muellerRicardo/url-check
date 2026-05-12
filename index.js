const url = document.getElementById('url');
const result = document.getElementById('result');

async function checkURL() {
    const currentText = url.value;

    // clear the result if text field is empty
    if (currentText.trim() === "") {
        result.innerText = "";
        return;
    }

    // define promise to check of the URL is valid
    const urlCheck = new Promise((resolve, reject) => {
        try {
            new URL(currentText);
            resolve("Valid");
        } catch (e) {
            reject("Invalid");
        }
    });

    // use promise
    try {
        await urlCheck;

        // split the url to get to the last part
        const splitStr = currentText.split('/');

        //check if folder or file
        // file: last part contains a '.'
        // folder: else
        if(splitStr.at(-1).includes('.')) {
            console.log('valid URL: File')
            result.innerText = "Valid URL: File";
        } else {
            console.log('valid URL: Folder');
            result.innerText = "Valid URL: Folder";
        }

    } catch (error) {
        console.log('invalid URL');
        result.innerText = "invalid URL";
    }
}

// variable to throttle the requests
let throttle;

url.addEventListener('input', () => {
    // reset timer on every keystroke
    clearTimeout(throttle);

    // run the check 500ms after the user stops typing
    throttle = setTimeout(checkURL, 500);
});

