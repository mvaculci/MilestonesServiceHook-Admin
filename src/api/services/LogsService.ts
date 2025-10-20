/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StringStringStringDateTime_f__AnonymousType88700259IEnumerableApiClientErrorFSharpListFSharpResult } from '../models/StringStringStringDateTime_f__AnonymousType88700259IEnumerableApiClientErrorFSharpListFSharpResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LogsService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteLogs({
        id,
    }: {
        id?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/Logs',
            query: {
                'id': id,
            },
        });
    }
    /**
     * @returns StringStringStringDateTime_f__AnonymousType88700259IEnumerableApiClientErrorFSharpListFSharpResult OK
     * @throws ApiError
     */
    public static getLogs(): CancelablePromise<StringStringStringDateTime_f__AnonymousType88700259IEnumerableApiClientErrorFSharpListFSharpResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Logs',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getLogsQuery({
        offset,
        limit,
        sourceContext,
        workItemId,
        revision,
        employee,
        organization,
    }: {
        offset?: number,
        limit?: number,
        sourceContext?: string,
        workItemId?: number,
        revision?: number,
        employee?: string,
        organization?: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Logs/query',
            query: {
                'offset': offset,
                'limit': limit,
                'sourceContext': sourceContext,
                'workItemId': workItemId,
                'revision': revision,
                'employee': employee,
                'organization': organization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getLogsHtml({
        offset,
        limit,
        sourceContext,
        workItemId,
        revision,
        employee,
    }: {
        offset?: number,
        limit?: number,
        sourceContext?: string,
        workItemId?: number,
        revision?: number,
        employee?: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Logs/html',
            query: {
                'offset': offset,
                'limit': limit,
                'sourceContext': sourceContext,
                'workItemId': workItemId,
                'revision': revision,
                'employee': employee,
            },
        });
    }
}
