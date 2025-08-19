const { CasesRejectedResponse } = require("../../models");
const { responseReturn } = require("../../utils/response");
const moment = require("moment");

class RejectionsController {
  // List every rejection, joined with its case and reason

  listAllCaseRejections = async (req, res) => {
    try {
      const payload = await CasesRejectedResponse.getApiResponse();
      console.log('[listAllCaseRejections] payload:', payload);
      return responseReturn(res, 200, payload);
    } catch (err) {
      console.error('🔥 [rejectionsController.listAllCaseRejections]', err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  };





  // controllers/dashboard/rejectionsController.js (add)
  async updateCaseRejections(req, res) {
    try {
      const { totalRejected, breakdown } = req.body || {};

      // validate basic shape
      const newBreakdown = Array.isArray(breakdown) ? breakdown.map(b => ({
        category: String(b.category || ''),
        count: Number(b.count || 0),
        pct: Number(b.pct || 0)
      })) : [];

      const newTotal = Number(totalRejected ?? newBreakdown.reduce((s, x) => s + (Number(x.count||0)), 0));

      let row = await CasesRejectedResponse.findOne();
      if (row) {
        await row.update({
          totalRejected: newTotal,
          breakdown: newBreakdown
        });
      } else {
        await CasesRejectedResponse.create({
          totalRejected: newTotal,
          breakdown: newBreakdown
        });
      }

      const payload = await CasesRejectedResponse.getApiResponse();
      return responseReturn(res, 200, payload);
    } catch (err) {
      console.error('🔥 [rejectionsController.updateCaseRejections] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }






}

module.exports = new RejectionsController();
