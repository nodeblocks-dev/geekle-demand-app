import {Product} from '@basaldev/nodeblocks-frontend-domain-matching-app';
import {AttributeSelection} from '@nodeblocks/frontend-attribute-select-block';
import {BasicInformation} from '@nodeblocks/frontend-basic-information-block';
import {Breadcrumbs} from '@nodeblocks/frontend-breadcrumb-block';
import {FAQ} from '@nodeblocks/frontend-faq-block';
import {FilterList} from '@nodeblocks/frontend-filter-list-block';
import {FilterSearchPanel} from '@nodeblocks/frontend-filter-search-panel-block';
import {Footer} from '@nodeblocks/frontend-footer-block';
import {Hero} from '@nodeblocks/frontend-hero-block';
import {HowToUse} from '@nodeblocks/frontend-how-to-use-block';
import {JobActivity} from '@nodeblocks/frontend-job-activity-block';
import {ListOrder} from '@nodeblocks/frontend-list-order-block';
import {Order} from '@nodeblocks/frontend-list-order-block/dist/order-list';
import * as ProductList from '@nodeblocks/frontend-list-products-block';
import {Merits} from '@nodeblocks/frontend-merits-block';
import {Navbar} from '@nodeblocks/frontend-navbar-block';
import {SearchByChip} from '@nodeblocks/frontend-search-by-chip-block';
import {Settings} from '@nodeblocks/frontend-settings-block';
import {SideNavigation} from '@nodeblocks/frontend-side-navigation-block';
import {SignInBlock} from '@nodeblocks/frontend-sign-in-block';
import SignUpBlock from '@nodeblocks/frontend-sign-up-block';
import {ViewOrder} from '@nodeblocks/frontend-view-order-block';
import {ViewOrganization} from '@nodeblocks/frontend-view-organization';
import {ViewProduct} from '@nodeblocks/frontend-view-product';

import {FilterChild, FilterChip, FilterOptions, SettingsItem, SingleProduct} from './def_types';

export type DefaultBlocks = {
  [x: string]: React.FC<any>;
};

function LoggedOutNavbar({
  logo,
  onClickToggleMenu,
  isMenuOpen,
}: {
  isMenuOpen: boolean;
  logo: string;
  onClickToggleMenu: (value: boolean) => void;
}) {
  return (
    <Navbar>
      <Navbar.Left>
        <a className="nbb-logo" href="/">
          <img width="127px" src={logo} alt="logo" />
        </a>
      </Navbar.Left>
      <Navbar.Right>
        <a href="/login" className="nbb-button ghost">
          ログイン
        </a>
        <a href="/sign-up" className="nbb-button primary">
          無料登録
        </a>
        <button className="nbb-button transparent" onClick={() => onClickToggleMenu(!isMenuOpen)}>
          <span className="material-symbols-outlined">menu</span>
        </button>
      </Navbar.Right>
    </Navbar>
  );
}

function LoggedInNavbar({
  logo,
  onClickToggleMenu,
  isMenuOpen,
}: {
  isMenuOpen: boolean;
  logo: string;
  onClickToggleMenu: (value: boolean) => void;
}) {
  return (
    <Navbar>
      <Navbar.Left>
        <a href="/">
          <img width="127px" src={logo} alt="logo" />
        </a>
      </Navbar.Left>
      <Navbar.Right>
        <a href="/chat" className="nbb-button">
          <span className="material-symbols-outlined">chat</span>
        </a>

        <button className="nbb-button transparent" onClick={() => onClickToggleMenu(!isMenuOpen)}>
          <span className="material-symbols-outlined">menu</span>
        </button>
      </Navbar.Right>
    </Navbar>
  );
}

function MatchingAppSideNavigation({
  isMenuOpen,
  setIsMenuOpen,
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
  isLoggedIn?: boolean;
}) {
  return (
    <SideNavigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
      <a className="username primary" key="username" href="/profile">
        <span className="material-symbols-outlined filled">emoji_emotions</span>
        <span>岩田花子さん</span>
      </a>
      <a key="positions" href="/positions">
        <span className="material-symbols-outlined">search</span>
        <span>求人検索</span>
      </a>
      <a key="job-applications" href="/job-applications">
        <span className="material-symbols-outlined">front_hand</span>
        <span>応募</span>
      </a>
      <a key="profile" href="/profile">
        <span className="material-symbols-outlined">person</span>
        <span>プロフィール</span>
      </a>
      <a key="settings" href="/settings">
        <span className="material-symbols-outlined">settings</span>
        <span>設定</span>
      </a>
      <a key="settings" href="/logout">
        <span className="material-symbols-outlined">logout</span>
        <span>ログアウト</span>
      </a>
    </SideNavigation>
  );
}

export function MatchingMerit(props: any) {
  return <Merits {...props} />;
}

export function LandingPageProductList(props: {data: any; title: string; subtitle: string}) {
  return (
    <ProductList.Root>
      <ProductList.GridLayout title={props.title} subtitle={props.subtitle} data={props.data} />
    </ProductList.Root>
  );
}

export function MyPageProductList(props: {data: any; title: string}) {
  return (
    <div className="my-page-products">
      <ProductList.Root>
        <ProductList.GridLayout title={props.title} data={props.data} />
      </ProductList.Root>
    </div>
  );
}

export function CustomSettings(props: {title: string; items: SettingsItem[]}) {
  return (
    <>
      <Settings title={props.title} items={props.items}>
        {({defaultBlocks}) => {
          return {
            blocks: {
              ...defaultBlocks,
            },
          };
        }}
      </Settings>
      <Settings
        title=""
        items={[
          {
            icon: 'warning' as any,
            title: 'Delete Account',
            onClick: () => console.log('基本情報'),
          },
        ]}
      >
        {({defaultBlocks}) => {
          return {
            blocks: {
              ...defaultBlocks,
            },
          };
        }}
      </Settings>
    </>
  );
}

function OrgDetails() {
  return <ViewOrganization />;
}

function UpdateUserInfo({
  title,
  subtitle,
  defaultValues,
  onSubmit,
  onChange,
  onInvalid,
}: {
  title: string;
  subtitle: string;
  defaultValues: {
    NameInput: string;
    FuriganaInput: string;
    PostalCodeInput: string;
    PrefectureSelect: string;
    CityInput: string;
    AddressInput: string;
    PhoneInput: string;
  };
  onSubmit: (data: unknown) => void;
  onChange: (data: unknown) => void;
  onInvalid: (data: unknown) => void;
  AddressInput: string;
  PhoneInput: string;
}) {
  return (
    <BasicInformation
      onSubmit={onSubmit}
      onChange={onChange}
      onInvalid={onInvalid}
      title={title}
      subtitle={subtitle}
      defaultValues={defaultValues}
    />
  );
}

function OrderDetails() {
  return <ViewOrder />;
}

function ProductDetails(props: {labels: any; data: SingleProduct; children?: any; actions: any}) {
  return <ViewProduct {...props} />;
}
function UpdateQualifications({
  title,
  subtitle,
  inputOrder,
  onSubmit,
  onChange,
  onInvalid,
}: {
  title: string;
  subtitle: string;
  inputOrder: string[];
  onSubmit: (data: unknown) => void;
  onChange: (data: unknown) => void;
  onInvalid: (data: unknown) => void;
}) {
  return (
    <AttributeSelection
      onSubmit={onSubmit}
      onChange={onChange}
      inputOrder={inputOrder}
      title={title}
      subtitle={subtitle}
      columns={1}
    />
  );
}
function UpdateSkills({
  title,
  subtitle,
  inputOrder,
  onSubmit,
  onChange,
  onInvalid,
}: {
  title: string;
  subtitle: string;
  inputOrder: string[];
  onSubmit: (data: unknown) => void;
  onChange: (data: unknown) => void;
  onInvalid: (data: unknown) => void;
}) {
  return (
    <AttributeSelection
      onSubmit={onSubmit}
      onChange={onChange}
      inputOrder={inputOrder}
      title={title}
      subtitle={subtitle}
      columns={2}
    />
  );
}

function ProductFilterList(props: {
  options: FilterOptions;
  selectedFilters: FilterChip[];
  resetButtonLabel: string;
  submitButtonLabel: string;
  onApplyFilters: (selectedFilters: FilterChild[]) => void;
  onResetFilters: () => void;
  onCheckboxSelected: (item: FilterChild, selectedFilters: FilterChild[]) => void;
  children?: any;
}) {
  return <FilterList {...props} />;
}
function FilterProducts(props: {
  onClickRemoveFilter: (filter: FilterChip) => void;
  onSearchChange: () => void;
  onKeyPressUp: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  defaultSearchValue: string;
  noFilterText: string;
  filterLabel: string;
  searchPlaceholder: string;
  filters: FilterChip[];
  children?: any;
}) {
  return <FilterSearchPanel {...props} />;
}

function ListProducts({title, products}: {title: string; products: Product[]}) {
  return (
    <ProductList.Root>
      <ProductList.GridLayout topBottomPaddingSize="none" title={title} data={products} />
    </ProductList.Root>
  );
}

function Login({
  onActionLogin,
  afterLogin,
}: {
  onActionLogin: (data: {email: string; password: string}) => void;
  afterLogin: () => void;
}) {
  return (
    <SignInBlock
      onSubmit={event => {
        // FIXME - Sign in block
        const formEvent = event as unknown as HTMLFormElement;
        if (formEvent) {
          formEvent.preventDefault();
          onActionLogin(loginEventTransformer(formEvent));
          afterLogin();
        }
      }}
    />
  );
}
function SignUpForm() {
  return <SignUpBlock />;
}

function CustomOrderList(props: {
  orders: Order[];
  hasMore: boolean;
  onClickOrder?: (order: Order) => void;
  onClickLoadMore?: () => void;
  children?: any;
  isLoadingList?: boolean;
}) {
  return <ListOrder {...props} />;
}

export const defaultBlocks: DefaultBlocks = {
  LoggedInNavbar: LoggedInNavbar,
  LoggedOutNavbar: LoggedOutNavbar,
  SideNavigation: MatchingAppSideNavigation,
  Toast: () => {
    console.log('Toast');
    return null;
  },
  JobActivity: JobActivity,
  ListProducts: ListProducts,
  LandingPageProductList: LandingPageProductList,
  MyPageProductList: MyPageProductList,
  Hero: Hero,
  Footer: Footer,
  Merits: Merits,
  SearchByChip: SearchByChip,
  HowToUse: HowToUse,
  FAQ: FAQ,
  Login: Login,
  PasswordRequestRequest: () => <div>defaultPasswordRequestRequest </div>,
  PasswordRequestSubmit: () => <div>defaultPasswordRequestSubmit </div>,
  PasswordChangeSubmit: () => <div>defaultPasswordChangeSubmit </div>,
  LogoutMessage: () => <div>defaultLogoutMessage </div>,
  SignupForm: SignUpForm,
  UserProfile: UpdateUserInfo,
  UpdateDesiredCompensation: () => <div>defaultUpdateDesiredCompensation </div>,
  UpdateQualifications: UpdateQualifications,
  UpdateSkills: UpdateSkills,
  FilterList: ProductFilterList,
  FilterProducts: FilterProducts,
  UpdateUserInfo: UpdateUserInfo,
  ProductDetails: ProductDetails,
  OrderDetails: OrderDetails,
  ListOrder: CustomOrderList,
  OrgDetails: OrgDetails,
  UserSettings: CustomSettings,
  PageTitle: ({text}: {text: string}) => <div className="nbb-page-title">{text}</div>,
  Breadcrumbs: Breadcrumbs,
  ListChats: () => <div>defaultListChats </div>,
  ChatNavbar: () => <div>defaultChatNavbar </div>,
  ChatContent: () => <div>defaultChatContent </div>,
  ChatForm: () => <div>defaultChatForm </div>,
};

type ChildrenProps = {
  defaultBlocks: DefaultBlocks;
};

export function setBlocks(
  defaultBlocks: DefaultBlocks,
  defaultOptions: any,
  children?: (props: ChildrenProps) =>
    | (any & {
        blocks: {[x: string]: any};
        orderList: string[];
      })
    | object
    | any[],
): {
  blocks: DefaultBlocks;
  [key: string]: any;
} {
  let currentChildren = children;
  if (Array.isArray(children)) {
    const functionChild = children.find(child => typeof child === 'function');
    if (!functionChild) {
      return {blocks: defaultBlocks};
    }
    currentChildren = functionChild;
  }
  if (typeof currentChildren !== 'function') {
    return {blocks: defaultBlocks};
  }

  const results: {
    blocks?: {[x: string]: any};
    [key: string]: any;
  } = currentChildren ? currentChildren({defaultBlocks, ...defaultOptions}) : {blocks: {}, ...defaultOptions};

  const customBlocks = results.blocks || {};
  const additionalBlocks = Object.fromEntries(Object.entries(customBlocks).filter(([key]) => !defaultBlocks[key]));
  return {
    ...results,
    blocks: {
      ...additionalBlocks,
      ...Object.fromEntries(
        Object.entries(defaultBlocks).map(([key, defaultComponent]) => [key, customBlocks[key] || defaultComponent]),
      ),
    },
  };
}
