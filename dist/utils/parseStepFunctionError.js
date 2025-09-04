"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseStepFunctionError = void 0;
const parseStepFunctionError = (event) => {
    try {
        const cause = JSON.parse(event.error?.Cause ?? '{}');
        return JSON.parse(cause.errorMessage ?? '{}');
    }
    catch {
        return null;
    }
};
exports.parseStepFunctionError = parseStepFunctionError;
