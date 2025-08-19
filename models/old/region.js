// models/region.js
module.exports = (sequelize, DataTypes) => {
  const Region = sequelize.define('Region', {
    id:       { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    name:     { type: DataTypes.STRING(100), allowNull: false },
    iso_code: { type: DataTypes.STRING(10), allowNull: true },
    geom:     { type: DataTypes.GEOMETRY, allowNull: true },
  }, {
    tableName: 'regions',
    underscored: true,
    timestamps: false
  });

  Region.associate = models => {
    // A Region has many Offices
    Region.hasMany(models.Office, {
      foreignKey: 'region_id',
      as: 'offices'
    });
  };

  return Region;
};
