const middleware = (req, res, next) => {
    console.log("Middleware is running");
    next();
}
module.exports = middleware;