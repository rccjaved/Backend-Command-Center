const commandcenterController = require('../controllers/API/commandcenterController')
const router = require('express').Router()


router.get('/get-cases', commandcenterController.get_cases)
router.get("/rejected-cases", commandcenterController.rejected_cases);

router.get("/team-workforce", commandcenterController.team_workforce);

router.get("/pending_events", commandcenterController.pending_events);

router.get("/current-requests",   commandcenterController.current_requests);

router.get("/alerts-summary",      commandcenterController.alerts_summary);

router.get('/regions-offices', commandcenterController.regions_offices);

router.get("/system-events", commandcenterController.system_events);


module.exports = router

