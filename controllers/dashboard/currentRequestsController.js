const { CurrentRequest } = require('../../models');
const { responseReturn } = require('../../utils/response');
const { Op } = require('sequelize');

class CurrentRequestsController {
  // GET /api/dashboard/current-requests
  listCurrent = async (req, res) => {
    try {
      // Use the model helper which already parses JSON & fills months
      const payload = await CurrentRequest.getApiResponse();
      return responseReturn(res, 200, payload);
    } catch (err) {
      console.error('🔥 [CurrentRequestsController.listCurrent] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }


  // controllers/currentRequestsController.js (add method)
  async updateCurrent(req, res) {
    try {
      const payload = req.body || {}; // { totalCurrent?, byLevel: [...] }

      // Basic validation
      if (!payload.byLevel || !Array.isArray(payload.byLevel)) {
        return responseReturn(res, 400, { error: 'byLevel array required' });
      }

      // Ensure numbers in monthly arrays
      const sanitizeByLevel = payload.byLevel.map(l => {
        const monthly = Array.isArray(l.monthly) ? l.monthly.map(m => ({
          month: Number(m.month) || 0,
          count: Number(m.count) || 0
        })) : [];
        return {
          level: Number(l.level || 0),
          count: Number(l.count || 0),
          monthly
        };
      });

      // Find existing row (there's usually one row storing aggregated current requests)
      let row = await CurrentRequest.findOne();
      if (row) {
        await row.update({
          totalCurrent: Number(payload.totalCurrent ?? row.totalCurrent),
          byLevel: sanitizeByLevel
        });
      } else {
        await CurrentRequest.create({
          totalCurrent: Number(payload.totalCurrent ?? 0),
          byLevel: sanitizeByLevel
        });
      }

      const updatedPayload = await CurrentRequest.getApiResponse();
      return responseReturn(res, 200, updatedPayload);
    } catch (err) {
      console.error('🔥 [CurrentRequestsController.updateCurrent] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }



}

module.exports = new CurrentRequestsController();
