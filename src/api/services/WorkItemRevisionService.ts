/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WorkItemRevisionService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getWorkItemRevision({
        organization,
        id,
    }: {
        organization: string,
        id?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/WorkItemRevision/{organization}',
            path: {
                'organization': organization,
            },
            query: {
                'id': id,
            },
        });
    }
}
