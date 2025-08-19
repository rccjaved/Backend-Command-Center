const { RejectionReason } = require("../../models");
const { Op } = require("sequelize");
const { responseReturn } = require("../../utils/response");

class RejectionReasonsController {
    // List w/ pagination & search
    async list(req, res) {
        const page = Math.max(1, parseInt(req.query.page, 10) || 1);
        const perPage = Math.max(1, parseInt(req.query.perPage, 10) || 10);
        const search = (req.query.search || "").trim();
        const offset = (page - 1) * perPage;

        const where = search
            ? { name: { [Op.like]: `%${search}%` } }
            : {};

        try {
            const { count, rows } = await RejectionReason.findAndCountAll({
                where,
                limit: perPage,
                offset,
                order: [["id", "ASC"]],
            });

            return responseReturn(res, 200, {
                reasons: rows,
                pagination: {
                    totalItems: count,
                    totalPages: Math.ceil(count / perPage),
                    currentPage: page,
                }
            });
        } catch (err) {
            console.error(err);
            return responseReturn(res, 500, { error: err.message });
        }
    }

    // Get one
    async getOne(req, res) {
        try {
            const r = await RejectionReason.findByPk(req.params.id);
            if (!r) return responseReturn(res, 404, { error: "Not found" });
            return responseReturn(res, 200, { reason: r });
        } catch (err) {
            console.error(err);
            return responseReturn(res, 500, { error: err.message });
        }
    }

    // Create
    async create(req, res) {
        try {
            const r = await RejectionReason.create(req.body);
            return responseReturn(res, 201, {
                reason: r,
                message: "Reason created"
            });
        } catch (err) {
            console.error(err);
            return responseReturn(res, 500, { error: err.message });
        }
    }

    // Update
    async update(req, res) {
        try {
            const [updated] = await RejectionReason.update(req.body, {
                where: { id: req.params.id }
            });
            if (!updated) return responseReturn(res, 404, { error: "Not found" });

            const r = await RejectionReason.findByPk(req.params.id);
            return responseReturn(res, 200, {
                reason: r,
                message: "Reason updated"
            });
        } catch (err) {
            console.error(err);
            return responseReturn(res, 500, { error: err.message });
        }
    }

    // Delete
    async remove(req, res) {
        try {
            const deleted = await RejectionReason.destroy({
                where: { id: req.params.id }
            });
            if (!deleted) return responseReturn(res, 404, { error: "Not found" });
            return responseReturn(res, 200, { message: "Reason deleted" });
        } catch (err) {
            console.error(err);
            return responseReturn(res, 500, { error: err.message });
        }
    }
}

module.exports = new RejectionReasonsController();
