/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Project } from '../models/Project';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProjectService {
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static postProject({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: Project,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/Project/{organization}',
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
    public static deleteProject({
        organization,
        id,
    }: {
        organization: string,
        id?: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/Project/{organization}',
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
    public static getProject({
        organization,
    }: {
        organization: string,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Project/{organization}',
            path: {
                'organization': organization,
            },
        });
    }
    /**
     * @returns any OK
     * @throws ApiError
     */
    public static putProject({
        organization,
        requestBody,
    }: {
        organization: string,
        requestBody?: Project,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/Project/{organization}',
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
    public static getProject1({
        organization,
        id,
    }: {
        organization: string,
        id: number,
    }): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/Project/{organization}/{id}',
            path: {
                'organization': organization,
                'id': id,
            },
        });
    }
}
