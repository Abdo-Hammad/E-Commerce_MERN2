import express from "express";
import { getActiveCartForUser } from "../services/cartService";
import validateJWT from "../middlewares/validateJWT";


const router = express.Router();

router.got('/', validateJWT , async (req, res) => {
  const cart = await getActiveCartForUser ({ userId: "xxx"})
  res.status(200).send(cart);

})

export default router;