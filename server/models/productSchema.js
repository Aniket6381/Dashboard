const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  productInfo: {
    productName: { type: String, required: true },
    productType: { type: String, required: true },
    productID: { type: String, required: true },
    productCategory: { type: String, required: true },
    productSubCategory: { type: String, required: true },
    productDesc: { type: String, required: true },
    sellPrice: { type: Number, required: true },
    purchasePrice: { type: Number, required: true },
    discountedPrice: { type: Number, required: true },
    discountPercent: { type: Number, required: true },
    stock: { type: Number, required: true },
    minStock: { type: Number, required: true },
    mfgDate: { type: String, required: true },
    expDate: { type: String, required: true },
  },
});

module.exports = mongoose.model("products", productSchema);
