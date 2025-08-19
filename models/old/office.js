// models/office.js
module.exports = (sequelize, DataTypes) => {
  const Office = sequelize.define('Office', {
    id:        { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
    region_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    name:      { type: DataTypes.STRING(100), allowNull: false },
    address:   { type: DataTypes.STRING(255), allowNull: true },
    lat:       { type: DataTypes.DECIMAL(10,7), allowNull: true },
    lng:       { type: DataTypes.DECIMAL(10,7), allowNull: true },
  }, {
    tableName: 'offices',
    underscored: true,
    timestamps: true
  });

  Office.associate = models => {
    // An Office belongs to one Region
    Office.belongsTo(models.Region, {
      foreignKey: 'region_id',
      as: 'region'
    });
  };

  return Office;
};
