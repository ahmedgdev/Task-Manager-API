import catchAsync from './catchAsync.js';
import { NotFoundError } from './errors/customErrorClasses.js';
import errorDefinitions from './errors/errorDefinitions.js';
import ApiFeatures from './apiFeatures.js';
import pluralize from 'pluralize';

export const createOne = (Model, options) =>
  catchAsync(async (req, res, next) => {
    if (options?.setLoggedUserId) {
      req.body.user = req.user._id;
    }
    const doc = await Model.create(req.body);

    res.status(201).json({
      status: 'success',
      data: { [Model.modelName.toLowerCase()]: doc },
    });
  });

export const getAll = (Model, options) =>
  catchAsync(async (req, res, next) => {
    let filter = {};

    // Restrict access to documents belonging to the logged in user
    if (options?.scopeToLoggedUser) {
      filter.user = req.user._id;
    }

    // For nested tasks on a project
    if (req.params.projectId) {
      filter.project = req.params.projectId;
    }

    const features = new ApiFeatures(Model.find(filter), req.query)
      .filter()
      .sort()
      .paginate()
      .limitFields();

    const docs = await features.dbQuery;
    res.status(200).json({
      status: 'success',
      results: docs.length,
      data: { [pluralize(`${Model.modelName}`).toLowerCase()]: docs },
    });
  });
export const getOne = (Model, options) =>
  catchAsync(async (req, res, next) => {
    let filter = { _id: req.params.id };

    // Allow only Access to tasks belonging to logged in user
    if (options?.scopeToLoggedUser) {
      filter.user = req.user._id;
    }

    let query = Model.findOne(filter);
    if (options?.popOptions) {
      query = query.populate(options.popOptions);
    }

    const doc = await query;
    const modelName = Model.modelName.toLowerCase();
    if (!doc) {
      return next(
        new NotFoundError(errorDefinitions.NOT_FOUND.RESOURCE_NOT_FOUND)
      );
    }

    res.status(200).json({
      status: 'success',
      data: {
        [modelName]: doc,
      },
    });
  });

export const deleteOne = (Model, options) =>
  catchAsync(async (req, res, next) => {
    let filter = { _id: req.params.id };

    // Allow only Access to tasks belonging to logged in user
    if (options?.scopeToLoggedUser) {
      filter.user = req.user._id;
    }

    const doc = await Model.findOneAndDelete(filter);
    if (!doc) {
      return next(
        new NotFoundError(errorDefinitions.NOT_FOUND.RESOURCE_NOT_FOUND)
      );
    }

    if (options?.cascadeDelete) {
      options.cascadeDelete(doc._id);
    }
    res.status(204).end();
  });

export const updateOne = (Model, options) =>
  catchAsync(async (req, res, next) => {
    let filter = { _id: req.params.id };

    // Allow only Access to tasks belonging to logged in user
    if (options?.scopeToLoggedUser) {
      filter.user = req.user._id;
    }

    const doc = await Model.findOneAndUpdate(filter, req.body, {
      new: true,
      runValidators: true,
    });

    const modelName = Model.modelName.toLowerCase();
    if (!doc) {
      return next(
        new NotFoundError(errorDefinitions.NOT_FOUND.RESOURCE_NOT_FOUND)
      );
    }
    res.status(200).json({
      status: 'success',
      data: {
        [modelName]: doc,
      },
    });
  });

export const softDeleteOne = (Model, options) =>
  catchAsync(async (req, res, next) => {
    let filter = { _id: req.params.id };

    // Allow only Access to tasks belonging to logged in user
    if (options?.scopeToLoggedUser) {
      filter.user = req.user._id;
    }

    const doc = await Model.findOneAndUpdate(filter, {
      isActive: false,
    });

    if (!doc) {
      return next(
        new NotFoundError(errorDefinitions.NOT_FOUND.RESOURCE_NOT_FOUND)
      );
    }

    if (options?.cascadeDelete) {
      options.cascadeDelete(doc._id);
    }
    res.status(204).end();
  });
