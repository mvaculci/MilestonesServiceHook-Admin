/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $Project = {
    properties: {
        id: {
            type: 'number',
            format: 'int64',
        },
        tenantId: {
            type: 'number',
            format: 'int64',
        },
        devOpsProject: {
            type: 'string',
            isNullable: true,
        },
        devOpsAreaPath: {
            type: 'string',
            isNullable: true,
        },
        companyCode: {
            type: 'string',
            isNullable: true,
        },
        projectCode: {
            type: 'string',
            isNullable: true,
        },
        organizationId: {
            type: 'number',
            format: 'int64',
        },
        organization: {
            type: 'Organization',
        },
    },
} as const;
