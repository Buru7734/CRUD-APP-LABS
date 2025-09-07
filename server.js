const express = require("express");
const db = require("./db/connections.js");
const Quote = require("./models/quotes.js");
const app = express();
const methodOverride = require("method-override");
const morgan = require("morgan");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(morgan("dev"));

app.get("/quotes/new", (req, res) => {
  res.render("quotes.ejs");
});

app.get("/quotes/:id", async (req, res) => {
  const quote = await Quote.findById(req.params.id);
  res.render("new.ejs", { quote });
});

app.get("/quotes", async (req, res) => {
  const allQuotes = await Quote.find();
  res.render("show.ejs", { allQuotes });
});

app.put("/quotes/:quotesId", async (req, res) => {
  const quote = await Quote.findByIdAndUpdate(req.params.quotesId, req.body);
  res.redirect("/quotes");
});

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/quotes", async (req, res) => {
  try {
    await Quote.create(req.body);
    res.redirect("/quotes");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving route");
  }
});

app.delete("/quotes/:quoteId", async (req, res) => {
  await Quote.findByIdAndDelete(req.params.quoteId);
  res.redirect("/quotes");
});

app.get("/quotes/:quotesId/edit", async (req, res) => {
  const quote = await Quote.findById(req.params.quotesId);
  res.render("edit.ejs", { quote });
});

db.on("connected", () => {
  console.log("Connected to Mongo");

  app.listen(3000, () => {
    console.log("Listening on port 3000");
  });
});
