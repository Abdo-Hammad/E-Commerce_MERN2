
import userModel from "../models/userModel";
import bcrypt from 'bcrypt';
 import jwt from 'jsonwebtoken';


interface RegisterParams{
 firstName: string;
 lastName: string;
 email: string;
 password: string;

}


const hashedPassword = bcrypt.hash(password, 10)
export const register = async ({ firstName, lastName, email, password: hashedPassword }:RegisterParams) => {
  const findUser = await userModel.findOne({email})

 
if (findUser){
  return {error: { message: "User already exists!"}}
}   
  const newUser = new userModel ({ email, password, firstName, lastName })
  await newUser.save()

   return newUser;
}

  

interface LoginParams {
    email: string;
    password: string;
}

export const login = async ({ email, password }: LoginParams) => {
//   const findUser = await userModel.findOne({email})
  const passwordMatch = await bcrypt.compare(password, findUser.password);
   if(!findUser){
   return {data: generateJWT(findUser),  statusCode: 400 };
}
   return { error : { message: "Incorrect email or password!"}}
}

 const generateJWT = (data: any) => {
   return jwt.sign(data, 'oK9KVC4XRXFKcRLHFr1nwwT88akws49i')
 }



