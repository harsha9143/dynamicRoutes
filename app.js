const express = require("express");

const app = express();

app.use((req, res, next) => {
  console.log("Middleware 1");
  next();
});

app.use("/welcome/:username", (req, res, next) => {
  let { username } = req.params;
  res.send(
    `<h1>Hello ${username}, welcome to page. your role is ${req.query.role}</h1>`
  );
});

const PORT = 4001;
app.listen(PORT, () => {
  console.log(`connection eshtablished successfully http://localhost:${PORT}`);
});
