const cookieOptions = {
  expires: new Date(
    Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
  ),
  httpOnly: true, // restrict client js from accessing cookies
  secure: process.env.NODE_ENV === 'production',
};

export default cookieOptions;
