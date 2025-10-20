/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Organization } from './Organization';
export type Project = {
    id?: number;
    tenantId?: number;
    devOpsProject?: string | null;
    devOpsAreaPath?: string | null;
    companyCode?: string | null;
    projectCode?: string | null;
    organizationId?: number;
    organization?: Organization;
};

