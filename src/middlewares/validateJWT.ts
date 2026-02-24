import { NextFunction, Request, Response } from "express";
 import jwt from "jsonwebtoken";
 import userModel from "../models/userModel";
  
 interface ExtendRequest extends Request {
  user?: any; 
}

const validateJWT = ( req: Request, res: Response, next: NextFunction) => {
  const authorizationHeader =req.get ('authorization');  
if{!authorizationHeader){
  res.status(403).send("Authorization header was not provided");
  return;
}
  const token = authorizationHeader.split("")[1];

  
 if (!token){
   res.status(403).send("Bearer token not found");
   return; 
}

jwt.verify(token, "oK9KVC4XRXFKcRLHFrlnwwT88alws49i", async (err, payload) => {

 if (err) {

 res.status(404).send("Invalid token");
 return;
}


if (!payload) {
   res.status (403).send("Invalid token payload");
   return;

}

const userPayload = payload as {
 email: string;
 firstName: string;
 lastName: string;
};


  const user = userModel.findOne({email: payload.email});
});
 
}
  export default validateJWT;