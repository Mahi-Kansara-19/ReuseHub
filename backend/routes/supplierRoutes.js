const express = require("express");
const {
  getAllSuppliers,
  getSupplierById,
} = require("../controllers/supplierController");

const router = express.Router();

router.get("/", getAllSuppliers);
router.get("/:id", getSupplierById);

module.exports = router;
