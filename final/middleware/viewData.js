// middleware/viewData.js: data that the header partial needs on every page.
// Everything in res.locals can be used directly in the EJS views.
function viewData(req, res, next) {
  const cart = req.session.cart || [];

  // total quantity: 2 of one product and 1 of another = 3
  res.locals.cartCount = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);

  // req.flash("success") returns the messages AND deletes them, so they are shown only once.
  // Only GET requests show a page, so a POST must not use the messages up.
  res.locals.flash = { success: [], error: [] };
  if (req.method === "GET") {
    res.locals.flash.success = req.flash("success");
    res.locals.flash.error = req.flash("error");
  }

  next();
}

module.exports = viewData;
