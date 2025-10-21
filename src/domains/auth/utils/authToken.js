import jwt from 'jsonwebtoken';
import cookieOptions from '../../../config/cookieOptions.js';
import { promisify } from 'node:util';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const setCookieWithToken = (token, res) => {
  res.cookie('jwt', token, cookieOptions);
};

export const createSendToken = (user, statusCode, res) => {
  const token = generateToken(user._id);
  setCookieWithToken(token, res);

  // remove password from output
  user.password = undefined;

  return res.status(statusCode).json({
    status: 'success',
    token,
    data: { user },
  });
};

export const createSendTokenAndRedirect = (user, res, redirectURL) => {
  /**
   * @problem
   *      - this way token not sent in response and only sent in cookies
   *      - Client won't be able to store token in local storage
   * @solution
   *      - send token as url query param (less secure)
          // res.redirect(`${redirectURL}?token=${token}`);
   */
  const token = generateToken(user._id);
  setCookieWithToken(token, res);
  res.redirect(redirectURL);
};

export const extractToken = (req) => {
  const { authorization } = req.headers;
  const cookies = req.cookies;

  let token;
  if (cookies?.jwt) {
    token = cookies.jwt;
  } else if (authorization?.startsWith('Bearer ')) {
    token = authorization.split(' ')[1];
  }

  return token;
};
export const verifyToken = async (token) => {
  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
  return decoded;
};
