const { responseReturn } = require("../../utils/response");
const { Cases } = require('../../models');
const { Op } = require('sequelize');
const moment = require('moment');

class casesController {

    get_cases = async (req, res) => {
        const { page = 1, perPage = 10, searchValue } = req.query;
        const currentPage = parseInt(page, 10) || 1;
        const itemsPerPage = parseInt(perPage, 10) || 10;
        const offset = (currentPage - 1) * itemsPerPage;

        try {
            const where = {};
            if (searchValue) {
                const maybeId = Number(searchValue);
                where[Op.or] = [
                    isNaN(maybeId) ? { id: -1 } : { id: maybeId },
                    { status: { [Op.like]: `%${searchValue}%` } }
                ];
            }

            const { count: totalCases, rows } = await Cases.findAndCountAll({
                where,
                limit: itemsPerPage,
                offset,
                order: [['created_at', 'DESC']]
            });

            // debug: log monthly of first row so you can inspect in server logs
            if (rows && rows.length > 0) {
                const first = rows[0].get({ plain: true });
                console.log('[get_cases] first.monthly (raw):', first.monthly, ' typeof:', typeof first.monthly);
            }

            const cases = rows.map(r => {
                const p = r.get({ plain: true });

                // ensure monthly is a JS array (parse if stored as JSON string)
                let monthlyParsed = null;
                if (p.monthly == null) {
                    monthlyParsed = null;
                } else if (typeof p.monthly === 'string') {
                    try {
                        monthlyParsed = JSON.parse(p.monthly);
                    } catch (err) {
                        // fallback: send null but log error
                        console.error('[get_cases] failed to parse monthly JSON for id:', p.id, err);
                        monthlyParsed = null;
                    }
                } else {
                    // already an object/array
                    monthlyParsed = p.monthly;
                }

                return {
                    id: p.id,
                    totalReviewed: p.totalReviewed,
                    rt10Count: p.rt10Count,
                    rt10Pct: p.rt10Pct,
                    rt10Pct2: p.rt10Pct2,
                    rt60Count: p.rt60Count,
                    rt60Pct: p.rt60Pct,
                    rt60Pct2: p.rt60Pct2,
                    monthly: monthlyParsed,
                    created_at: p.created_at ? moment(p.created_at).format('YYYY-MM-DD HH:mm') : null,
                    updated_at: p.updated_at ? moment(p.updated_at).format('YYYY-MM-DD HH:mm') : null
                };
            });

            const totalRt10 = await Cases.sum('rt10Count', { where }) || 0;
            const totalRt60 = await Cases.sum('rt60Count', { where }) || 0;
            const totalReviewed = await Cases.sum('totalReviewed', { where }) || 0;

            responseReturn(res, 200, {
                cases,
                pagination: {
                    totalCases,
                    totalPages: Math.ceil(totalCases / itemsPerPage),
                    currentPage
                },
                kpis: {
                    rt10Count: Number(totalRt10),
                    rt60Count: Number(totalRt60),
                    totalReviewed: Number(totalReviewed)
                }
            });
        } catch (error) {
            console.error('🔥 [casesController.get_cases] error:', error.stack || error);
            responseReturn(res, 500, { error: 'Server error while fetching cases' });
        }
    };//end of function


    create_case = async (req, res) => {
        const { office_id, level, received_at, status } = req.body;
        try {
            const newCase = await CaseModel.create({ office_id, level, received_at, status });

            // seed with the received_at value so it's not null
            const newResponse = await CaseResponse.create({
                case_id: newCase.id,
                first_response_at: received_at,      // or: new Date()
                final_response_at: null
            });

            return responseReturn(res, 200, {
                message: "Case (and response) created successfully",
                case: newCase,
                caseResponse: newResponse
            });
        } catch (err) {
            console.error(err);
            return responseReturn(res, 500, { error: err.message });
        }
    };//end of function



    // casesController.js
    get_cases_by_id = async (req, res) => {
        const { Id } = req.params;
        try {
            const record = await CaseModel.findByPk(Id, {
                include: [{
                    model: CaseResponse,
                    as: 'CaseResponse',  // ← use this if your association used `as: 'CaseResponse'`
                    attributes: ['first_response_at', 'final_response_at']
                }]
            });

            if (!record) {
                return responseReturn(res, 404, { error: 'Case not found' });
            }

            const plain = record.get({ plain: true });
            return responseReturn(res, 200, {
                case: {
                    ...plain,
                    received_at: plain.received_at
                        ? moment(plain.received_at).format('YYYY-MM-DD HH:mm')
                        : null,
                    first_response_at: plain.CaseResponse?.first_response_at
                        ? moment(plain.CaseResponse.first_response_at).format('YYYY-MM-DD HH:mm')
                        : null,
                    final_response_at: plain.CaseResponse?.final_response_at
                        ? moment(plain.CaseResponse.final_response_at).format('YYYY-MM-DD HH:mm')
                        : null
                }
            });
        } catch (error) {
            console.error('Error fetching case by ID:', error.stack || error);
            return responseReturn(res, 500, { error: 'Server error while fetching case' });
        }
    };
    // end method


    update_case = async (req, res) => {
        const id = req.params.id;
        const {
            totalReviewed,
            rt10Count, rt10Pct, rt10Pct2,
            rt60Count, rt60Pct, rt60Pct2,
            monthly
        } = req.body;

        try {
            const item = await Cases.findByPk(id);
            if (!item) {
                return responseReturn(res, 404, { error: 'Case not found' });
            }

            // parse monthly if needed
            let monthlyParsed = monthly;
            if (typeof monthlyParsed === 'string') {
                try {
                    monthlyParsed = JSON.parse(monthlyParsed);
                } catch (e) {
                    // ignore parse error — keep as string (DB JSON column may accept JSON string for some dialects)
                    monthlyParsed = item.monthly;
                }
            }

            await item.update({
                totalReviewed: totalReviewed !== undefined ? totalReviewed : item.totalReviewed,
                rt10Count: rt10Count !== undefined ? rt10Count : item.rt10Count,
                rt10Pct: rt10Pct !== undefined ? rt10Pct : item.rt10Pct,
                rt10Pct2: rt10Pct2 !== undefined ? rt10Pct2 : item.rt10Pct2,
                rt60Count: rt60Count !== undefined ? rt60Count : item.rt60Count,
                rt60Pct: rt60Pct !== undefined ? rt60Pct : item.rt60Pct,
                rt60Pct2: rt60Pct2 !== undefined ? rt60Pct2 : item.rt60Pct2,
                monthly: monthlyParsed !== undefined ? monthlyParsed : item.monthly
            });

            const updated = item.get ? item.get({ plain: true }) : item;
            return responseReturn(res, 200, { message: 'Case updated', case: updated });
        } catch (err) {
            console.error('🔥 [casesController.update_case] error:', err.stack || err);
            return responseReturn(res, 500, { error: 'Server error while updating case' });
        }
    };
    // end method
}

module.exports = new casesController();