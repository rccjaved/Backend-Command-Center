const router = require("express").Router();
const ctrl = require("../../controllers/dashboard/rejectionReasonsController");
const auth = require("../../middlewares/authDashboardMiddleware");

// GET /api/dashboard/rejections/reasons?page=&perPage=&search=
router.get("/list", auth, ctrl.list);

// GET /api/dashboard/rejections/reasons/:id
router.get("/:id", auth, ctrl.getOne);

// POST /api/dashboard/rejections/reasons
router.post("/", auth, ctrl.create);

// PUT /api/dashboard/rejections/reasons/:id
router.put("/:id", auth, ctrl.update);

// DELETE /api/dashboard/rejections/reasons/:id
router.delete("/:id", auth, ctrl.remove);

module.exports = router;
