import path from 'path';
import dotenv from 'dotenv';

// import.meta.dirname in E6 = __dirname in Commonjs
const envPath = path.resolve(import.meta.dirname, 'config.env');
dotenv.config({ path: envPath });

export default dotenv;
