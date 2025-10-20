/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $Employee = {
    properties: {
        id: {
            type: 'number',
            format: 'int64',
        },
        employeeId: {
            type: 'number',
            format: 'int64',
        },
        username: {
            type: 'string',
            isNullable: true,
        },
        accessToken: {
            type: 'string',
            isNullable: true,
        },
        refreshToken: {
            type: 'string',
            isNullable: true,
        },
        expiresOn: {
            type: 'string',
            isNullable: true,
            format: 'date-time',
        },
        organizationId: {
            type: 'number',
            format: 'int64',
        },
        isAuthenticated: {
            type: 'boolean',
        },
        organization: {
            type: 'Organization',
        },
    },
} as const;
