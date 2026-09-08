//Default Export -> export one main thing
//Logger - logger is a file which will help you to write logs to capture

export default function logger(message){               //this is a default function exported
    console.log("[LOG}", message);                      //there should be only one default code in a file
}

export function logBetter(message){                     //exported normally
    console.log("--------------------")
    console.log("[Log]", message)
    console.log("--------------------")
}