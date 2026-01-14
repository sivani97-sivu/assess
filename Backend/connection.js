const mongoose = require("mongoose");

// MongoDB connection
mongoose
  .connect("mongodb+srv://ssivani687_db_user:Ly28qNEuCAeoJcsF@app.e8plrcu.mongodb.net/?appName=app")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
