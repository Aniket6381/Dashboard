const mongoose = require("mongoose");
const products = require("../models/productSchema.js");

const getProduct = (req, res) => {
  const productId = req.params.id;
  console.log("id => ", productId);

  products
    .findOne({ _id: productId })
    .then((productData) => {
      console.log(productData);
      res.status(200).json(productData);
    })
    .catch((error) => {
      console.log(error.message);
      res.status(500).json({ errorMsg: error.message });
    });
};

const createProduct = (req, res) => {
  console.log("The req body is :", req.body);
  let product = new products({
    _id: new mongoose.Types.ObjectId(),
    productInfo: {
      productName: req.body.productName,
      productType: req.body.productType,
      productID: req.body.productID,
      productCategory: req.body.productCategory,
      productSubCategory: req.body.productSubCategory,
      productDesc: req.body.productDesc,
      sellPrice: req.body.sellPrice,
      purchasePrice: req.body.purchasePrice,
      discountedPrice: req.body.discountedPrice,
      discountPercent: req.body.discountPercent,
      stock: req.body.stock,
      minStock: req.body.minStock,
      mfgDate: req.body.mfgDate,
      expDate: req.body.expDate,
    },
  });

  product
    .save()
    .then((dbProduct) => {
      console.log("Inserted value of product", dbProduct);
      res.status(200).json({ insertedProduct: dbProduct, success: true });
    })
    .catch((error) => {
      console.log("Something went wrong!", error.message);
      res.status(500).json({
        error: error,
        success: false,
      });
    });
};

const updateProduct = (req, res) => {
  console.log(req.body);
  console.log("update id => ", req.body._id);

  products
    .updateOne(
      {
        _id: req.body._id,
      },
      {
        $set: {
          "productInfo.productName": req.body.productName,
          "productInfo.productType": req.body.productType,
          "productInfo.productID": req.body.productID,
          "productInfo.productCategory": req.body.productCategory,
          "productInfo.productSubCategory": req.body.productSubCategory,
          "productInfo.productDesc": req.body.productDesc,
          "productInfo.sellPrice": req.body.sellPrice,
          "productInfo.purchasePrice": req.body.purchasePrice,
          "productInfo.discountedPrice": req.body.discountedPrice,
          "productInfo.discountPercent": req.body.discountPercent,
          "productInfo.stock": req.body.stock,
          "productInfo.minStock": req.body.minStock,
          "productInfo.mfgDate": req.body.mfgDate,
          "productInfo.expDate": req.body.expDate,
        },
      }
    )
    .then((updatedProduct) => {
      console.log("updated product", updatedProduct);
      res.status(200).json({ updatedProduct, success: true });
    })
    .catch((error) => {
      console.log(error);
      res.status(500).json({ errorMsg: error.message, success: false });
    });
};

const deleteProduct = (req, res) => {
  console.log("Delete req.params =>", req.params);

  products
    .deleteOne({ _id: req.params.id })
    .then((deletedproduct) => {
      res.status(200).json({ deletedproduct, success: true });
    })
    .catch((error) => {
      console.log(error);
      res.status(500).json({ errorMsg: error.message, success: false });
    });
};

const getProductsList = async (req, res) => {
  const allproduct = await products.find({});

  const page = req.query.page ? parseInt(req.query.page) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit) : 10;
  const productCategory = req.query.productCategory
    ? req.query.productCategory
    : null;
  const price = req.query.price ? req.query.price : null;
  const search = req.query.search ? req.query.search : null;

  const skip = (page - 1) * limit;
  const lastIndex = page * limit;

  const results = {};
  results.totalproducts = allproduct.length;
  results.pageCount = Math.ceil(allproduct.length / limit);
  results.result = allproduct.slice(skip, lastIndex);

  if (lastIndex < allproduct.length) {
    results.next = {
      page: page + 1,
    };
  }

  if (skip > 0) {
    results.prev = {
      page: page - 1,
    };
  }

  // let query1 = {};
  // let query2 = {};
  // let query3 = {};
  // if (req.query.city) {
  //   query1 = {
  //     "profile.city": req.query.city,
  //   };
  // }

  // if (req.query.role) {
  //   query2 = {
  //     "profile.role": req.query.role,
  //   };
  // }

  // if (req.query.dept) {
  //   query3 = {
  //     "profile.dept": req.query.dept,
  //   };
  // }

  // const filteredproductsForCity = await products.find(query1);
  // const filteredproductsForRole = await products.find(query2);
  // const filteredproductsForDept = await products.find(query3);

  const filters = {};
  if (productCategory) {
    filters["productInfo.productCategory"] = productCategory;
  }
  if (price) {
    filters["productInfo.discountedPrice"] = price;
  }

  if (search) {
    filters.$or = [
      { "productInfo.productName": { $regex: search, $options: "i" } },
      { "productInfo.productCategory": { $regex: search, $options: "i" } },
    ];
  }

  const mainQuery = filters;

  const filteredProducts = await products.find(mainQuery);
  // const foundproductsBySearch = products.find(filterBySearch);
  // const filteredproductsBySearch = foundproductsBySearch.filter(
  //   (product) => product.profile.name === search
  // );

  results.totalproductsFiltered = filteredProducts.length;

  const distinctProductCategories = await products.distinct(
    "productInfo.productCategory"
  );
  const distinctPrices = await products.distinct("productInfo.discountedPrice");

  results.productCategories = distinctProductCategories;
  results.prices = distinctPrices;
  results.filteredproducts = filteredProducts;
  // results.filteredproductsBySearch = filteredproductsBySearch;

  res.status(200).json(results);
  console.log(results);
};

module.exports = {
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsList,
};
