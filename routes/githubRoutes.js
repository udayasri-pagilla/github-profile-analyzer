const express = require("express");

const router = express.Router();

const {
 analyzeProfile,
 fetchAllProfiles,
 fetchSingleProfile
}
=
require(
 "../controllers/githubController"
);
router.get(
 "/profiles",
 fetchAllProfiles
);

router.get(
 "/profiles/:username",
 fetchSingleProfile
);
router.post(
 "/analyze/:username",
 analyzeProfile
);

module.exports = router;