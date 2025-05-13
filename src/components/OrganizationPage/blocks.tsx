import {IconType, Spacing, Tag} from '@basaldev/blocks-frontend-framework';
import React from 'react';

export const TagBlock: React.FC<{
  icon?: IconType;
  label: string | string[];
  link?: string;
}> = ({icon, label, link}) => {
  return link?.length ? (
    <a href={link} target="_blank" rel="noopener noreferrer">
      <Tag size="S" icon={icon} label={label} />
    </a>
  ) : (
    <Tag size="S" icon={icon} label={label} />
  );
};

export type TagsProps = {
  tags: {key: string; icon: IconType; value: string; link?: string}[];
};

export const Tags = ({tags}: TagsProps) => {
  return (
    <Spacing direction="column" gapSize="6XS">
      {tags?.map(item => {
        return (
          <React.Fragment key={item.key}>
            <TagBlock icon={item.icon} label={item.value} link={item.link} />
          </React.Fragment>
        );
      })}
    </Spacing>
  );
};
