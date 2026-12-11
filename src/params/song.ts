import { MAX_ROUNDS } from '$lib/statics';
import type { ParamMatcher } from '@sveltejs/kit';

export const match: ParamMatcher = (param) => {
    const num = Number(param);

    return !isNaN(num) && Number(num) > 0 && Number(num) <= MAX_ROUNDS;
};
