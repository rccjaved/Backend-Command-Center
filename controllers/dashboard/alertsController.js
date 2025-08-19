// controllers/dashboard/alertsController.js
const { Alert, AlertSeverity } = require("../../models");
const { responseReturn } = require("../../utils/response");
const { Op } = require("sequelize");
const moment = require("moment");

class alertsController {
  get_alerts = async (req, res) => {
    try {
      // Alert.getApiResponse() returns: { totalAlerts, breakdown }
      const payload = await Alert.getApiResponse();
      return responseReturn(res, 200, payload);
    } catch (err) {
      console.error("❌ [alertsController.get_alerts] ERROR:", err.stack || err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // ── 2) Detail ────────────────────────────────────────────────────────────
  // controllers/dashboard/alertsController.js (add method)
  async update_aggregate(req, res) {
    try {
      const payload = req.body || {};
      // payload expected: { totalAlerts: number, breakdown: [ {title, message, severityName, count, time}, ... ] }

      console.log('[update_aggregate] body:', JSON.stringify(payload).slice(0,2000));

      // find the existing aggregate row
      let row = await Alert.findOne();

      if (row) {
        // Use model attribute names (breakdown is JSON field)
        await row.update({
          totalAlerts: Number(payload.totalAlerts ?? row.totalAlerts),
          breakdown: Array.isArray(payload.breakdown) ? payload.breakdown : row.breakdown
        });
      } else {
        await Alert.create({
          totalAlerts: Number(payload.totalAlerts ?? 0),
          breakdown: Array.isArray(payload.breakdown) ? payload.breakdown : []
        });
      }

      // return the fresh API-shaped object
      const response = await Alert.getApiResponse();
      return responseReturn(res, 200, response);
    } catch (err) {
      console.error('🔥 [alertsController.update_aggregate] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }



}

module.exports = new alertsController();
