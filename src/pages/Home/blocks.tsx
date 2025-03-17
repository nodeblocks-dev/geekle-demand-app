import './styles.css';

import {ProductCard, ProductCardProps} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import {FAQ as FAQBlock} from '@nodeblocks/frontend-faq-block';
import {Hero as HeroBlock} from '@nodeblocks/frontend-hero-block';
import {HowToUse as HowToUseBlock} from '@nodeblocks/frontend-how-to-use-block';
import * as ProductListBlock from '@nodeblocks/frontend-list-products-block';
import * as MeritBlock from '@nodeblocks/frontend-merits-block';
import {SearchByChip as SearchByChipBlock} from '@nodeblocks/frontend-search-by-chip-block';

import heroImage from '../../assets/hero_image.png';
import MeritFirst from '../../assets/merit_first.png';
import MeritSecond from '../../assets/merit_second.png';
import MeritThird from '../../assets/merit_third.png';
import {routes} from '../../routes';
import {translations} from '../../translations';
import {CustomProduct} from '../../types/product';

export type MeritsProps = {
  onRedirect: (path: string) => void;
};

export const Merits = ({onRedirect}: MeritsProps) => {
  const handleRedirect = () => {
    onRedirect(routes.signUp);
  };

  return (
    <MeritBlock.Root>
      <MeritBlock.Header>
        <MeritBlock.Subtitle className="sub-title">MERIT</MeritBlock.Subtitle>
        <MeritBlock.Title>
          エンジニアに選ばれる
          <br />
          ３つのメリット
        </MeritBlock.Title>
      </MeritBlock.Header>
      <MeritBlock.Content>
        <MeritBlock.Item gapSize="M">
          <MeritBlock.Image imageUrl={MeritFirst} />
          <MeritBlock.Text size="2XL" type="heading">
            Geekleだけの<span className="blue-text">限定求人</span>
          </MeritBlock.Text>
          <MeritBlock.Text className="sub-text">
            Geekleだけで限定求人も多数。条件の良いプロジェクトが揃っています。
          </MeritBlock.Text>
        </MeritBlock.Item>
        <MeritBlock.Item>
          <MeritBlock.Image imageUrl={MeritSecond} />
          <MeritBlock.Text size="2XL" type="heading">
            <span className="blue-text">プロジェクト単位</span>で応募可能
          </MeritBlock.Text>
          <MeritBlock.Text className="sub-text">
            気になるプロジェクトを見つけたら、ボタンをタップするだけでカンタンに応募！
          </MeritBlock.Text>
        </MeritBlock.Item>
        <MeritBlock.Item>
          <MeritBlock.Image imageUrl={MeritThird} />
          <MeritBlock.Text size="2XL" type="heading">
            仕事内容を<span className="blue-text">チャット</span>で確認
          </MeritBlock.Text>
          <MeritBlock.Text className="sub-text">事前のコミュニケーションで、ミスマッチングも防ぎます。</MeritBlock.Text>
        </MeritBlock.Item>
      </MeritBlock.Content>
      <MeritBlock.ActionBar>
        <div onClick={handleRedirect}>
          <MeritBlock.Button>無料登録して求人を探す</MeritBlock.Button>
        </div>
      </MeritBlock.ActionBar>
    </MeritBlock.Root>
  );
};

export type HeroProps = {
  onRedirect: (url: string) => void;
};

export const Hero = ({onRedirect}: HeroProps) => {
  const handleRedirect = () => {
    onRedirect(routes.signUp);
  };

  return (
    <HeroBlock
      buttonText="無料登録して求人を探す"
      secondaryText={'エンジニア専門の\n求人サービスです!'}
      tertiaryText="カンタン1分!"
      byline={'良い条件の求人に出会える'}
      onClickButton={handleRedirect}
      imageUrl={heroImage}
      className={'hero-block'}
    >
      {blocks => {
        return {
          blocks: {
            ...blocks,
          },
        };
      }}
    </HeroBlock>
  );
};

export type ProductsProps = {
  data: CustomProduct[];
  onRedirect: (url: string) => void;
};

const formatCompensation = (amount: string, type: string) => {
  let typeText = '';
  switch (type) {
    case 'month':
      typeText = '月給';
      break;
    case 'year':
      typeText = '年収';
      break;
    case 'day':
      typeText = '日給';
      break;
    case 'hour':
      typeText = '時給';
      break;
    default:
      typeText = '';
  }
  const one_man = 10000;
  let count = 0;
  if (amount.includes('-')) {
    const [from, to] = amount.split('-');
    count = from && to ? parseInt(from) + parseInt(to) / 2 : 0;
  } else {
    count = parseInt(amount.replace(/[^\d]/g, ''));
  }
  return `${typeText}${Math.floor(count / one_man) ? `${Math.floor(count / one_man)}万` : `${count}円`}〜`;
};

export const Products = ({data, onRedirect}: ProductsProps) => {
  const products: ProductCardProps[] = data.map(product => {
    return {
      labels: {
        chips: {
          newProduct: '新着',
          ...(product.customFields?.supports_remote_work ? {remoteWork: 'リモートワーク'} : {}),
        },
        tags: {
          category: translations.categories[product?.category?.name as keyof typeof translations.categories],
          ...(product.customFields?.supports_remote_work ? {remoteWork: 'フルリモート'} : {}),
          compensation: formatCompensation(
            product.customFields?.compensation_amount || '',
            product.customFields?.compensation_type || '',
          ),
          //todo: check if location is available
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
      imageUrl: product.organization?.logoImageUri || 'https://unsplash.it/640',
      onNavigate: () => {
        onRedirect(routes.positiondId(product.id));
      },
      subtitle: product?.organization?.name || '-',
      title: product.name,
    };
  });

  return (
    <ProductListBlock.Root>
      <ProductListBlock.GridLayout<ProductCardProps> title="新着求人" subtitle="NEW" data={products}>
        {({defaultBlocks}) => {
          return {
            blocks: {
              ...defaultBlocks,
              item: (
                <ProductCard
                  href={''}
                  imageUrl={''}
                  onNavigate={function (): void {
                    throw new Error('Function not implemented.');
                  }}
                  subtitle={''}
                  title={''}
                />
              ),
            },
          };
        }}
      </ProductListBlock.GridLayout>
    </ProductListBlock.Root>
  );
};

export type SearchByChipsProps = {
  attributes: api.AttributeResponse[];
};

export const SearchByChips = ({attributes}: SearchByChipsProps) => {
  const main = attributes.find(attr => attr.name === 'skills');
  const sections = [...(main?.itemGroups || []).slice(0, 3)].map(group => {
    return {
      title: translations.skillGroups[group.key as keyof typeof translations.skillGroups],
      items:
        main?.items?.filter(item => item.groupName === group.key).map(item => ({label: item.value, value: item.key})) ||
        [],
    };
  });
  return (
    <SearchByChipBlock
      title="スキルから探す"
      subtitle="SKILL"
      className="search-by-chips"
      onClickChip={() => {}}
      sections={sections}
    >
      {({defaultBlocks}) => {
        return {
          blocks: {
            ...defaultBlocks,
          },
        };
      }}
    </SearchByChipBlock>
  );
};

export const HowToUse = () => {
  return (
    <HowToUseBlock
      subtitle="ご利用の流れ"
      title="STEP"
      className="how-to-use"
      linkHref={routes.signUp}
      linkText="無料登録して求人を探す"
      list={[
        {
          title: 'プロフィールを登録',
          description: '会員登録後、職務経歴やスキルなどのプロフィールを登録しましょう。',
          icon: 'edit',
        },
        {
          title: 'プロジェクトに応募',
          description: 'プロジェクト情報を検索し、気になる案件があれば応募ボタンから応募してみましょう。',
          icon: 'check_circle',
        },
        {
          title: '企業担当者からの採用連絡',
          description: '採用が決まると企業担当者からメッセージが届きます。',
          icon: 'chat_bubble_outline',
        },
      ]}
    >
      {defaultBlocks => {
        return {
          blocks: {
            ...defaultBlocks,
          },
        };
      }}
    </HowToUseBlock>
  );
};

export const FAQ = () => {
  return (
    <FAQBlock
      subtitle="よくある質問"
      title="Q&A"
      questionsAndAnswers={[
        {
          question: 'どのようなプロジェクトが掲載されていますか？',
          answer: '1,000社を超える企業が、大手SI企業から中小企業に至るまで、プロジェクト案件情報を提供しています。',
        },
        {
          question: '採用後辞退することも可能ですか？',
          answer: 'もちろんです。しかし、採用決定後の辞退は企業への影響も考慮し、可能な限り早期にご相談ください。',
        },
        {
          question: '経験年数に制限はありますか？',
          answer:
            '経験年数の制限は求人により異なります。未経験者歓迎のポジションも多数ありますので、詳細は各求人情報をご確認ください。',
        },
        {
          question: 'エンジニア以外の求人もありますか？',
          answer:
            '当サイトはエンジニア専門の求人サイトですので、エンジニア職以外の求人は取り扱っておりません。専門分野に特化して質の高い求人情報を提供しています。',
        },
      ]}
    />
  );
};
