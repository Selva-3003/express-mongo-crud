//Load Packages
const express = require("express");
const Joi = require('joi');
const mongoose = require("mongoose");
const cors = require("cors");

//Create Express App
const app = express();
app.use(express.json());
app.use(cors());

//Database Connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
  .then(() => console.log("BIT MongoDB Connected"))
  .catch(err => console.log("Connection Error: ", err));

//Model + Schema
const Course = mongoose.model("Course", new mongoose.Schema({ name: String, email: String }, { versionKey: false } ), "courses");

//GET - Read Route
app.get("/courses", async (_req, res) => {
  try {
    const course = await Course.find().sort({ name: 1 }).select('-__v').lean();
    res.json(course);
  }
  catch (e) {
    res.status(500).json({ error: e.error });
  }
});
//POST - Create Route
app.post("/courses", async (req, res) => {
  try {
    const course = await Course.create({
      name: req.body.name,
      email: req.body.email,
    });
    res.status(201).json(course);
  }
  catch (e) {
    res.status(400).json({ error: e.message })
  }
});

//PUT- Update Route 
app.put("/courses/:id", async (req, res) => {
    try {
        const updated = await Course.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                email: req.body.email
            },
            { new: true } // It returns the new updated value
        );
        if (!updated)
            return res.status(400).json({ error: "Not Found" });
        res.json(updated);
    }
    catch (e) {
        res.status(400).json({ error: e.message });
    }
});
//DELETE - Delete CRUD
app.delete("/courses/:id",async(req,res) => {
    try{
        const deleted = await Course.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(400).json({error: "Not Found"});
        res.json({ok: true});
    }
    catch(e){
        res.status(400).json({error: e.message});
    }
})

const port = process.env.PORT || 4000;
app.listen(4000, () => console.log(`Listening to PORT ${port}...`));
