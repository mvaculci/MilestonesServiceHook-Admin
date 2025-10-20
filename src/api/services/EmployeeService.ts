/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Employee } from '../models/Employee';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class EmployeeService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getEmployeeHtml({
        organization,
    }: {
        organization: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Employee/html/{organization}',
            path: {
                'organization': organization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static getEmployeeAuth({
        organization,
    }: {
        organization: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Employee/auth/{organization}',
            path: {
                'organization': organization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static postEmployee({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: Employee,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/Employee/{organization}',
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
    public static deleteEmployee({
        organization,
        id,
    }: {
        organization: string,
        id?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/Employee/{organization}',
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
    public static getEmployee({
        organization,
    }: {
        organization: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Employee/{organization}',
            path: {
                'organization': organization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static putEmployee({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: Employee,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/Employee/{organization}',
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
    public static getEmployee1({
        organization,
        id,
    }: {
        organization: string,
        id: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Employee/{organization}/{id}',
            path: {
                'organization': organization,
                'id': id,
            },
        });
    }
}
