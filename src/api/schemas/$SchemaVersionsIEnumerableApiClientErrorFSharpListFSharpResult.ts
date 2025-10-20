/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export const $SchemaVersionsIEnumerableApiClientErrorFSharpListFSharpResult = {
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
                type: 'SchemaVersions',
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
