// controllers/dashboard/systemEventsController.js
const { MedicalCareUnit } = require("../../models");
const { responseReturn } = require("../../utils/response");
const { Op } = require("sequelize");
const moment = require("moment");

class SystemEventsController {
  listSystemEvents = async (req, res) => {
    try {
      const payload = await MedicalCareUnit.getApiResponse(); // { ascPercentage, breakdown }
      return responseReturn(res, 200, payload);
    } catch (err) {
      console.error('🔥 [SystemController.get_medical_care_unit] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  };


  // GET /api/dashboard/systems/system-events/:id
  async update_medicalcareunit(req, res) {
    try {
      const { ascPercentage, breakdown } = req.body || {};

      // sanitize ascPercentage
      const ascPct = (ascPercentage === undefined || ascPercentage === null) ? '0.0' : String(ascPercentage);

      // sanitize breakdown: ensure array of { category: string, pct: number }
      let bd = breakdown;
      if (typeof bd === 'string') {
        try { bd = JSON.parse(bd); } catch { bd = []; }
      }
      if (!Array.isArray(bd)) bd = [];

      const sanitized = bd.map(item => ({
        category: String(item.category || '').trim(),
        pct: Number(item.pct || 0)
      }));

      // find or create singleton row
      let row = await MedicalCareUnit.findOne();
      if (row) {
        await row.update({
          ascPercentage: ascPct,
          breakdown: sanitized
        });
      } else {
        await MedicalCareUnit.create({
          ascPercentage: ascPct,
          breakdown: sanitized
        });
      }

      // return updated API shaped payload
      const updated = await MedicalCareUnit.getApiResponse();
      return responseReturn(res, 200, updated);
    } catch (err) {
      console.error('🔥 [SystemController.update_medicalcareunit] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }


}

module.exports = new SystemEventsController();
