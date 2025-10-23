const express = require("express");
const {
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsList,
} = require("../controllers/productController");

const router = express.Router();

router.route("/get-product/:id").get(getProduct);

router.route("/add-new-product/").post(createProduct);

router.route("/update-product/").put(updateProduct);

router.route("/delete-product/:id").delete(deleteProduct);

router.route("/get-products-list/").get(getProductsList);

// router.route("/get-all-Products").get((req, res) => {
//   res.status(200).json({ message: "Get all Products" });
// });

module.exports = router;
