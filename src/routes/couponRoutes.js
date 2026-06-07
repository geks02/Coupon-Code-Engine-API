const express = require("express");
const couponController = require("../controllers/couponController");
const router = express.Router();

router.post("/", couponController.createCoupon);
router.get("/", couponController.getAllCoupons);
router.post("/apply", couponController.applyCoupon);
router.patch("/:code/disable", couponController.disableCoupon);

module.exports = router;
