// middleware/requestLogger.js: my own logger
// Prints one line for every request, for example:  GET /cart 200 14 ms
function requestLogger(req, res, next) {
  const start = Date.now();

  // "finish" runs after the response was sent, so the status code and the time are known
  res.on("finish", function () {
    const time = Date.now() - start;
    console.log(req.method + " " + req.originalUrl + " " + res.statusCode + " " + time + " ms");
  });

  next();
}

module.exports = requestLogger;
