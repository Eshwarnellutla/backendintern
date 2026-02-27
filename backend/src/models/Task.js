const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Task = sequelize.define('Task', {
    title: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notNull: { msg: 'Please add a title' },
            notEmpty: { msg: 'Please add a title' },
            len: {
                args: [1, 100],
                msg: 'Title can not be more than 100 characters'
            }
        }
    },
    description: {
        type: DataTypes.STRING(500),
        allowNull: false,
        validate: {
            notNull: { msg: 'Please add a description' },
            notEmpty: { msg: 'Please add a description' },
            len: {
                args: [1, 500],
                msg: 'Description can not be more than 500 characters'
            }
        }
    },
    status: {
        type: DataTypes.ENUM('pending', 'in-progress', 'completed'),
        defaultValue: 'pending',
    }
    // Note: The 'user' association (foreign key) is defined in index.js to avoid circular dependencies
}, {
    timestamps: true,
});

module.exports = Task;
