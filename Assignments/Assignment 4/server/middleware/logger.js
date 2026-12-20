// middleware/logger.js: custom middleware.
// Prints one line for every request: method, url, status code and time taken.
function logger(req, res, next) {
  const start = Date.now();

  // "finish" fires when the response has been sent, so the status code is known
  res.on("finish", function () {
    console.log(req.method + " " + req.originalUrl + " -> " + res.statusCode + " (" + (Date.now() - start) + " ms)");
  });

  next();   // pass the request to the next middleware or route
}

module.exports = logger;