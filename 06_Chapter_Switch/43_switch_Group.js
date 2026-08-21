let browser = "Opera";

switch (browser) {
    case "Chrome":
    case "Edge":
    case "Opera":
    case "Brave":  //multipe cases are grouped together
        console.log("You are using a Chromium-based(Project) browser.");
        break;
    case "Firefox":
        console.log("You are using a Firefox browser.");
        break;
    case "Safari":
        console.log("You are using a Safari browser.");
        break;
    default:
        console.log("Unknown browser - Manual Testing needed.");
}