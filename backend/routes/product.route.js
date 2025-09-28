import { Router } from "express";
import { createProduct, deletedProduct, getProducts, updateProduct } from "../controllers/product.controller.js";

const route = Router()

route.get('/', getProducts)
route.post('/', createProduct)
route.put('/:id', updateProduct)
route.delete('/:id', deletedProduct)

export default route