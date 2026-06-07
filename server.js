const express = require("express");
const couponRoutes = require("./src/routes/couponRoutes");

const app = express();
const PORT = 3000;
app.use(express.json());

app.use("/coupons", couponRoutes);

app.get("/", (req, res) => {
  res.send("Prodjet Coupon API is running!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
