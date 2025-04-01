import {Attribute} from '../../types/common';
import {CustomProduct} from '../../types/product';

export type HomeResultData = {
  attributes: Attribute[];
  products: CustomProduct[];
  onRedirect: (url: string) => void;
};
