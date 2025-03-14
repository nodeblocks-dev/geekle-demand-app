import {api} from '@basaldev/blocks-frontend-sdk';
import {State} from '@basaldev/nodeblocks-frontend-domain-matching-app/dist/types';
export type CatalogApi = Pick<
  api.CatalogApi<ProductCustomFields>,
  'listProductsForActiveStatus' | 'getProduct' | 'listCategories' | 'listAttributes'
>;

type CompensationType = 'day' | 'hour' | 'month';

export type FilterChild = {
  label: string;
  value: string;
  groupName: string;
  checked?: boolean;
  children?: FilterChild[];
};
export type FilterChip = {
  label: string;
  value: string;
  groupName: string;
  checked?: boolean;
  children?: FilterChild[];
};
export type FilterOptions = {
  title: string;
  subtitle: string;
  columns: 1 | 2;
  value: string;
  children: Array<FilterChild>;
}[];

export interface Order {
  id: string;
  logoUrl: string;
  title: string;
  subtitle: string;
  date: string;
}

export interface ProductCustomFields {
  compensation_amount?: string;
  employment_type?: string;
  supports_remote_work?: boolean;
  compensation_type?: string;
  demand_user_info?: {
    customFields?: {
      compensation_amount?: number;
      compensation_type?: CompensationType;
      years_experience?: Record<string, string>;
    };
  };
  customer: {
    addressLine1?: string;
    addressLine2?: string;
    addressLine3?: string;
    phone?: string;
  };
}

export type ProductsResponse = api.PaginatedResponse<api.ProductResponse<ProductCustomFields>>;
export type ProductResponse = api.ProductResponse<ProductCustomFields>;

export type CatalogResponse = api.PaginatedResponse<api.CategoryResponse>;
export type Category = api.CategoryResponse;

export type TransformProductForProductItem = (product: ProductResponse) => Product;

export interface UserCustomFields {
  katakana_name?: string;
  profession_category_names?: string[];
  skills?: string[];
  years_experience?: object;
  compensation_type?: string;
  compensation_amount?: string;
  is_signup_wizard_complete?: boolean;
  gender?: string;
  qualifications?: object;
  birth_year?: string;
}

export interface CatalogFilter {
  label: string;
  groupName: string;
  command: 'co' | 'eq' | 'regex';
  /** Textual  */
  value: string;
  fields: string | string[];
}

export interface NBError {
  code: string;
  error?: unknown;
  httpCode?: number;
  message: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export type Pagination = {
  nextToken: string;
  previousToken: string;
  limit: number;
  count: number;
};

export type HeroBlock = {
  heroButtonText: any;
  heroByline: any;
  heroHref: any;
  heroImageUrl: any;
  heroScreenMode: any;
  heroSecondaryText: any;
  heroTertiaryText: any;
};

export type SearchByChipsBlock = {
  searchByChipsTitle: any;
  searchByChipsSubtitle: any;
  searchByChipsClassName: any;
  searchByChipsOnClickChip: any;
  searchByChipsSections: any;
};

export type HowToUseBlock = {
  howToUseTitle: any;
  howToUseSubtitle: any;
  howToUseItems: any;
  howToUseList: any;
};

export type FaqBlock = {
  faqTitle: any;
  faqSubtitle: any;
  faqQuestionsAndAnswers: any;
  faqs: any;
};

export type LandingPageListProducts = {
  landingPageListProductsTitle: any;
  landingPageListProductsSubtitle: any;
  landingPageListProductsData: any;
};

export type MyPageListProductsBlock = {
  myPageListProductsTitle: any;
  myPageListProductsData: any;
};

export type MeritsBlock = {
  meritsClasses: any;
  meritsSubtitle: any;
  meritsTitle: any;
  meritsButtonHref: any;
  meritsButtonText: any;
  meritsItems: any;
};

export type ProductDetailsLabels = {
  productDetailsLabels: {
    productDescription: string;
    productLocation: string;
  };
};

export type ProductDetailsActions = {
  productDetailsActions: {
    [key: string]: {
      label: string;
      onClick: () => void;
      className: string;
    };
  };
};

export type FooterBlock = {
  footerLogo: string;
  footerCopyright: string;
  footerItems: string[];
};
export interface BreadCrumbBlock {
  breadcrumbsItems: {label: string; href: string}[];
}

export type Product = {
  category?: string;
  compensation?: string;
  href: string;
  id: string;
  imageUrl: string;
  isNewProduct: boolean;
  isRemoteWork?: boolean;
  location?: string;
  organizationId: string;
  organizationName?: string;
  skills: string[];
  subtitle?: string;
  title: string;
  variants: unknown[];
};

export type SingleProduct = {
  companyLogo: string;
  companyName: string;
  productBannerImageUrl: string;
  productTags: {icon?: string; label: string}[];
  productHeaderTags: {
    color?: 'accent' | 'disabled' | 'mid-emphasis' | 'primary';
    fill?: 'solid' | 'outline';
    label: string;
  }[];
  productTitle: string;
  productDescription: string;
  productLocation: string;
  companyBannerLink: string;
};

export type OrderListPageProps = {
  orderListPageTitle: string;
};

export type SettingsPageProps = {
  settingsPageTitle: string;
  settingsPageChangeEmailTitle: string;
  settingsPageChangePasswordTitle: string;
  settingsPageDeactivateAccountTitle: string;
  settingsPageDeactivateAccountSuccessTitle: string;
};

export type MyPageJobActivityItems = {
  myPageJobActivityItems: {
    label: string;
    href: string;
    icon: string;
  }[];
};

export type SettingsItem = {
  icon: any;
  title: string;
  onClick: () => void;
};

export type SettingsProps = {
  settingsItems: SettingsItem[];
};

export type ListProductsProps = {
  listProductsNoFilterText: string;
  listProductsFilterLabel: string;
  listProductsSearchPlaceholder: string;
  listProductsFilterButtonHref: string;
  listProductFilterOptions: FilterOptions;
  onProductSearchKeyUp: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onProductSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onApplyProductFilters: (selectedFilters: FilterChild[]) => void;
  onResetProductFilters: () => void;
  onCheckboxSelectedProductFilters: (item: FilterChild, selectedFilters: FilterChild[]) => void;
};

export type SingleOrganization = {
  organizationName: string;
  organizationLogo: string;
  organizationDescription: string;
  organizationLocation: string;
  organizationWebsite: string;
};

export type OrganizationPageProps = {
  organizationPageTitle: string;
  singleOrganization: SingleOrganization;
};

export type ProfileQualificationsProps = {
  profileQualificationsTitle: string;
  profileQualificationsSubtitle: string;
  profileQualificationsInputOrder?: string[];
  profileQualificationsOnSubmit: () => void;
  profileQualificationsOnChange: () => void;
  profileQualificationsOnInvalid?: () => void;
};

export type ProfileEditUserProps = {
  profileEditUserTitle: string;
  profileEditUserSubtitle: string;
  profileEditUserInputOrder?: string[];
  profileEditUserOnSubmit: () => void;
  profileEditUserOnChange: () => void;
  profileEditUserOnInvalid?: () => void;
};

export type ProfileCompensationProps = {
  profileCompensationTitle: string;
  profileCompensationSubtitle: string;
  profileCompensationInputOrder?: string[];
  profileCompensationOnSubmit: () => void;
  profileCompensationOnChange: () => void;
  profileCompensationOnInvalid?: () => void;
};

export type ProfileSkillsProps = {
  profileSkillsTitle: string;
  profileSkillsSubtitle: string;
  profileSkillsInputOrder?: string[];
  profileSkillsOnSubmit: () => void;
  profileSkillsOnChange: () => void;
  profileSkillsOnInvalid?: () => void;
};

export type ReducedState = Omit<State, 'homeProducts' | 'products'>;

export type MatchingAppTemplateProps = MeritsBlock &
  FooterBlock &
  OrderListPageProps &
  SettingsPageProps &
  ListProductsProps &
  ProfileQualificationsProps &
  ProfileEditUserProps &
  ProfileCompensationProps &
  ProfileSkillsProps &
  BreadCrumbBlock &
  ProductDetailsLabels &
  OrganizationPageProps &
  ProductDetailsActions &
  MyPageJobActivityItems &
  MyPageListProductsBlock &
  LandingPageListProducts &
  FaqBlock &
  HowToUseBlock &
  SettingsProps &
  HeroBlock &
  SearchByChipsBlock &
  Middleware<UserCustomFields> &
  ReducedState & {
    rootClassName: string;
    children: any;
    defaultBlocks: any;
    currentPage: string;
    errors: NBError[];
    faqs: any[];
    logo: string;
    toastMessage?: string;
    attributes?: any[];
    categories?: any[];
    searchFilter: {
      keyword: string;
      keywordQuery: string;
      filterQuery: string;
      selectedFilters: any[];
    };
    // Are added domain
    onActionToggleMenu: (isMenuOpen: boolean) => void;
    organizationProducts: any;
    singleProduct: SingleProduct;
    orderList: Order[];
    productList: Product[];
    homeProducts: Product[];
  };
