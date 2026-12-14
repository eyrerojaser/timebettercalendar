import { handle } from '../lib/ics-core.mjs';

export const config = { path: '/api/ics' };

export default async (req) => handle(req);
