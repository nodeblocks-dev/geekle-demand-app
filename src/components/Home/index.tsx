import {type api} from '@basaldev/blocks-frontend-sdk';

import {ProductCustomFields} from '../../types/product';
import {FAQ, Hero, HowToUse, Merits, Products, SearchByChips} from './blocks';
type HomePageProps = {
  products: api.ProductResponse<ProductCustomFields>[];
  attributes: api.AttributeResponse[];
  onRedirect: (url: string) => void;
};

export const HomePage = ({onRedirect, products, attributes}: HomePageProps) => {
  return (
    <>
      <Hero onRedirect={onRedirect} />
      <Merits onRedirect={onRedirect} />
      <Products data={products} onRedirect={onRedirect} />
      <SearchByChips attributes={attributes} />
      <HowToUse />
      <FAQ />
    </>
  );
};
