import {CustomProduct} from '../../types/product';

export type PositionShowData = {
  isLoggedIn: boolean;
  onApply: (product: CustomProduct) => Promise<void>;
  onRedirect: (url: string) => void;
  product: CustomProduct;
  productsCount: number;
  modal: 'apply' | 'login' | 'success' | undefined;
  handleSetModal: (modal: 'apply' | 'login' | 'success' | undefined) => void;
  isApplied: boolean;
  applicantName: string;
};
