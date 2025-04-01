import {CustomProduct} from '../../types/product';

export type MyPageResultData = {
  products: CustomProduct[];
  onRedirect: (url: string) => void;
};
