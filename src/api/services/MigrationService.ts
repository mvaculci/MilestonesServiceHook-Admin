/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SchemaVersionsIEnumerableApiClientErrorFSharpListFSharpResult } from '../models/SchemaVersionsIEnumerableApiClientErrorFSharpListFSharpResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class MigrationService {
    /**
     * @returns SchemaVersionsIEnumerableApiClientErrorFSharpListFSharpResult OK
     * @throws ApiError
     */
    public static getMigrationSchemaversions(): CancelablePromise<SchemaVersionsIEnumerableApiClientErrorFSharpListFSharpResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Migration/schemaversions',
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static getMigrationResources(): CancelablePromise<Array<string>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Migration/resources',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getMigrationLogmigrations(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Migration/logmigrations',
        });
    }
}
