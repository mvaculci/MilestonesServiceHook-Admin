/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getAuthStart({
        organization,
        username,
    }: {
        organization: string,
        username?: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/auth/start/{organization}',
            path: {
                'organization': organization,
            },
            query: {
                'username': username,
            },
        });
    }
    /**
     * @returns string OK
     * @throws ApiError
     */
    public static getAuthRedirect({
        organization,
        userName,
        code,
    }: {
        organization: string,
        userName: string,
        code?: string,
    }): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/auth/redirect/{organization}/{userName}',
            path: {
                'organization': organization,
                'userName': userName,
            },
            query: {
                'code': code,
            },
        });
    }
}
