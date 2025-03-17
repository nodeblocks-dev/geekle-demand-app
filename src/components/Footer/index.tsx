import {Typography} from '@basaldev/blocks-frontend-framework';
import {Footer as FooterBlock} from '@nodeblocks/frontend-footer-block';

import logo from '../../assets/logo.png';

export const Footer = () => {
  return (
    <FooterBlock
      className="footer"
      logoSrc={logo}
      copyright={`© ${new Date().getFullYear()} Geekle`}
      items={[
        <Typography size="S" color="text-on-primary">
          Geekleについて
        </Typography>,
        <Typography size="S" color="text-on-primary">
          運営会社
        </Typography>,
      ]}
    />
  );
};
