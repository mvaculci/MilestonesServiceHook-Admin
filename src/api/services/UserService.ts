/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { User } from '../models/User';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static postUser({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: User,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/User/{organization}',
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
    public static deleteUser({
        organization,
        id,
    }: {
        organization: string,
        id?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/User/{organization}',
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
    public static getUser({
        organization,
    }: {
        organization: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/User/{organization}',
            path: {
                'organization': organization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static putUser({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: User,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/User/{organization}',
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
    public static getUserLogout(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/User/logout',
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getUser1({
        organization,
        id,
    }: {
        organization: string,
        id: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/User/{organization}/{id}',
            path: {
                'organization': organization,
                'id': id,
            },
        });
    }
}
