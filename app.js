const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
var moment = require("moment");
var methodOverride = require("method-override");
app.use(methodOverride("_method"));

// Auto refresh
// ------------------------------------------------------------------------------
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, "public"));

const connectLivereload = require("connect-livereload");
const Customer = require("./models/customerSchema");
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});
// ------------------------------------------------------------------------------

mongoose
  .connect(
    "mongodb+srv://seifamrmohsen2005_db_user:xJMBCC8bLTgkpwus@cluster0.31hsek6.mongodb.net/all_customers_db?retryWrites=true&w=majority"
  )
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });

// Get Requests
app.get("/", (req, res) => {
  Customer.find()
  .then((result) => {
    res.render("index", {arr: result, moment: moment });
  })
  .catch((err) => {
    console.log(err);
  });
});

app.get("/user/add.html", (req, res) => {
  res.render("user/add");
});

app.get("/edit/:id", (req, res) => {
  Customer.findById(req.params.id)
    .then((result) => {
      res.render("user/edit", { obj: result });
    })
    .catch((err) => {
      console.log(err);
    });
});

app.get("/user/:id", (req, res) => {
  Customer.findById(req.params.id)
    .then((result) => {
      res.render("user/view", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
})


// Post Requests
app.post("/user/add.html", (req, res) => {
  console.log(req.body);

  Customer.create(req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
});

app.post("/search/", (req, res) => {
  Customer.find({ firstName: req.body.searchText })
    .then((result) => {
      res.render("user/search", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
});

// Put Requests
app.put("/edit/:id", (req, res) => {
  Customer.updateOne({ _id: req.params.id }, req.body).then(() => {
    res.redirect("/");
  } ).catch((err) => {
    console.log(err);
  });
});

// Delete Requests
app.delete("/delete/:id", (req, res) => {
  Customer.deleteOne({ _id: req.params.id })
    .then((result) => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
});