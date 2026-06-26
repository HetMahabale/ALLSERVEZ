import express from "express";
import Service from "../models/servicesSchema.js";

const router = express.Router();

router.get("/services/:category", async (req, res) => {
    console.log("🔥 CATEGORY ROUTE HIT");

    const { category } = req.params;

    const services = await Service.find({ category });

    res.render("listings/services-page", {
        services,
        category
    });
});

export default router;