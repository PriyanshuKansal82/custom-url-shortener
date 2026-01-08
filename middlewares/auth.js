// const { getUser } = require("../service/auth");

// function checkForAuthentication(req, res, next) {
//   const authHeader = req.headers?.authorization;
//   req.user = null;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return next();
//   }

//   const token = authHeader.split("Bearer ")[1];
//   const user = getUser(token);

//   if (user) {
//     req.user = user;
//   }

//   next();
// }
// function restrictTo(roles=[])
// {
//   return function(req,res,next)
//   {
//     if(!req.user) return res.redirect("/login");
//     if(!roles.includes(req.user.role)) return res.end("Unauthorized");
//     return next();
//   }
// }
// module.exports = {
//   checkForAuthentication,restrictTo
// };


// async function restrictToLoggedInUserOnly(req, res, next) {
//   // const userUID = req.cookies?.uid;
//      const userUID = req.headers?.['authorization'];
//   if (!userUID) return res.redirect('/login');
//   const token = userUID.split('Bearer ')[1]; // "Bearer [9878jerhfkjr]"
//   const user = getUser(token);
//   if (!user) return res.redirect('/login');

//   req.user = user;
//   next();
// }

// async function checkAuthentication(req, res, next) {
//   const userUID = req.headers?.['authorization'];
//   const token = userUID.split('Bearer ')[1]; // "Bearer [9878jerhfkjr]"
//   const user = getUser(token);
//   req.user = user;
//   next();
// }

// module.exports = {
//   // restrictToLoggedInUserOnly, 
//   // checkAuthentication,
//   checkForAuthentication
// };
const {getUser} = require("../service/auth");

function checkForAuthentication(req, res, next) {
  const tokenCookie = req.cookies?.token;
  if (!tokenCookie) {
    return next();
  }
  req.user = getUser(tokenCookie);
  return next();
}

// function restrictTo(roles) {
//   return function (req, res, next) {
//     if (!req.user) return res.redirect("/login");
//     if (!roles.includes(req.user.role)) return res.end("Unauthorized!");

//     return next();
//   };
// }
function restrictTo(roles=[])
{
  return function(req,res,next)
  {
    if(!req.user) return res.redirect("/login");
    if(!roles.includes(req.user.role)) return res.end("Unauthorized");
    return next();
  }
}
module.exports = {checkForAuthentication, restrictTo};
