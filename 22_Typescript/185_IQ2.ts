let responseCode:number[] = [200, 303, 404, 501, 202, 600]

function getFailedCodes(codes: number[]) : number[]{
    return codes.filter(function(code:number):boolean{
        return code >=400;
    })
}

console.log("All codes", responseCode);
console.log("Failed Codes", getFailedCodes(responseCode))