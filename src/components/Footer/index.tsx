import {Typography} from '@basaldev/blocks-frontend-framework';
import {Footer as FooterBlock} from '@nodeblocks/frontend-footer-block';

import logo from '../../assets/logo.png';

export type FooterProps = {
  isHideLinks?: boolean;
};

export const Footer = ({isHideLinks = false}: FooterProps) => {
  return (
    <FooterBlock
      className="footer"
      logoSrc={logo}
      copyright={`© ${new Date().getFullYear()} Geekle`}
      items={
        isHideLinks
          ? []
          : [
              <Typography size="S" color="text-on-primary">
                Geekleについて
              </Typography>,
              <Typography size="S" color="text-on-primary">
                運営会社
              </Typography>,
            ]
      }
    />
  );
};
