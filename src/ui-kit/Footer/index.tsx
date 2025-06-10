import './style.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {Breadcrumbs} from '@nodeblocks/frontend-breadcrumb-block';
import {Footer as FooterBlock} from '@nodeblocks/frontend-footer-block';

import logo from '../../assets/logo.svg';
import cx from '../../utils/cx';

type BreadcrumbItem = {
  label: string;
  url: string;
};

export type FooterProps = {
  hideOnMobile?: boolean;
  isHideLinks?: boolean;
  includeSpacer?: boolean;
  breadcrumbs?: BreadcrumbItem[];
};

export const Footer = ({
  breadcrumbs,
  isHideLinks = false,
  includeSpacer = false,
  hideOnMobile = false,
}: FooterProps) => {
  return (
    <div className={cx('footer', hideOnMobile && 'footer-hidden')}>
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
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
    </div>
  );
};
