const { responseReturn } = require("../../utils/response");
const { Office, Region } = require("../../models");
const { Op } = require('sequelize');
const moment = require('moment');

class officesController {

  listOffices = async (req, res) => {
    const offices = await Office.findAll({ attributes: ["id", "name"] });
    return responseReturn(res, 200, { offices });
  }; //end of function

  async listRegions(req, res) {
    try {
      const regions = await Region.findAll({
        attributes: ['id','name'],
        order: [['name','ASC']]
      });
      return responseReturn(res, 200, { regions });
    } catch(err) {
      console.error(err);
      return responseReturn(res, 500, { error: err.message });
    }
  }


  // GET /dashboard/offices?page=&perPage=&searchValue=
  getOffices = async (req, res) => {
    const { page = 1, perPage = 10, searchValue = "" } = req.query;
    const p = parseInt(page, 10), pp = parseInt(perPage, 10);
    const offset = (p - 1) * pp;

    try {
      const where = searchValue
        ? { name: { [Op.like]: `%${searchValue}%` } }
        : {};

      const { count, rows } = await Office.findAndCountAll({
        where,
        include: [{
          model: Region,
          as: "region",
          attributes: ["id", "name", "iso_code"]
        }],
        limit: pp,
        offset,
        order: [["id", "ASC"]],
      });

      const offices = rows.map(o => ({
        id: o.id,
        name: o.name,
        address: o.address,
        lat: o.lat,
        lng: o.lng,
        createdAt: moment(o.createdAt).format("YYYY-MM-DD HH:mm"),
        region: {
          id: o.region.id,
          name: o.region.name,
          iso_code: o.region.iso_code
        }
      }));

      return responseReturn(res, 200, {
        offices,
        pagination: {
          totalItems: count,
          totalPages: Math.ceil(count / pp),
          currentPage: p
        }
      });
    } catch (err) {
      console.error("❌ [OfficesController.listOffices]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // POST /dashboard/offices
  createOffice = async (req, res) => {
    try {
      const o = await Office.create(req.body);
      return responseReturn(res, 200, {
        message: "Office created"  // Ensure consistent response
      });
    } catch (err) {
      console.error("❌ [OfficesController.createOffice]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // GET /dashboard/offices/:id

  // GET /dashboard/offices/:id
  getOffice = async (req, res) => {
    try {
      const o = await Office.findByPk(req.params.id, {
        include: [{
          model: Region,
          as: "region",
          attributes: ["id", "name", "iso_code"]
        }]
      });

      if (!o) return responseReturn(res, 404, { error: "Office not found" });

      return responseReturn(res, 200, {
        office: {
          id: o.id,
          region_id: o.region_id,
          name: o.name,
          address: o.address,
          lat: o.lat,
          lng: o.lng,
          region: o.region ? {
            id: o.region.id,
            name: o.region.name,
            iso_code: o.region.iso_code
          } : null
        }
      });
    } catch (err) {
      console.error(err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // PUT /dashboard/offices/:id
  updateOffice = async (req, res) => {
    try {
      const [count] = await Office.update(req.body, {
        where: { id: req.params.id }
      });

      if (!count) return responseReturn(res, 404, { error: "Office not found" });

      const o = await Office.findByPk(req.params.id, {
        include: [{
          model: Region,
          as: "region",
          attributes: ["id", "name", "iso_code"]
        }]
      });

      return responseReturn(res, 200, {
        office: {
          id: o.id,
          region_id: o.region_id,
          name: o.name,
          address: o.address,
          lat: o.lat,
          lng: o.lng,
          region: o.region ? {
            id: o.region.id,
            name: o.region.name,
            iso_code: o.region.iso_code
          } : null
        },
        message: "Office updated"
      });
    } catch (err) {
      console.error("❌ [OfficesController.updateOffice]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // DELETE /dashboard/offices/:id
  deleteOffice = async (req, res) => {
    try {
      const count = await Office.destroy({ where: { id: req.params.id } });
      if (!count) return responseReturn(res, 404, { error: "Office not found" });
      return responseReturn(res, 200, { message: "Office deleted" });
    } catch (err) {
      console.error("❌ [OfficesController.deleteOffice]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };




}

module.exports = new officesController();