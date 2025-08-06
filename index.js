const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userModel = require("./models/users");

const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT; //|| 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log(error));

// mongoose
//   .connect(
//     "mongodb+srv://nazihjr:On3wEzqFHIdIrxrF2024@cluster0.0m4ybmb.mongodb.net/"
//   )
//   .then(() => console.log("MongoDB connected"))
//   .catch((error) => console.log(error));

app.get("/getUsers", (req, res) => {
  userModel
    .find()
    .then((users) => res.json(users))
    .catch((error) => res.status(400).json({ message: error.message }));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
