import {
  getAll,
  getOne,
  createOne,
  updateOne,
  deleteOne,
} from '../../shared/handlerFactory.js';
import Project from './project.model.js';
import Task from '../task/task.model.js';

const cascadeDelete = async (projectId) => {
  await Task.deleteMany({ project: projectId });
};

export const getAllProjects = getAll(Project, { scopeToLoggedUser: true });

export const getProject = getOne(Project, { scopeToLoggedUser: true });

export const createProject = createOne(Project, { setLoggedUserId: true });

export const updateProject = updateOne(Project, { scopeToLoggedUser: true });

export const deleteProject = deleteOne(Project, {
  cascadeDelete,
  scopeToLoggedUser: true,
});
