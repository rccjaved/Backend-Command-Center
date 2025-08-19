const router = require('express').Router();
const auth = require('../../middlewares/authDashboardMiddleware');
const ctrl = require('../../controllers/dashboard/currentRequestsController');

// GET /api/dashboard/current/get_current_requests
router.get('/get_current_requests', auth, ctrl.listCurrent);
router.put('/update_current_requests', auth, ctrl.updateCurrent);


module.exports = router;
