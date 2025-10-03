const cookieParser = require("cookie-parser");
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cookieParser());

app.get("/", (req, res) => {
  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash("test123", salt, (err, hash) => {
      console.log(hash);
    });
  });

  res.send("Hello World");
});

app.get("/checkPassword", (req, res) => {
  const passwordSentByUser = "test123";
  const storedHashInDb =
    "$2b$10$bqWIqc/VUApMqdHQf5JzLuztl314i/0aqXRgv6k.fBUFZjto7TZC6";

  bcrypt.compare(passwordSentByUser, storedHashInDb, (err, isMatch) => {
    if (err) throw err;
    if (isMatch) {
      res.send("Password is correct");
    } else {
      res.send("Password is incorrect");
    }
  });
});

app.get("/jwt", (req, res) => {
  let token = jwt.sign({ email: "adan@email.com" }, "secret");
  console.log(token);

  res.cookie("token", token);
  res.send("JWT created");
});

app.get("/verifyToken", (req, res) => {
  const token = req.cookies.token;
  jwt.verify(token, "secret", (err, decoded) => {
    if (err) throw err;
    res.send(decoded);
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
