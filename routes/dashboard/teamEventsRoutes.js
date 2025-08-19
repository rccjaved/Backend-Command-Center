// routes/dashboard/teamEventsRoutes.js
const router = require('express').Router();
const auth = require('../../middlewares/authDashboardMiddleware');
const ctrl = require('../../controllers/dashboard/teamEventsController');

router.get('/team-metrics', auth, ctrl.get_metrics);
router.put('/team-metrics', auth, ctrl.update_metrics);



module.exports = router;
