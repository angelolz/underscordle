import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { isFutureChallengeDate } from '$lib/server/challenges';
import { dev } from '$app/environment';

export const GET: RequestHandler = async ({ fetch, platform, params }) => {
    const key = `${params.date}/meta.json`;

    if (isFutureChallengeDate(params.date)) {
        throw error(404, 'Not found');
    }

    if (dev) {
        const localMeta = await fetch(`/challenges/${key}`);

        if (!localMeta.ok) {
            throw error(localMeta.status, 'Audio not found');
        }

        return new Response(localMeta.body, {
            headers: {
                'Content-Type': 'audio/ogg',
            },
        });
    }

    console.log('loading from bucket');
    const bucket = platform?.env?.CHALLENGES;

    if (!bucket) {
        throw error(500, 'Challenge storage unavailable');
    }

    const meta = await bucket.get(key);

    if (!meta) {
        throw error(404, 'Daily metadata not found');
    }

    return new Response(meta.body, {
        headers: {
            'Content-Type': meta.httpMetadata?.contentType ?? 'application/json',
            'Cache-Control': 'public, max-age=3600',
        },
    });
};
