import express from "express";
import mongoose from "mongoose";
import userRoute from "./routes/userRoute";
import productRoute from "./routes/productRoute";
 import carRoute from './routes/cartRoute';
import productService = require("./services/productService");

const app = express();
const port = 3001;

 app.use(express.json())

mongoose
  .connect("mongodb://localhost:27017/ecommerce")
  .then(() => console.log("Mongo connected!"))
  .catch((err) => console.log("Mongo connected!", err));

   seedInitialProducts();

  app.use('/user', userRoute)
   app.use("/product", productRoute)
   app.use("/cart", carRoute)

  app.listen(port, () => {
  console.log('server is running at: http://localhost:${port}')
})
function seedInitialProducts() {
  throw new Error("Function not implemented.");
}

