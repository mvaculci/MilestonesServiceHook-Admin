/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AzureDevOpsEvent } from '../models/AzureDevOpsEvent';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WorkItemCommentedOnService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static postWorkItemCommentedOn({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: AzureDevOpsEvent,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/WorkItemCommentedOn/{organization}',
            path: {
                'organization': organization,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
