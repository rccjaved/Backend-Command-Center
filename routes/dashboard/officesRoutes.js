const officesController = require('../../controllers/dashboard/officesController')
const authDashboardMiddleware = require('../../middlewares/authDashboardMiddleware')
const router = require('express').Router()

// get list of offices for dropdown
router.get("/list", authDashboardMiddleware, officesController.listOffices);
// get list of regions for dropdown
router.get("/list-regions", authDashboardMiddleware, officesController.listRegions);
router.get("/get-offices", authDashboardMiddleware, officesController.getOffices);
router.post("/create-offices",      authDashboardMiddleware, officesController.createOffice);
router.get("/office-detail/:id",    authDashboardMiddleware, officesController.getOffice);
router.put("/office-update/:id",    authDashboardMiddleware, officesController.updateOffice);
router.delete("/office-delete/:id", authDashboardMiddleware, officesController.deleteOffice);


module.exports = router
