// routes/dashboard/systemEventsRoutes.js
const router = require("express").Router();
const auth = require("../../middlewares/authDashboardMiddleware");
const ctrl = require("../../controllers/dashboard/systemEventsController");

// GET paginated system events
router.get("/medical-care-unit", auth, ctrl.listSystemEvents);

router.put('/medical-care-unit', auth, ctrl.update_medicalcareunit); 


module.exports = router;
