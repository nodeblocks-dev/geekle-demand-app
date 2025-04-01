import {api} from '@basaldev/blocks-frontend-sdk';

export type ApplicationUserInfo = {
  contact_name: string;
  contact_email_address: string;
  contact_phone_number: string;
  agree_to_terms_of_use: boolean;
};

export type OrganizationCustomFields = {
  application_user_info: ApplicationUserInfo;
  capital_range: string;
  company_registration_form_completed: boolean;
  representative_person_name: string;
  establishment_date: string;
  industry: string;
  industry_category: string;
  business_operations: string;
  organization_summary: string;
  upcoming_hiring_positions: string;
};

export enum AuditStatus {
  WAITING_FOR_REVIEW = 'waiting_for_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  IN_REVIEW = 'in_review',
  CHANGE_REQUESTED = 'change_requested',
  WAITING_FOR_CHANGE_REVIEW = 'waiting_for_change_review',
}

export type CustomOrganization = api.OrganizationResponse<OrganizationCustomFields>;
