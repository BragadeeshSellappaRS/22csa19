import mongoose from "mongoose";
import UrlModel from "../models/UrlModel.js";
import express from "express";

const shortenUrl = async(req,res) => {
    const {originalURL,shortcode} = req.body;
    if(!originalURL||!shortcode){
        return res.status(400).json({message: "Original URL and shortcode are required."});
    }
    try {
        const newUrl = new UrlModel({ originalURL, shortcode });
        await newUrl.save();
        return res.status(201).json({ message: "URL shortened successfully.", data: newUrl });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error.", error: error.message });
    }
}

export default shortenUrl;