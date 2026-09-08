function buildEndpoint(base:string, path:string):string{
    return base + path;
}

function isSuccessCode(code: number):boolean{
    return code >=200 && code <300;
}

function logTestSetup(step:string):void{
    console.log("[Step]"+ step);
}

console.log(buildEndpoint("https://api.com", "/user"));
console.log("200 is success:" , isSuccessCode(202));
console.log("404 is error:" , isSuccessCode(404));
logTestSetup("Navigate to login page");
