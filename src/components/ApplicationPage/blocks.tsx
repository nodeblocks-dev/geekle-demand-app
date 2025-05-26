import {Button, Modal, Typography} from '@basaldev/blocks-frontend-framework';
import {ProductDescriptionDetailBlockProps} from '@nodeblocks/frontend-view-product-block/dist/types';

type JobApplyModalProps = {
  open: boolean;
  onApply: () => void;
  onClose: () => void;
  name: string;
  applicantName: string;
};

export const JobApplyModal = ({open, onApply, onClose, name, applicantName}: JobApplyModalProps) => {
  return (
    <Modal
      displayModal={open}
      contentFill="fill"
      headerAlign="center"
      contentAlign="center"
      titleIcon="check_circle"
      title="求人への応募を確定しますか？"
      titleSize="S"
      paddingSize="M"
      contentPadding={true}
      description2={`応募を確定すると${applicantName}さんのプロフィールが企業に送信されます`}
      actionItems={[
        {
          actionItemType: 'modalButtonPair',
          layout: 'vertical',
          button2: {
            label: '閉じる',
            onClick: onClose,
            variant: 'outline',
            size: 'M',
            textWeight: 'normal',
          },
          button1: {
            label: '応募を確定',
            onClick: onApply,
            variant: 'solid',
            colorType: 'primary',
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
      content={
        <div className="job-apply-modal-content">
          <Typography>応募する求人</Typography>
          <Typography>{name}</Typography>
        </div>
      }
    />
  );
};

type JobApplySuccessModalProps = {
  open: boolean;
  onClose: () => void;
};

export const JobApplySuccessModal = ({open, onClose}: JobApplySuccessModalProps) => {
  return (
    <Modal
      displayModal={open}
      contentFill="fill"
      headerAlign="center"
      contentAlign="center"
      titleIcon="check_circle"
      title="応募が完了しました"
      titleSize="S"
      paddingSize="M"
      contentPadding={true}
      description2="企業担当者からの連絡をお待ちください。"
      actionItems={[
        {
          actionItemType: 'modalButton',
          label: '閉じる',
          onClick: onClose,
          variant: 'outline',
          colorType: 'secondary',
          size: 'M',
          textWeight: 'normal',
        },
      ]}
    />
  );
};

type JobLoginModalProps = {
  open: boolean;
  onClose: () => void;
  onSignUpRedirect: () => void;
  onLoginRedirect: () => void;
};

export const JobLoginModal = ({open, onClose, onSignUpRedirect, onLoginRedirect}: JobLoginModalProps) => {
  return (
    <Modal
      displayModal={open}
      contentFill="fill0"
      headerAlign="center"
      contentAlign="center"
      paddingSize="M"
      contentPadding={false}
      content={
        <div className="job-login-modal-content">
          <div className="job-login-modal-content-header">
            <Typography>求人に応募するには</Typography>
            <Typography color="brand">会員登録(無料)またはログイン</Typography>
            <Typography>が必要です</Typography>
          </div>
          <div className="job-login-modal-content-body">
            <Button size="S" width="full" fill="fill" onClick={onSignUpRedirect}>
              会員登録(無料)
            </Button>
            <Button size="S" width="full" onClick={onLoginRedirect}>
              ログイン
            </Button>
          </div>
          <Button size="S" width="full" onClick={onClose}>
            閉じる
          </Button>
        </div>
      }
    />
  );
};

export const ProductDescriptionDetailBlock: React.FC<ProductDescriptionDetailBlockProps & {extraValue?: string}> = ({
  className,
  value,
  extraValue,
  logo,
}) => {
  return (
    <div className={`nbb-description-detail-block ${className} nbb-description-detail-block-banner`}>
      <img src={logo} alt="logo" />
      <div>
        <Typography type="div" className={'nbb-description-detail-value'}>
          {value}
        </Typography>
        {extraValue && (
          <Typography type="div" className={'nbb-description-detail-value'}>
            {extraValue}
          </Typography>
        )}
      </div>
    </div>
  );
};

export type CompanyBannerProps = {
  companyName: string;
  link: string;
  productsCount?: number;
  logo?: string;
};

export const CompanyBanner: React.FC<CompanyBannerProps> = ({companyName, link, productsCount, logo}) => {
  return (
    <a className="nbb-company-banner" href={link}>
      <ProductDescriptionDetailBlock
        className="nbb-description-detail-border nbb-description-detail-rounded nbb-description-detail-padding-x nbb-description-detail-padding-y"
        value={companyName}
        extraValue={productsCount ? `募集中 : ${productsCount}件` : undefined}
        logo={logo}
      />
    </a>
  );
};
