// controllers/taskController.js
import Task from './task.model.js';
import {
  getAll,
  getOne,
  createOne,
  updateOne,
  deleteOne,
} from '../../shared/handlerFactory.js';
import catchAsync from '../../shared/catchAsync.js';
import mongoose from 'mongoose';

// 🔁 Use reusable handlers with the Task model
export const getAllTasks = getAll(Task, { scopeToLoggedUser: true });
export const getTask = getOne(Task, { scopeToLoggedUser: true });
export const createTask = createOne(Task, { setLoggedUserId: true });
export const updateTask = updateOne(Task, { scopeToLoggedUser: true });
export const deleteTask = deleteOne(Task, { scopeToLoggedUser: true });

export const getTaskSummary = catchAsync(async (req, res, next) => {
  let groupBy = req.query.groupBy || 'status';
  const { start, end } = req.query;

  let filter = {
    // show only stats about LOGGED-IN USER tasks
    user: req.user._id,
  };

  if (start && end) {
    filter.dueDate = {
      $gte: new Date(start),
      $lte: new Date(end),
    };
  }
  if (req.params.projectId) {
    filter.project = new mongoose.Types.ObjectId(req.params.projectId);
  }

  const summary = await Task.aggregate([
    {
      $match: filter,
    },
    {
      $project: {
        __v: 0,
      },
    },
    {
      $group: {
        _id: `$${groupBy}`,
        count: { $sum: 1 },
        tasks: { $push: '$$ROOT' },
      },
    },
  ]);

  res.status(200).json({
    status: 'success',
    groups: summary.length,
    data: { summary },
  });
});
