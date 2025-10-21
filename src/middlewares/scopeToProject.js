import catchAsync from '../shared/catchAsync.js';
import Project from '../domains/project/project.model.js';
import {
  ValidationError,
  NotFoundError,
} from '../shared/errors/customErrorClasses.js';
import errorDefinitions from '../shared/errors/errorDefinitions.js';
import mongoose from 'mongoose';

export const setProjectId = catchAsync(async (req, res, next) => {
  // set projectId in req body for creating tasks on A project in a nested route
  if (req.params?.projectId) {
    req.body.project = req.params.projectId;
  }
  next();
});

export const validateProjectId = catchAsync(async (req, res, next) => {
  if (req.params?.projectId) {
    // IS VALID ID ?
    if (!mongoose.Types.ObjectId.isValid(req.params.projectId)) {
      return next(new ValidationError(errorDefinitions.VALIDATION.CAST_ERROR));
    }

    // DOES THE PROJECT EXIST AND BELONG TO LOGGED IN USER?
    const project = await Project.findOne({
      _id: req.params.projectId,
      user: req.user._id,
    });
    if (!project) {
      return next(
        new NotFoundError(errorDefinitions.NOT_FOUND.RESOURCE_NOT_FOUND)
      );
    }
  }
  next();
});
