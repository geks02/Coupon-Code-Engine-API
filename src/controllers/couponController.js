const { coupons, getNextId } = require("../data/couponData");

// Create Coupon
exports.createCoupon = (req, res) => {
  const { code, discountType, discountValue, minCartValue } = req.body;

  if (!code || !discountType || !discountValue || !minCartValue) {
    return res.status(400).json({ error: "Missing Required Field" });
  }

  const existingCoupon = coupons.find((c) => c.code === code);
  if (existingCoupon) {
    return res.status(400).json({ error: "Coupon Already Exists" });
  }

  const newCoupon = {
    id: getNextId(),
    code,
    discountType,
    discountValue,
    minCartValue,
    isActive: true,
  };
  coupons.push(newCoupon);

  return res.status(201).json({
    message: "Coupon Created Successfully",
    coupon: newCoupon,
  });
};

// Get All Coupons
exports.getAllCoupons = (req, res) => {
  return res.status(200).json(coupons);
};

// Apply Coupon
exports.applyCoupon = (req, res) => {
  const { code, cartValue } = req.body;
  if (!code || cartValue === undefined) {
    return res.status(400).json({
      error: "Code and Cart Value are Required",
    });
  }

  const coupon = coupons.find((c) => c.code === code);
  if (!coupon) {
    return res.status(404).json({
      error: "Coupon Not Found",
    });
  }
  if (!coupon.isActive) {
    return res.status(400).json({ error: "This Coupon is No Longer Active" });
  }
  if (cartValue < coupon.minCartValue) {
    return res.status(400).json({
      error: `Cart Value should be at least ₹ ${coupon.minCartValue}`,
    });
  }
  let discount = 0;
  if (coupon.discountType === "FLAT") {
    discount = coupon.discountValue;
  } else if (coupon.discountType === "PERCENTAGE") {
    discount = (cartValue * coupon.discountValue) / 100;
  } else {
    return res.status(400).json({ error: "Invalid Discount type Configured" });
  }
  let finalAmount = cartValue - discount;
  if (finalAmount < 0) {
    finalAmount = 0;
    discount = cartValue;
  }
  return res.status(200).json({
    cartValue,
    discount,
    finalAmount,
    message: "Coupon applied successfully",
  });
};

//Disable Coupon
exports.disableCoupon = (req, res) => {
  const { code } = req.params;
  const couponIndex = coupons.findIndex((c) => c.code === code);
  if (couponIndex === -1) {
    return res.status(404).json({ error: "Coupon Not Found" });
  }
  coupons[couponIndex].isActive = false;
  return res.status(200).json({ message: "Coupon disabled successfully" });
};
