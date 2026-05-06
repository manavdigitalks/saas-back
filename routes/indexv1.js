var express = require("express");
var router = express.Router();

router.use("/health", require("./health"));
router.use("/admin", require("./admin")); // Super Admin Routes
router.use("/auth", require("./auth"));   // Global Auth Login
// router.use("/notes", require("./notes")); // Tenant Notes (Next step)

module.exports = router;
