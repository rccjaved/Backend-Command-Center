const casesController = require('../../controllers/dashboard/casesController')
const authDashboardMiddleware = require('../../middlewares/authDashboardMiddleware')
const router = require('express').Router()


router.get('/cases-get', authDashboardMiddleware, casesController.get_cases)
router.post("/create", authDashboardMiddleware, casesController.create_case);
router.get('/:id', authDashboardMiddleware, casesController.get_cases_by_id);
router.put('/cases/:id', authDashboardMiddleware, casesController.update_case);



module.exports = router
