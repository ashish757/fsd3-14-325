import express from "express";
import {products} from "./data.js";

const app = express();

app.get("/api/products", (req, res) => {
    const {description, rating, ...rest} = products[0];

    const filterProducts = products.map(product => {
        const {description, rating, ...rest} = product;
        return rest;
    });
    
    // res.json(filterProducts);
    res.json({count: filterProducts.length, products: filterProducts});
});



app.get("/api/products/:id", (req, res) => {
    const {id} = req.params;
    const product = products.find(p => p.id === parseInt(id));
    if (!product) {
        return res.status(404).json({error: "Product not found"});
    }
    // const {description, rating, ...rest} = product;
    res.json(product);
});

app.listen(3333, () => {
    console.log("Server is running on port 3333");
})
