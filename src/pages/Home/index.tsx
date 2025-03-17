import {type api} from '@basaldev/blocks-frontend-sdk';

import {CustomProduct} from '../../types/product';
import {FAQ, Hero, HowToUse, Merits, Products, SearchByChips} from './blocks';
type HomePageProps = {
  onRedirect: (url: string) => void;
  products: CustomProduct[];
  attributes: api.AttributeResponse[];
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
