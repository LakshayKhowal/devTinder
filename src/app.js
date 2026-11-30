const express = require("express");

const app = express();

app.use("/", (req, res) => {
  res.send("Namaste from dashboard");
});

app.use("/test", (req, res) => {
  res.send("Hello from the server");
});

app.use("/hello", (req, res) => {
  res.send("Hello hello hello");
});

app.listen(4000, () => {
  console.log("Server is listening on port 4000......");
});
