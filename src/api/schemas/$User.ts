/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $User = {
    properties: {
        id: {
            type: 'number',
            format: 'int64',
        },
        organizationId: {
            type: 'number',
            format: 'int64',
        },
        username: {
            type: 'string',
            isNullable: true,
        },
        password: {
            type: 'string',
            isNullable: true,
        },
        isAdmin: {
            type: 'boolean',
        },
        organization: {
            type: 'Organization',
        },
    },
} as const;
