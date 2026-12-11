import { listObjects } from './lib/r2.js';
const TODAY_DATE = new Date().toISOString().split('T')[0];
const CHALLENGES_BUCKET = 'underscordle-challenges';

async function main() {
    const date = process.argv[2] || TODAY_DATE;

    const objects = await listObjects(CHALLENGES_BUCKET, date);

    const exists = objects.some((object) => object.Key === `${date}/meta.json`);
    console.log(exists ? 'true' : 'false');
}

main();
