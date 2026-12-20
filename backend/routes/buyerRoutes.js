const express = require("express");
const { getAllBuyers, getBuyerById } = require("../controllers/buyerController");

const router = express.Router();

router.get("/", getAllBuyers);
router.get("/:id", getBuyerById);

module.exports = router;
