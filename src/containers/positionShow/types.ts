import {CustomProduct} from '../../types/product';

export type PositionShowResultData = {
  isLoggedIn: boolean;
  onApply: (product: CustomProduct) => Promise<void>;
  onRedirect: (url: string) => void;
  product?: CustomProduct;
  productsCount: number;
  isUserApplied: boolean;
};
