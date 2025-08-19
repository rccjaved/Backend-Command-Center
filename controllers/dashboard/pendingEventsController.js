const { PendingReport } = require('../../models');
const { responseReturn } = require('../../utils/response');
const { Op } = require('sequelize');
const moment = require('moment');

class PendingEventsController {

  async get_pending_report(req, res) {
    try {
      const payload = await PendingReport.getApiResponse();
      return responseReturn(res, 200, payload);
    } catch (err) {
      console.error('🔥 [PendingEventsController.get_pending_report] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }


  // Add these methods to your controller
  get_event_by_id = async (req, res) => {
    try {
      const event = await PendingEvent.findByPk(req.params.id, {
        include: [{ model: Case, as: 'case' }]
      });
      if (!event) return responseReturn(res, 404, { error: "Event not found" });
      responseReturn(res, 200, event);
    } catch (error) {
      responseReturn(res, 500, { error: error.message });
    }
  }

  // controllers/dashboard/pendingEventsController.js (add method)
  async update_pending_report(req, res) {
    try {
      const payload = req.body || {};

      // basic validation
      if (typeof payload !== 'object') {
        return responseReturn(res, 400, { error: 'Invalid payload' });
      }

      // helper to sanitize monthly arrays into [{month, count}, ...]
      const sanitizeMonthly = (arr) => {
        if (!arr) return [];
        if (typeof arr === 'string') {
          try { arr = JSON.parse(arr); } catch { return []; }
        }
        if (!Array.isArray(arr)) return [];
        return arr.map(m => ({
          month: Number(m.month) || 0,
          count: Number(m.count) || 0
        })).filter(m => m.month >= 1 && m.month <= 12);
      };

      const dataToSave = {
        totalPending: Number(payload.totalPending ?? 0),
        firstTime: Number(payload.firstTime ?? 0),
        monthlyFirstTime: sanitizeMonthly(payload.monthlyFirstTime),
        repeat: Number(payload.repeat ?? 0),
        monthlyRepeat: sanitizeMonthly(payload.monthlyRepeat)
      };

      // find existing row (there's usually a single aggregated row)
      let row = await PendingReport.findOne();
      if (row) {
        await row.update({
          totalPending: dataToSave.totalPending,
          firstTime: dataToSave.firstTime,
          monthlyFirstTime: dataToSave.monthlyFirstTime,
          repeat: dataToSave.repeat,
          monthlyRepeat: dataToSave.monthlyRepeat
        });
      } else {
        await PendingReport.create({
          totalPending: dataToSave.totalPending,
          firstTime: dataToSave.firstTime,
          monthlyFirstTime: dataToSave.monthlyFirstTime,
          repeat: dataToSave.repeat,
          monthlyRepeat: dataToSave.monthlyRepeat
        });
      }

      const updated = await PendingReport.getApiResponse();
      return responseReturn(res, 200, updated);
    } catch (err) {
      console.error('🔥 [PendingEventsController.update_pending_report] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }

}

module.exports = new PendingEventsController();
