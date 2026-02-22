 

 import productModel from "../models/productModel";
 
 export const getAllproducts = async () => {
  return await productModel.find();
 };

export const seedInitialProducts = async () => {
  const products = [
    { title: "Product 1", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 2", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 3", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 4", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 5", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 6", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 7", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 8", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 9", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 10", image: "image1.jpg", price: 10, stock: 100 },
    { title: "Product 11", image: "image1.jpg", price: 10, stock: 100 },
];

const existingProducts = await getAllproducts();

 if(existingProducts.length == 0){
 await productModel.insertMany(products)
}
};
