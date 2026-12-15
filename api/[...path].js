import { handle } from '../server/router.js';

// The only file Vercel sees. Every /api/* request is dispatched by server/router.js.
export default handle;
