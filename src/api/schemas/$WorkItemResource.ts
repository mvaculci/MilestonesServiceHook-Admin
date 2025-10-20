/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $WorkItemResource = {
    properties: {
        id: {
            type: 'number',
            format: 'int32',
        },
        rev: {
            type: 'number',
            format: 'int32',
        },
        fields: {
            type: 'dictionary',
            contains: {
                properties: {
                },
            },
            isNullable: true,
        },
        url: {
            type: 'string',
            isNullable: true,
        },
    },
} as const;
