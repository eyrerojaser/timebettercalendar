import { getStore } from '@netlify/blobs';
import { handle } from '../lib/share-core.mjs';

export const config = { path: '/api/share' };

export default async (req) => handle(req, getStore({ name: 'calendar-share', consistency: 'strong' }));
