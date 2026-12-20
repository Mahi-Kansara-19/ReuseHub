const mongoose = require("mongoose");
const User = require("../models/User");

// @desc    Get all buyers
// @route   GET /api/buyers
// @access  Public
const getAllBuyers = async (req, res) => {
  try {
    const buyers = await User.find({ accountType: "buyer" }).select(
      "-password -resetPasswordToken -resetPasswordExpires"
    );
    res.json(buyers);
  } catch (error) {
    console.error("Error fetching buyers:", error);
    res.status(500).json({ message: "Server error fetching buyers" });
  }
};

// @desc    Get buyer by ID
// @route   GET /api/buyers/:id
// @access  Public
const getBuyerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid buyer ID" });
    }

    const buyer = await User.findOne({
      _id: id,
      accountType: "buyer",
    }).select("-password -resetPasswordToken -resetPasswordExpires");

    if (!buyer) {
      return res.status(404).json({ message: "Buyer not found" });
    }

    res.json(buyer);
  } catch (error) {
    console.error("Error fetching buyer by ID:", error);
    res.status(500).json({ message: "Server error fetching buyer" });
  }
};

module.exports = {
  getAllBuyers,
  getBuyerById,
};
