const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the home page");
});

app.get("/contact-us", (req, res) => {
  res.send("Contact us");
});

app.get("/about", (req, res) => {
  res.send("about us");
});

app.listen(3000, () =>
  console.log("server is running on http://localhost:3000"),
);
