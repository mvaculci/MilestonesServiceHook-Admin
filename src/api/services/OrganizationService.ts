/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Organization } from '../models/Organization';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrganizationService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static postOrganization({
        requestBody,
    }: {
        requestBody?: Organization,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/Organization',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getOrganization({
        offset,
        limit,
    }: {
        offset?: number,
        limit?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Organization',
            query: {
                'offset': offset,
                'limit': limit,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static deleteOrganization({
        organization,
        id,
    }: {
        organization: string,
        id?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/Organization/{organization}',
            path: {
                'organization': organization,
            },
            query: {
                'id': id,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getOrganization1({
        organization,
    }: {
        organization: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Organization/{organization}',
            path: {
                'organization': organization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static putOrganization({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: Organization,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/Organization/{organization}',
            path: {
                'organization': organization,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getOrganization2({
        organization,
        id,
    }: {
        organization: string,
        id: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Organization/{organization}/{id}',
            path: {
                'organization': organization,
                'id': id,
            },
        });
    }
}
