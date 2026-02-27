const Task = require('../models/Task');
const User = require('../models/User');

// Helper to map id to _id for frontend compatibility
const mapTaskForFrontend = (task) => {
    if (!task) return null;
    const taskJson = task.toJSON ? task.toJSON() : task;
    return {
        ...taskJson,
        _id: taskJson.id,
    };
};

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private
const getTasks = async (req, res, next) => {
    try {
        let tasks;

        // If Admin, get all tasks. If regular user, get only their tasks
        if (req.user.role === 'admin') {
            tasks = await Task.findAll({
                include: [{
                    model: User,
                    as: 'userModel',
                    attributes: ['id', 'name', 'email', 'role']
                }]
            });
        } else {
            tasks = await Task.findAll({ where: { user: req.user.id } });
        }

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks.map(mapTaskForFrontend),
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Private
const getTask = async (req, res, next) => {
    try {
        const task = await Task.findByPk(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error(`Task not found with id of ${req.params.id}`);
        }

        // Make sure user is task owner or admin
        if (task.user !== req.user.id && req.user.role !== 'admin') {
            res.status(401);
            throw new Error(`User ${req.user.id} is not authorized to access this task`);
        }

        res.status(200).json({
            success: true,
            data: mapTaskForFrontend(task),
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new task
// @route   POST /api/v1/tasks
// @access  Private
const createTask = async (req, res, next) => {
    try {
        // Add user to req.body
        req.body.user = req.user.id;

        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            data: mapTaskForFrontend(task),
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
    try {
        let task = await Task.findByPk(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error(`Task not found with id of ${req.params.id}`);
        }

        // Make sure user is task owner or admin
        if (task.user !== req.user.id && req.user.role !== 'admin') {
            res.status(401);
            throw new Error(`User ${req.user.id} is not authorized to update this task`);
        }

        task = await task.update(req.body);

        res.status(200).json({
            success: true,
            data: mapTaskForFrontend(task),
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByPk(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error(`Task not found with id of ${req.params.id}`);
        }

        // Make sure user is task owner or admin
        if (task.user !== req.user.id && req.user.role !== 'admin') {
            res.status(401);
            throw new Error(`User ${req.user.id} is not authorized to delete this task`);
        }

        await task.destroy();

        res.status(200).json({
            success: true,
            data: {},
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
};
