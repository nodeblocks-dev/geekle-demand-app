import {SignUpWizardRoutes} from '../../routes';
import {Attribute, Category} from '../../types/common';
import {CustomUser, UpdateUser} from '../../types/user';

export type SignUpWizardResultData = {
  onUpdate: (values: UpdateUser) => Promise<boolean>;
  onRedirect: (url: string) => void;
  categories: Category[];
  attributes: Attribute[];
  page: SignUpWizardRoutes;
  isUpdate: boolean;
  user?: CustomUser;
};
