import catchAsync from '../../shared/catchAsync.js';
import { getOne, updateOne, deleteOne } from '../../shared/handlerFactory.js';
import User from './user.model.js';
import Project from '../project/project.model.js';
import Task from '../task/task.model.js';
import Tag from '../tag/tag.model.js';

const cascadeDelete = (userId) => {
  Promise.all([
    Project.deleteMany({ user: userId }),
    Task.deleteMany({ user: userId }),
    Tag.deleteMany({ user: userId }),
  ]);
};
export const getUser = getOne(User);
export const deleteUser = deleteOne(User, { cascadeDelete });
export const updateUser = updateOne(User);
