const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const generalRoutes = require("./routes/general");
const userRoutes = require("./routes/users");

const app = express();
app.use(bodyParser.json());
app.use(cors());

app.use("/", generalRoutes);
app.use("/", userRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
