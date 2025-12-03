const express = require("express");
const router = express.Router();
const tattooCtrl = require("../controllers/tattoo.controller");

router.get("/", tattooCtrl.getTattoos);
router.post("/", tattooCtrl.createTattoo);

module.exports = router;
