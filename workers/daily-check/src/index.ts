import { R2Bucket, ScheduledController } from '@cloudflare/workers-types';

interface Env {
    CHALLENGES: R2Bucket;
    DISCORD_WEBHOOK_URL: string;
}

export default {
    async scheduled(event: ScheduledController, env: Env) {
        const tomorrow = new Date(event.scheduledTime + 24 * 60 * 60 * 1000)
            .toISOString()
            .slice(0, 10);

        const challenge = await env.CHALLENGES.head(`${tomorrow}/meta.json`);

        if (challenge) return;

        await fetch(env.DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                content: `🚨 Underscordle challenge missing for ${tomorrow}`,
            }),
        });
    },
};
