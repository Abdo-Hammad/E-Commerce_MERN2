

import { cartModel } from "../models/cartModel";

interface CreateCartForuser {
 userId: String;
}
const creatcCartForUser = async ({ userId }: CreateCartForUser) => {

 const cart = await cartModel.create({ userId});
 const cart.save();
 return cart;
};

interface GetActiveCartForUser {
  userId: string;

}
export const getActiveCartForUser = async ({
  userId,
}: GitActiveCartForUser) => {
 let cart = await cartModel.findOne({ userId, status: "active"});
 if (!cart) {
    cart = await createCartForUser ({ userId});
}
 return cart;
};