import {api} from '@basaldev/blocks-frontend-sdk';

export type YearsExperienceMap = {
  [key: string]: string;
};

export type UserCustomFields = {
  katakana_name: string;
  profession_category_names: string[];
  skills: string[];
  years_experience: YearsExperienceMap;
  compensation_type: string;
  compensation_amount: string;
};

export type CustomUser = api.UserResponse<UserCustomFields>;
