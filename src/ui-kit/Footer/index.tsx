import './style.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {Footer as FooterBlock} from '@nodeblocks/frontend-footer-block';
import React from 'react';

import logo from '../../assets/logo.png';

export type FooterProps = {
  isHideLinks?: boolean;
  includeSpacer?: boolean;
};

export const Footer = ({isHideLinks = false, includeSpacer = false}: FooterProps) => {
  return (
    <React.Fragment>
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
      {includeSpacer ? <div className="footer-spacer" /> : null}
    </React.Fragment>
  );
};
