/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $StringStringStringDateTime_f__AnonymousType88700259IEnumerableApiClientErrorFSharpListFSharpResult = {
    properties: {
        tag: {
            type: 'number',
            isReadOnly: true,
            format: 'int32',
        },
        isOk: {
            type: 'boolean',
            isReadOnly: true,
        },
        isError: {
            type: 'boolean',
            isReadOnly: true,
        },
        resultValue: {
            type: 'array',
            contains: {
                type: 'StringStringStringDateTime_f__AnonymousType88700259',
            },
            isReadOnly: true,
            isNullable: true,
        },
        errorValue: {
            type: 'array',
            contains: {
                type: 'ApiClientError',
            },
            isReadOnly: true,
            isNullable: true,
        },
    },
} as const;
