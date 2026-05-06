var express = require("express");
var router = express.Router();

router.use("/health", require("./health"));
router.use("/admin", require("./admin")); // Super Admin Routes
router.use("/auth", require("./auth"));   // Global Auth Login
router.use("/users", require("./users"));  // Tenant Staff Mgmt
router.use("/notes", require("./notes")); // Tenant Notes CRUD

module.exports = router;
