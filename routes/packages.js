const express = require("express");
const router = express.Router();
const { getPackages, createPackage, deletePackage } = require("../controllers/packagesController");

// GET all packages
router.get("/", getPackages);

// POST a new package
router.post("/", createPackage);

// DELETE a package by ID
router.delete("/:id", deletePackage);

module.exports = router;
