/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $ApiClientError = {
    properties: {
        tag: {
            type: 'number',
            isReadOnly: true,
            format: 'int32',
        },
        isApiClientError: {
            type: 'boolean',
            isReadOnly: true,
        },
        isAuthError: {
            type: 'boolean',
            isReadOnly: true,
        },
        isHttpError: {
            type: 'boolean',
            isReadOnly: true,
        },
        isRefreshFailed: {
            type: 'boolean',
            isReadOnly: true,
        },
        isDbError: {
            type: 'boolean',
            isReadOnly: true,
        },
        isSerError: {
            type: 'boolean',
            isReadOnly: true,
        },
        isDomError: {
            type: 'boolean',
            isReadOnly: true,
        },
        isException: {
            type: 'boolean',
            isReadOnly: true,
        },
    },
} as const;
