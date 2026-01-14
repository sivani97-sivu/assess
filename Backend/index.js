const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());

require("./connection");
const BlogModel = require("./model"); // your Mongoose model

// ------------------- ADD API -------------------
app.post("/add", async (req, res) => {
  try {
    console.log(req.body);
    const result = await BlogModel(req.body).save();
    res.send({ message: "Employee added", data: result });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error.message });
  }
});

// ------------------- GET API -------------------
app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error.message });
  }
});

// ------------------- UPDATE API -------------------
app.put("/update/:id", async (req, res) => {
  try {
    const updated = await BlogModel.findByIdAndUpdate(
      req.params.id,
      req.body,       // data to update
      { new: true }   // return updated document
    );
    if (!updated) return res.status(404).send({ message: "Employee not found" });
    res.send({ message: "Employee updated", data: updated });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error.message });
  }
});

// ------------------- DELETE API -------------------
app.delete("/delete/:id", async (req, res) => {
  try {
    const deleted = await BlogModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send({ message: "Employee not found" });
    res.send({ message: "Employee deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error.message });
  }
});

// ------------------- START SERVER -------------------
app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
