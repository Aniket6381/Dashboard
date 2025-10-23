const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const express = require("express");

const app = express();

app.use(cors());

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json({ limit: "50mb" }));

const port = 5000;

app.listen(port, () => {
  console.log(`server running on port ${port}`);
});

app.get("/", (req, res) => {
  res.send("This is a Product Backend API");
});

app.use("/", require("./routes/productRoutes"));

const connectDb = async () => {
  try {
    const connect = await mongoose.connect(
      "mongodb+srv://anipawar000:product@productcluster.vft9yei.mongodb.net/?retryWrites=true&w=majority&appName=productcluster"
    );
    console.log(
      "MongoDB Connected Successfully",
      connect.connection.host,
      connect.connection.name
    );
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

connectDb();
