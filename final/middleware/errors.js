// middleware/errors.js: the last two middleware of the app

// no route matched the URL -> 404 page
function notFound(req, res) {
  res.status(404).render("error", {
    title: "Page not found | Scents n Stories",
    status: 404,
    heading: "Page not found",
    message: "Sorry, the page you are looking for does not exist."
  });
}

// Express knows this is an error handler because it has FOUR parameters
function errorHandler(err, req, res, next) {
  console.error(err);                 // the details stay on the server

  if (res.headersSent) {              // part of the page was already sent: let Express close it
    return next(err);
  }
  res.status(500).render("error", {
    title: "Something went wrong | Scents n Stories",
    status: 500,
    heading: "Something went wrong",
    message: "Sorry, something went wrong on our side. Please try again later."
  });
}

module.exports = { notFound, errorHandler };
