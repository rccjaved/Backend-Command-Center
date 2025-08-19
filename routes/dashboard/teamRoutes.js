const router = require("express").Router();
const auth = require("../../middlewares/authDashboardMiddleware");
const ctrl = require("../../controllers/dashboard/teamsController");

// List & Search
router.get('/get_teamss', auth, ctrl.getTeamss);

router.get("/",       auth, ctrl.listTeams);
// Create
router.post("/",      auth, ctrl.createTeam);
// Get one
router.get("/:id",    auth, ctrl.getTeamById);
// Update
router.put("/:id",    auth, ctrl.updateTeam);
// Delete
router.delete("/:id", auth, ctrl.deleteTeam);

module.exports = router;
