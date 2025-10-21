import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import authRouter from './domains/auth/auth.routes.js';
import userRouter from './domains/user/user.routes.js';
import taskRouter from './domains/task/task.routes.js';
import tagRouter from './domains/tag/tag.routes.js';
import projectRouter from './domains/project/project.routes.js';
import globalErrorHandler from './middlewares/globalErrorHandler.js';
import errorDefinitions from './shared/errors/errorDefinitions.js';
import { NotFoundError } from './shared/errors/customErrorClasses.js';

const app = express();

app.use(helmet());
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 200,
  message: 'Too many requests from this IP, Please try again in an hour',
});
app.use(limiter);
app.use(express.json({ limit: '32kb' }));
app.set('query parser', 'extended');
app.use(cookieParser());

// MOUNTING ROUTES
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/tasks', taskRouter);
app.use('/api/v1/tags', tagRouter);
app.use('/api/v1/projects', projectRouter);
app.get('/', (req, res) => {
  res.send('<h1>Welcome to home</h1>');
});

// HANDLE UNHANDLED ROUTES
app.use((req, res, next) => {
  const details = {
    method: req.method,
    url: req.originalUrl,
  };
  return next(
    new NotFoundError({
      ...errorDefinitions.NOT_FOUND.ROUTE_NOT_FOUND,
      details,
    })
  );
});

app.use(globalErrorHandler);
export default app;
