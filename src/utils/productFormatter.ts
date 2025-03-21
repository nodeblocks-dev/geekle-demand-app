import {ProductCardProps} from '@basaldev/blocks-frontend-framework';
import {api} from '@basaldev/blocks-frontend-sdk';
import {ViewProductSections} from '@nodeblocks/frontend-view-product';

import {fallbackImage} from '../constants';
import {routes} from '../routes';
import {translations} from '../translations';
import {ProductCustomFields} from '../types/product';
import {isTheSameDay} from './dateFormatter';
import {formatCompensation} from './textFormatter';

export const formatProductsList = (
  products: api.ProductResponse<ProductCustomFields>[],
  onRedirect: (url: string) => void,
): ProductCardProps[] => {
  return products.map(product => {
    return {
      labels: {
        chips: {
          ...(isTheSameDay(product?.createdAt, new Date().toISOString()) ? {newProduct: '新着'} : {}),
          ...(product.customFields?.supports_remote_work ? {remoteWork: 'リモートワーク'} : {}),
        },
        tags: {
          category: translations.categories[product?.category?.name as keyof typeof translations.categories],
          ...(product.customFields?.supports_remote_work ? {remoteWork: 'フルリモート'} : {}),
          compensation: formatCompensation(
            product.customFields?.compensation_amount || '',
            product.customFields?.compensation_type || '',
          ),
          location: product.organization?.addressLine1 || '-',
          //todo: check if unique skills are available
          skills: Array.isArray(product.attributes[0]?.value)
            ? [
                ...new Set(
                  product.attributes[0]?.value.map(
                    skill => product?.attributes[0]?.items?.find(item => item.key === skill)?.value || '-',
                  ),
                ),
              ]
            : [],
        },
      },
      subtitleImageUrl: product.organization?.logoImageUri || '',
      href: routes.positiondId(product.id),
      imageUrl: product?.images?.[0]?.url || fallbackImage,
      onNavigate: () => onRedirect(routes.positiondId(product.id)),
      subtitle: product?.organization?.name || '-',
      title: product.name,
      summary: product.description,
    };
  });
};

export const formatProduct = (product: api.ProductResponse<ProductCustomFields>): ViewProductSections => {
  return {
    organization: {
      organizationName: product?.organization?.name,
      organizationLogoUrl: product?.organization?.pictureUrl,
      organizationBannerLink: routes.organizationById(product?.organizationId),
    },
    image: {
      imageUrl: product?.images?.[0]?.url || fallbackImage,
    },
    header: {
      chips: [
        ...(isTheSameDay(product?.createdAt, new Date().toISOString())
          ? [{color: 'accent' as const, label: '新着'}]
          : []),
        ...(product?.customFields?.supports_remote_work ? [{fill: 'outline' as const, label: 'リモートワーク'}] : []),
      ],
      title: product?.name,
    },
    content: {
      tags: [
        {
          icon: 'people_outline',
          label: translations.categories[product?.category?.name as keyof typeof translations.categories],
        },

        {
          icon: 'money',
          label: formatCompensation(
            product.customFields?.compensation_amount || '',
            product.customFields?.compensation_type || '',
          ),
        },
        {
          icon: 'map',
          label: `${product?.organization?.addressLine2 || ''}`,
        },
        ...(product?.customFields?.supports_remote_work ? [{icon: 'home_work' as const, label: 'フルリモート'}] : []),
        {
          icon: 'code',
          label: Array.isArray(product.attributes[0]?.value)
            ? [
                ...new Set(
                  product.attributes[0]?.value.map(
                    skill => product?.attributes[0]?.items?.find(item => item.key === skill)?.value || '-',
                  ),
                ),
              ]
            : [],
        },
      ],
      sections: [
        {
          icon: 'sticky_note_2',
          label: '業務内容',
          value: product?.customFields?.position_requirements,
        },
        {
          icon: 'home_work',
          label: '募集要項',
          value: product?.description,
        },
        {
          label: '勤務地',
          value: `${product?.organization?.addressLine1 || ''} ${product?.organization?.addressLine2 || ''}`,
          className: 'nbb-description-detail-alt',
        },
        {
          label: '勤務時間',
          value: `${product?.customFields?.work_start_time || '-'}〜${product?.customFields?.work_end_time || '-'}`,
          className: 'nbb-description-detail-alt',
        },
        {
          label: '待遇・福利厚生',
          value: product?.customFields?.work_compensation,
          className: 'nbb-description-detail-ghost',
        },
      ],
    },
  };
};
