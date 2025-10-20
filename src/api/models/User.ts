/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Organization } from './Organization';
export type User = {
    id?: number;
    organizationId?: number;
    username?: string | null;
    password?: string | null;
    isAdmin?: boolean;
    organization?: Organization;
};

