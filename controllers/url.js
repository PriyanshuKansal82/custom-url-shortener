const shortid = require("shortid");
const URL = require("../models/url");

async function handelGenerateNewShortURL(req, res) {
  const body = req.body;

  if (!body.url) {
    return res.status(400).json({ error: "url is required" });
  }

  const shortID = shortid();

  await URL.create({
    shortId: shortID,
    redirectURL: body.url,
    visitedHistory: [],
    createdBy:req.user._id,
  });
  const allUrls = await URL.find({});
  return res.render("home", {
    id: shortID,
    urls: allUrls,
  });
}
async function handelGetAnalytics(req,res)
{
  const shortId = req.params.shortId;
  const result = await URL.findOne({shortId});
  return res.json({
    totalClicks : result.visitHistory.length,
    analytics:result.visitHistory
  })
}
module.exports = { handelGenerateNewShortURL,handelGetAnalytics };
