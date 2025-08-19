const router = require("express").Router();
const auth = require("../../middlewares/authDashboardMiddleware");
const ctrl = require("../../controllers/dashboard/rejectionsController");

// GET all case rejections (with reason details)
router.get("/cases-rejections", auth, ctrl.listAllCaseRejections);
router.put('/cases-rejections', auth, ctrl.updateCaseRejections);

module.exports = router;
