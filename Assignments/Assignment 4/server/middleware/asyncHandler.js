// middleware/asyncHandler.js: wraps an async route.
// If anything inside throws (for example the database is down), the error is passed
// to the ONE error handler at the bottom of server.js, which answers with a 500.
// This way no route needs its own try/catch.

function asyncHandler(routeFunction) {
  return function (req, res, next) {
    Promise.resolve(routeFunction(req, res, next)).catch(next);
  };
}

module.exports = asyncHandler;