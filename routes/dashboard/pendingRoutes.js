// routes/dashboard/pending.js  (example)
const pendingEventsController = require('../../controllers/dashboard/pendingEventsController');
const authDashboardMiddleware = require('../../middlewares/authDashboardMiddleware');
const router = require('express').Router()

router.get('/pending-report', authDashboardMiddleware, pendingEventsController.get_pending_report);

// routes/dashboard/pendingRoutes.js
router.put('/pending-report', authDashboardMiddleware, pendingEventsController.update_pending_report);


module.exports = router;
