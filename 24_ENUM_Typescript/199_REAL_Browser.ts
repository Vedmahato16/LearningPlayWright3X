enum Browser {              //define list of supported browsers
    Chrome = "Chrome",
    Firefox = "Firefox",
    Safari = "Safari",
    Edge = "Edge"
}

function launchBrowser (browser : Browser) : void {     //this fucntion takes one arguement which has datatype as Browser
    switch (browser) {
        case Browser.Chrome:
            console.log("Launching Chrome (Chrome v120)");
            break;
        case Browser.Edge:
            console.log("Launching Edge (v2)");
            break;
        case Browser.Firefox:
            console.log("Launching Firefox (v13)");
            break;
        case Browser.Safari:
            console.log("Launching Safari (v4)");
            break;
    }

}

//rather than writing just chrome, firfiox, safari, etc in ENUM we write it as Browser.Chrome, Browser.Firefox which is more readable, cleaner and safer.


launchBrowser(Browser.Chrome)
launchBrowser(Browser.Firefox)