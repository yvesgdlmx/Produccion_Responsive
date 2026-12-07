import { DataTypes } from 'sequelize';
import db from '../config/db.js';

const WipOperacionResumenLenstyle = db.define('wip_operacion_resumen_lenstyle', {
    resumen_id: { type: DataTypes.INTEGER, primaryKey: true },
    detalle: { type: DataTypes.STRING(40), primaryKey: true },
    cliente: { type: DataTypes.CHAR(3), primaryKey: true },
    capa: { type: DataTypes.STRING(5), primaryKey: true },
    lenspick: { type: DataTypes.CHAR(1), primaryKey: true },
    lenstyle: { type: DataTypes.ENUM('SV', 'PRO'), primaryKey: true },
    cantidad: { type: DataTypes.INTEGER, allowNull: false }
}, {
    timestamps: false,
    tableName: 'wip_operacion_resumen_lenstyle'
});

export default WipOperacionResumenLenstyle;
