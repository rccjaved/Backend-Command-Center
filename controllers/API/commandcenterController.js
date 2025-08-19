// controllers/API/commandcenterController.js
const { responseReturn } = require("../../utils/response");
const { Cases, CasesRejectedResponse, CasesTeamMetrics, PendingReport, CurrentRequest, Alert, MedicalCareUnit } = require("../../models");
const { Op, fn, col, where, literal } = require("sequelize");

class commandcenterController {

    // GET CASES
    async get_cases(req, res) {
        try {
            // fetch only the columns we need (single row)
            const row = await Cases.findOne({
                attributes: [
                    'totalReviewed',
                    'rt10Count', 'rt10Pct', 'rt10Pct2',
                    'rt60Count', 'rt60Pct', 'rt60Pct2',
                    'monthly'
                ]
            });

            if (!row) {
                // return the same shape even if no row exists
                return res.status(200).json({
                    totalReviewed: 0,
                    kpis: {
                        rt10Count: 0,
                        rt10Pct: 0,
                        rt10Pct2: 0,
                        rt60Count: 0,
                        rt60Pct: 0,
                        rt60Pct2: 0
                    },
                    monthly: Array.from({ length: 12 }, (_, i) => ({ month: i + 1, count: 0 }))
                });
            }

            // monthly might be stored as JSON or a stringified JSON (MySQL)
            let monthly = row.monthly;
            if (!Array.isArray(monthly)) {
                try {
                    monthly = JSON.parse(monthly || '[]');
                } catch (err) {
                    monthly = [];
                }
            }

            // ensure monthly has 12 months (optional — keeps shape consistent)
            if (monthly.length !== 12) {
                // try to fill missing months with zeros while preserving provided counts
                const filled = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, count: 0 }));
                monthly.forEach(m => {
                    if (m && typeof m.month === 'number' && typeof m.count === 'number') {
                        const idx = m.month - 1;
                        if (idx >= 0 && idx < 12) filled[idx] = { month: m.month, count: m.count };
                    }
                });
                monthly = filled;
            }

            const response = {
                totalReviewed: Number(row.totalReviewed || 0),
                kpis: {
                    rt10Count: Number(row.rt10Count || 0),
                    rt10Pct: Number(row.rt10Pct || 0),
                    rt10Pct2: Number(row.rt10Pct2 || 0),
                    rt60Count: Number(row.rt60Count || 0),
                    rt60Pct: Number(row.rt60Pct || 0),
                    rt60Pct2: Number(row.rt60Pct2 || 0)
                },
                monthly
            };

            return res.status(200).json(response);
        } catch (err) {
            console.error('getCases error', err);
            return res.status(500).json({ error: 'Server error while fetching cases API' });
        }
    }//end of fucntion



    // Cases Rejection
    async rejected_cases(req, res) {
        try {
            const payload = await CasesRejectedResponse.getApiResponse();
            return res.status(200).json(payload);
        } catch (err) {
            console.error('getRejectedCases error', err);
            return res.status(500).json({ error: 'Server error while fetching rejected cases' });
        }
    }//end of fucntion


    // TeamWork API
    async team_workforce(req, res) {
        try {
            const payload = await CasesTeamMetrics.getApiResponse();
            return res.status(200).json(payload);
        } catch (err) {
            console.error('getCasesTeamMetrics error', err);
            return res.status(500).json({ error: 'Server error while fetching cases team metrics' });
        }
    }//end of function


    async pending_events(req, res) {
        try {
            const response = await PendingReport.getApiResponse();
            res.status(200).json(response);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }//end of function


    // controller (assuming in a controllers file)

    async current_requests(req, res) {
        try {
            const report = await CurrentRequest.getApiResponse();
            return res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }//end of function 


    async alerts_summary(req, res) {
        try {
            const report = await Alert.getApiResponse();
            return res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }//end of function 


    async regions_offices(req, res) {
        try {
            const regions = await Region.findAll({
                attributes: ['id', 'name', 'iso_code'],
                include: [{
                    model: Office,
                    as: 'offices',
                    attributes: ['id', 'name', 'address', 'lat', 'lng']
                }],
                order: [
                    ['name', 'ASC'],
                    [{ model: Office, as: 'offices' }, 'name', 'ASC']
                ]
            });

            // plain JSON
            const data = regions.map(r => r.get({ plain: true }));

            return responseReturn(res, 200, { regions: data });
        } catch (err) {
            console.error('[CommandCenterController.regions_offices]', err);
            return responseReturn(res, 500, {
                error: 'Server error while fetching regions & offices'
            });
        }
    }//end of function 



    async system_events(req, res) {
        try {
            const report = await MedicalCareUnit.getApiResponse();
            return res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }//end of fucntion


}

module.exports = new commandcenterController();
