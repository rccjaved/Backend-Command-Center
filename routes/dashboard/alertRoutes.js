const alertsController = require('../../controllers/dashboard/alertsController')
const authDashboardMiddleware = require('../../middlewares/authDashboardMiddleware')
const router = require('express').Router()


router.get('/alerts-get', authDashboardMiddleware, alertsController.get_alerts)
router.put('/alerts-update', authDashboardMiddleware, alertsController.update_aggregate);



module.exports = router
