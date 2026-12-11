import { GUESSES_PER_ROUND } from '$lib/statics';
import type { ParamMatcher } from '@sveltejs/kit';

export const match: ParamMatcher = (param) => {
    const num = Number(param);

    return !isNaN(num) && Number(num) > 0 && Number(num) <= GUESSES_PER_ROUND;
};
