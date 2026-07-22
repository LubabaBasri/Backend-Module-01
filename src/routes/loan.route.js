const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.send("Get all loans");
});

router.post("/", (req, res) => {
    res.send("Loan created successfully");
});

router.get("/:id", (req, res) => {
    res.send(`Get loan with ID: ${req.params.id}`);
});

router.put("/:id", (req, res) => {
    res.send(`Loan ${req.params.id} updated`);
});

router.delete("/:id", (req, res) => {
    res.send(`Loan ${req.params.id} deleted`);
});

module.exports = router;