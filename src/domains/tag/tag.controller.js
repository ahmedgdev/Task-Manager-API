import {
  getOne,
  getAll,
  updateOne,
  deleteOne,
  createOne,
} from '../../shared/handlerFactory.js';
import Tag from './tag.model.js';

export const createTag = createOne(Tag, { setLoggedUserId: true });
export const getAllTags = getAll(Tag, { scopeToLoggedUser: true });
export const getTag = getOne(Tag, { scopeToLoggedUser: true });
export const updateTag = updateOne(Tag, { scopeToLoggedUser: true });
export const deleteTag = deleteOne(Tag, { scopeToLoggedUser: true });
