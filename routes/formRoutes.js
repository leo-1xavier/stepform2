// const express = require("express");
// const router = express.Router();
// const FormData = require("../models/FormData");

// // POST - Save form data
// router.post("/submit", async (req, res) => {
//     try {
//         const newEntry = new FormData(req.body);
//         await newEntry.save();
//         res.status(200).json({ message: "Form saved successfully!" });
//     } catch (err) {
//         res.status(500).json({ message: "Error saving form", error: err.message });
//     }
// });

// module.exports = router;
