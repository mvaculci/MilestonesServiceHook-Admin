/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MessageInfo } from './MessageInfo';
import type { WorkItemResource } from './WorkItemResource';
export type AzureDevOpsEvent = {
    eventType?: string | null;
    resource?: WorkItemResource;
    message?: MessageInfo;
    createdDate?: string;
};

