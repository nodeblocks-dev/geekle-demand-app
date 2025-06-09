import {useCallback, useEffect, useRef, useState} from 'react';

import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {ResultRender} from '../types';
import {PositionsListResultData} from './types';

type ScrollDirection = 'down' | 'up' | 'none';

interface SearchBarRefs {
  searchBar: HTMLDivElement | null;
  placeholder: HTMLDivElement | null;
  height: number;
  initialPosition: number;
}

const getScrollDirection = (currentPosition: number, lastPosition: number): ScrollDirection => {
  if (currentPosition > lastPosition) return 'down';
  if (currentPosition < lastPosition) return 'up';
  return 'none';
};

const setSearchBarFixed = (refs: SearchBarRefs, isVisible: boolean) => {
  if (!refs.searchBar || !refs.placeholder) return;

  const style = isVisible
    ? `position: fixed; top: 0; left: 0; right: 0; z-index: 100; transition: top 0.3s`
    : `position: fixed; top: -${refs.height}px; left: 0; right: 0; z-index: 100; transition: top 0.3s`;

  refs.searchBar.setAttribute('style', style);
  refs.placeholder.style.height = `${refs.height}px`;
};

const resetSearchBar = (refs: SearchBarRefs) => {
  if (!refs.searchBar || !refs.placeholder) return;

  refs.searchBar.setAttribute('style', '');
  refs.placeholder.style.height = '0';
};

export const usePositionsList = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
): ResultRender<PositionsListResultData> => {
  const [lastScrollPosition, setLastScrollPosition] = useState<number>(0);
  const refs = useRef<SearchBarRefs>({
    searchBar: null,
    placeholder: null,
    height: 0,
    initialPosition: 0,
  });

  const onGetMore = async () => {
    if (!state.pagination?.products?.nextToken || state.isLoading || !state?.products?.length) return;
    await middleware.onGetMoreProducts(state.pagination?.products?.nextToken, state.pageSize?.productsList);
  };

  const onFilter = async () => {
    updateState('products', []);
    await middleware.onFilterProducts();
  };

  useEffect(() => {
    const searchBar = document.querySelector('.nbb-search-container');
    let placeholder: HTMLElement | null = null;

    if (searchBar) {
      placeholder = document.getElementById('search-bar-placeholder');
      if (!placeholder) {
        placeholder = document.createElement('div');
        placeholder.id = 'search-bar-placeholder';
        searchBar.parentNode?.insertBefore(placeholder, searchBar);
      }

      refs.current = {
        searchBar: searchBar as HTMLDivElement,
        placeholder: placeholder as HTMLDivElement,
        height: searchBar.getBoundingClientRect().height,
        initialPosition: placeholder.offsetTop,
      };
    }
  }, []);

  const handleScroll = useCallback(() => {
    const {searchBar, placeholder, height, initialPosition} = refs.current;

    if (!searchBar || !placeholder) return;

    const currentScrollPosition = document.documentElement.scrollTop;
    const scrollDirection = getScrollDirection(currentScrollPosition, lastScrollPosition);
    setLastScrollPosition(currentScrollPosition);

    if (currentScrollPosition + window.innerHeight > document.documentElement.scrollHeight - 300) {
      // console.log('close to the bottom of the page');
      setSearchBarFixed(refs.current, false);
      return;
    }

    if (currentScrollPosition < initialPosition) {
      resetSearchBar(refs.current);
      return;
    }

    if (currentScrollPosition > initialPosition + height) {
      setSearchBarFixed(refs.current, scrollDirection === 'up');
    }
  }, [lastScrollPosition]);

  useEffect(() => {
    document.addEventListener('scroll', handleScroll, {passive: true});
    return () => document.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return {
    type: 'render',
    data: {
      onGetMore,
      products: state.products || [],
      selectedFilters: state.searchFilter?.selectedFilters || [],
      searchText: state.searchFilter?.keyword || '',
      totalCount: state.pagination?.products?.total || state?.products?.length || 0,
      onRedirect: middleware.redirect,
      onFilter: onFilter,
      onUpdateFilter: middleware.onChangeSearchFilter,
      onRemoveFilter: middleware.onRemoveSelectedFilter,
      isLoading: state.isLoading,
    },
  };
};
