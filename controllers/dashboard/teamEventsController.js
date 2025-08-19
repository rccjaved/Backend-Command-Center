// controllers/dashboard/teamEventsController.js
const { CasesTeamMetrics } = require('../../models');
const { responseReturn } = require('../../utils/response');
const { Op } = require('sequelize');


class TeamEventsController {

  async get_metrics(req, res) {
    try {
      const payload = await CasesTeamMetrics.getApiResponse();
      // payload contains totalTeams, recoveryCount, monthlyRecovery, etc.
      return responseReturn(res, 200, payload);
    } catch (err) {
      console.error('🔥 [teamEventsController.get_metrics] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }


  // controllers/dashboard/teamEventsController.js (add inside the controller class)
  async update_metrics(req, res) {
    try {
      console.log('[update_metrics] body:', JSON.stringify(req.body).slice(0,1000));

      const payload = req.body || {};

      const normalizeMonthly = (v) => {
        if (!v) return [];
        if (typeof v === 'string') {
          try { v = JSON.parse(v); } catch { return []; }
        }
        if (!Array.isArray(v)) return [];
        return v
          .map(x => ({ month: Number(x.month || 0), count: Number(x.count || 0) }))
          .filter(x => x.month >= 1 && x.month <= 12);
      };

      const data = {
        totalTeams: Number(payload.totalTeams ?? 0),

        recoveryCount: Number(payload.recoveryCount ?? 0),
        recoveryPct: Number(payload.recoveryPct ?? 0),
        recoveryChange: Number(payload.recoveryChange ?? 0),
        monthlyRecovery: normalizeMonthly(payload.monthlyRecovery),

        reworkCount: Number(payload.reworkCount ?? 0),
        reworkPct: Number(payload.reworkPct ?? 0),
        reworkChange: Number(payload.reworkChange ?? 0),
        monthlyRework: normalizeMonthly(payload.monthlyRework),

        rejectionCount: Number(payload.rejectionCount ?? 0),
        rejectionPct: Number(payload.rejectionPct ?? 0),
        rejectionChange: Number(payload.rejectionChange ?? 0),
        monthlyRejection: normalizeMonthly(payload.monthlyRejection),
      };

      // find the single row (your table is used as singleton)
      let row = await CasesTeamMetrics.findOne();

      if (row) {
        // IMPORTANT: use **model attribute names** (camelCase), not DB column names
        await row.update({
          totalTeams: data.totalTeams,

          recoveryCount: data.recoveryCount,
          recoveryPct: data.recoveryPct,
          recoveryChange: data.recoveryChange,
          monthlyRecovery: data.monthlyRecovery,

          reworkCount: data.reworkCount,
          reworkPct: data.reworkPct,
          reworkChange: data.reworkChange,
          monthlyRework: data.monthlyRework,

          rejectionCount: data.rejectionCount,
          rejectionPct: data.rejectionPct,
          rejectionChange: data.rejectionChange,
          monthlyRejection: data.monthlyRejection
        });
      } else {
        await CasesTeamMetrics.create({
          totalTeams: data.totalTeams,

          recoveryCount: data.recoveryCount,
          recoveryPct: data.recoveryPct,
          recoveryChange: data.recoveryChange,
          monthlyRecovery: data.monthlyRecovery,

          reworkCount: data.reworkCount,
          reworkPct: data.reworkPct,
          reworkChange: data.reworkChange,
          monthlyRework: data.monthlyRework,

          rejectionCount: data.rejectionCount,
          rejectionPct: data.rejectionPct,
          rejectionChange: data.rejectionChange,
          monthlyRejection: data.monthlyRejection
        });
      }

      const updated = await CasesTeamMetrics.getApiResponse();
      console.log('[update_metrics] updated payload ok');
      return responseReturn(res, 200, updated);
    } catch (err) {
      console.error('🔥 [teamEventsController.update_metrics] error:', err.stack || err);
      return responseReturn(res, 500, { error: 'Server error' });
    }
  }

}

module.exports = new TeamEventsController();
