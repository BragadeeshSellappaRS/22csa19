import express from "express";
import UrlController from "../controller/UrlController.js";


const router = express.Router(); 


router.post("/shorten", UrlController.shortenUrl);

export default router;