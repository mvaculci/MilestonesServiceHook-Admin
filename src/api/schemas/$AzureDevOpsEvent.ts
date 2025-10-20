/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $AzureDevOpsEvent = {
    properties: {
        eventType: {
            type: 'string',
            isNullable: true,
        },
        resource: {
            type: 'WorkItemResource',
        },
        message: {
            type: 'MessageInfo',
        },
        createdDate: {
            type: 'string',
            format: 'date-time',
        },
    },
} as const;
