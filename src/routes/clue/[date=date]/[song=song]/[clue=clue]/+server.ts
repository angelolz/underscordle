import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { isFutureChallengeDate } from '$lib/server/challenges';
import { dev } from '$app/environment';

export const GET: RequestHandler = async ({ fetch, platform, params }) => {
    const key = `${params.date}/round-${params.song}-guess-${params.clue}.opus`;

    if (isFutureChallengeDate(params.date)) {
        throw error(404, 'Not found');
    }

    if (dev) {
        const localAudio = await fetch(`/challenges/${key}`);

        if (!localAudio.ok) {
            throw error(localAudio.status, 'Audio not found');
        }

        return new Response(localAudio.body, {
            headers: {
                'Content-Type': 'audio/ogg',
            },
        });
    }

    const bucket = platform?.env?.CHALLENGES;

    if (!bucket) {
        throw error(500, 'Challenge storage unavailable');
    }

    const audio = await bucket.get(key);

    if (!audio) {
        throw error(404, 'Audio not found');
    }

    return new Response(audio.body, {
        headers: {
            'Content-Type': audio.httpMetadata?.contentType ?? 'audio/ogg',
            'Cache-Control': 'public, max-age=31536000, immutable',
        },
    });
};
