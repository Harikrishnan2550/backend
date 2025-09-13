import express from "express";
import { GetCategory, AddCategory } from "../Controllers/Category_Controller.js";

const Category_Routes = express.Router();

Category_Routes.get("/categories", GetCategory);
Category_Routes.post("/categories", AddCategory);

export default Category_Routes;
