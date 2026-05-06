require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require('cors');
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const createError = require("http-errors");

// Middlewares
const tenantResolver = require("./middleware/tenantResolver");

// Routes
const indexRouter = require("./routes/indexv1.js");

const app = express();

app.use(cors());
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// View engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// IMPORTANT: Tenant Resolver must be before routes
app.use(tenantResolver);

// API Routes
app.use("/v1/api", indexRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
    next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
    res.status(err.status || 500);
    res.json({
        status: "Error",
        message: err.message,
        error: req.app.get("env") === "development" ? err : {}
    });
});

module.exports = app;
