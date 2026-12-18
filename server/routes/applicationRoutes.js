const router = require("express").Router();
const c = require("../controllers/applicationController");
const { createRules, updateRules, idRule, handleValidation } = require("../middleware/validate");

router.get("/", c.getApplications);
router.get("/stats", c.getStats); // must be before "/:id"
router.post("/", createRules, handleValidation, c.createApplication);
router.get("/:id", idRule, handleValidation, c.getApplication);
router.put("/:id", idRule, updateRules, handleValidation, c.updateApplication);
router.delete("/:id", idRule, handleValidation, c.deleteApplication);

module.exports = router;
