const express = require("express");
const path = require("path");
const cookieParser = require('cookie-parser');
// const {restrictToLoggedInUserOnly , checkAuthentication} = require('./middlewares/auth');
const { checkForAuthentication, restrictTo } = require("./middlewares/auth");

const { connectTOMongoDB } = require("./connect");
const URL = require("./models/url");
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter")
const userRoute = require("./routes/user");
const app = express();
const PORT = 8001;
app.set("view engine" , "ejs");
app.set("views",path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(checkForAuthentication)
connectTOMongoDB("mongodb://127.0.0.1:27017/url")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  });

  app.use("/url",restrictTo(["NORMAL","ADMIN"]), urlRoute);
app.use("/user",userRoute);
app.use("/",staticRoute);
app.get("/url/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    }
  );

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  res.redirect(entry.redirectURL);
});

// Server
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
