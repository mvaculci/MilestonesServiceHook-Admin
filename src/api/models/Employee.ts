/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Organization } from './Organization';
export type Employee = {
    id?: number;
    employeeId?: number;
    username?: string | null;
    accessToken?: string | null;
    refreshToken?: string | null;
    expiresOn?: string | null;
    organizationId?: number;
    isAuthenticated?: boolean;
    organization?: Organization;
};

