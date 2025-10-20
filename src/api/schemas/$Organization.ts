/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $Organization = {
    properties: {
        id: {
            type: 'number',
            format: 'int64',
        },
        name: {
            type: 'string',
            isNullable: true,
        },
        devOpsProject: {
            type: 'string',
            isNullable: true,
        },
        authToken: {
            type: 'string',
            isNullable: true,
        },
        fmTenantId: {
            type: 'number',
            format: 'int64',
        },
        oAuthClientId: {
            type: 'string',
            isNullable: true,
        },
        oAuthClientSecret: {
            type: 'string',
            isNullable: true,
        },
        fmBaseUrl: {
            type: 'string',
            isNullable: true,
        },
        apiKey: {
            type: 'string',
            isNullable: true,
        },
        basicToken: {
            type: 'string',
            isNullable: true,
        },
    },
} as const;
