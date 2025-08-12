require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const petRouter = require("./Routes/PetRoute");
const adoptFormRouter = require("./Routes/AdoptFormRoute");
const adminRouter = require("./Routes/AdminRoute"); // Import the admin router
const cors = require("cors");
const path = require("path");
const bodyParser = require('body-parser');


const app = express(); // Initialize app before using it

app.use(cors());

app.use("/images", express.static(path.join(__dirname, "images")));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(petRouter);
app.use("/form", adoptFormRouter);
app.use("/admin", adminRouter); // Use the admin router

mongoose
  .connect("mongodb://localhost:27017")
  .then(() => {
    console.log("Connected to DB");
    const PORT = 4000;
    app.listen(PORT, () => {
      console.log(`Listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });
const AdoptionRequest = require("./Model/AdoptFromModel");

app.use(bodyParser.json());

app.post("/adopt", async (req, res) => {
  const { name, email, phone, message, petId } = req.body;

  const newRequest = new AdoptionRequest({
    name,
    email,
    phone,
    message,
    petId,
  });

  try {
    await newRequest.save();
    res.status(201).send("Adoption request submitted successfully");
  } catch (error) {
    console.error("Error saving adoption request:", error);
    res.status(500).send("Error submitting adoption request");
  }
});
