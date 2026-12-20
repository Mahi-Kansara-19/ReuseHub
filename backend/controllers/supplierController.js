const mongoose = require("mongoose");
const User = require("../models/User");

// @desc    Get all suppliers
// @route   GET /api/suppliers
// @access  Public
const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await User.find({ accountType: "supplier" }).select(
      "-password -resetPasswordToken -resetPasswordExpires"
    );
    res.json(suppliers);
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    res.status(500).json({ message: "Server error fetching suppliers" });
  }
};

// @desc    Get supplier by ID
// @route   GET /api/suppliers/:id
// @access  Public
const getSupplierById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid supplier ID" });
    }

    const supplier = await User.findOne({
      _id: id,
      accountType: "supplier",
    }).select("-password -resetPasswordToken -resetPasswordExpires");

    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.json(supplier);
  } catch (error) {
    console.error("Error fetching supplier by ID:", error);
    res.status(500).json({ message: "Server error fetching supplier" });
  }
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
};
