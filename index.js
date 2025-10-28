require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.PORT;
app.use(express.json());

const DBConnection = require("./config/DBConnection");
DBConnection();

const contact = require("./routes/contact");
app.use("/contact", contact);

const post = require("./routes/post");
app.use("/post", post);

const product = require("./routes/product");
app.use("/product", product);

const blog = require("./routes/blog");
app.use("/blog", blog);

const user = require("./routes/user");
app.use("/user", user);

app.get("/", (req, res) => {
  res.send("GET");
});

app.listen(port, () => {
  console.log(`${port}`);
});
