const express = require("express");
const dotenv = require("dotenv");
const connectDb = require("./config/db")
const hammyRoutes = require("./hammy");
const cors = require("cors");

dotenv.config();
const app = express()

app.use(express.json()); 
app.use(cors());
app.use("/api", hammyRoutes);

let port = process.env.PORT || 3000;
console.log(process.env.PORT);

app.listen(port, () => {
  console.log(`server is listing on port http://localhost:${port}`);
  connectDb(); 
});