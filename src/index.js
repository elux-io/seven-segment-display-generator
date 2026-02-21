import * as core from '@actions/core';
import { generateDisplay } from './display';

try {
    const minChars = +core.getInput('min-chars');
    const text = core.getInput('text').padStart(minChars, '*');
    const activeColor = core.getInput('active-color');
    const inactiveColor = core.getInput('inactive-color') || undefined;
    const height = +core.getInput('height');
    const spacing = +core.getInput('spacing');
    const slant = +core.getInput('slant');

    const svg = generateDisplay(text, {
        activeColor,
        inactiveColor,
        height,
        spacing,
        slant
    });

    core.setOutput('svg', svg);
} catch (error) {
    core.setFailed(error.message);
}
