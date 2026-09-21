function wrapResponse<T>(statusCode: number, data: T): {statusCode:number;   data: T;}{         //#
    return {statusCode: statusCode, data: data};
}

let UserResp = wrapResponse<string>(200, "Admin");
console.log(UserResp.data);

let flagResp = wrapResponse<boolean>(200, true );
console.log(flagResp)

//# This tells TypeScript the function returns an object with:
// a 'statusCode' of type number
// a 'data' property of the same type passed as T

//Example

type User = {
  id: number;
  name: string;
  email: string;
};

const userResponse = wrapResponse<User>(
  200,
  {
    id: 1,
    name: "Ved",
    email: "ved@gmail.com"
  }
);

console.log(userResponse);

