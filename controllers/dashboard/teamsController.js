const { Team } = require("../../models");
const { responseReturn } = require("../../utils/response");

class teamsController {

  async getTeamss(req, res) {
    try {
      const teams = await Team.findAll({
        attributes: ['id', 'name'],
        order: [['name', 'ASC']]
      });
      return responseReturn(res, 200, { teams });
    } catch (err) {
      console.error(err);
      return responseReturn(res, 500, { error: err.message });
    }
  }

  // GET /teams?page=&perPage=&searchValue=
  listTeams = async (req, res) => {
    const { page = 1, perPage = 10, searchValue = "" } = req.query;
    const offset = (page - 1) * perPage;
    const where = searchValue
      ? { name: { [require("sequelize").Op.like]: `%${searchValue}%` } }
      : {};

    try {
      const { count, rows } = await Team.findAndCountAll({
        where,
        limit:  parseInt(perPage, 10),
        offset,
        order: [["id", "ASC"]],
      });

      const teams = rows.map(t => t.get({ plain: true }));
      return responseReturn(res, 200, {
        teams,
        pagination: {
          totalItems:  count,
          totalPages:  Math.ceil(count / perPage),
          currentPage: parseInt(page, 10),
        }
      });
    } catch (err) {
      console.error("❌ [TeamsController.listTeams]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // POST /teams
  createTeam = async (req, res) => {
    try {
      const team = await Team.create(req.body);
      return responseReturn(res, 200, {
        team,
        message: "Team created successfully"
      });
    } catch (err) {
      console.error("❌ [TeamsController.createTeam]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // GET /teams/:id
  getTeamById = async (req, res) => {
    try {
      const team = await Team.findByPk(req.params.id);
      if (!team) return responseReturn(res, 404, { error: "Team not found" });
      return responseReturn(res, 200, { team });
    } catch (err) {
      console.error("❌ [TeamsController.getTeamById]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // PUT /teams/:id
  updateTeam = async (req, res) => {
    try {
      const [count] = await Team.update(req.body, {
        where: { id: req.params.id }
      });
      if (!count) return responseReturn(res, 404, { error: "Team not found" });
      const team = await Team.findByPk(req.params.id);
      return responseReturn(res, 200, {
        team,
        message: "Team updated successfully"
      });
    } catch (err) {
      console.error("❌ [TeamsController.updateTeam]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };

  // DELETE /teams/:id
  deleteTeam = async (req, res) => {
    try {
      const count = await Team.destroy({ where: { id: req.params.id } });
      if (!count) return responseReturn(res, 404, { error: "Team not found" });
      return responseReturn(res, 200, { message: "Team deleted successfully" });
    } catch (err) {
      console.error("❌ [TeamsController.deleteTeam]", err);
      return responseReturn(res, 500, { error: err.message });
    }
  };
}

module.exports = new teamsController();
