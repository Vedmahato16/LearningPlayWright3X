//ReadOnly - It make sure a variable is assigned once and cannot be changed later
//Private - it tells that the variable is only available for the particular class
//Readonly behaves same like 'const'

interface Point{
    readonly x:number,
    readonly y:number
}

const point : Point = {
    x : 10,
    y : 20
}

//point.x = 30; cannot assign x to a value as its  read-only