import NodeCache from 'node-cache';

// Set stdTTL to 0 for no expiration
const cache = new NodeCache({ stdTTL: 0 });

export default cache;
