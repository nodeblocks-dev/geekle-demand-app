import {useCallback, useEffect, useState} from 'react';

import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {ResultRender} from '../types';
import {PositionsListResultData} from './types';

type ScrollDirection = 'down' | 'up' | 'none';

export const usePositionsList = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
): ResultRender<PositionsListResultData> => {
  const [lastScrollPosition, setLastScrollPosition] = useState<number>(0);

  const onGetMore = async () => {
    if (!state.pagination?.products?.nextToken || state.isLoading || !state?.products?.length) return;
    console.log('onGetMore --------------');
    await middleware.onGetMoreProducts(state.pagination?.products?.nextToken, state.pageSize?.productsList);
  };

  const onFilter = async () => {
    updateState('products', []);
    await middleware.onFilterProducts();
  };

  const searchBar = document.querySelector('.nbb-search-container');
  let placeholder: HTMLElement | null = null;
  let searchBarHeight: number = 0;
  let initialPosition: number = 0;

  if (searchBar) {
    placeholder = document.getElementById('search-bar-placeholder');
    if (!placeholder) {
      placeholder = document.createElement('div');
      placeholder.id = 'search-bar-placeholder';
      searchBar.parentNode?.insertBefore(placeholder, searchBar);
    }

    searchBarHeight = searchBar.getBoundingClientRect().height;
    initialPosition = placeholder.offsetTop;
  }

  const handleScroll = useCallback(
    (e: Event) => {
      if (!searchBar || !placeholder) return;

      const target = e.target as HTMLElement;
      const currentScrollPosition = target.scrollTop;

      let scrollDirection: ScrollDirection = 'none';
      if (currentScrollPosition > lastScrollPosition) {
        scrollDirection = 'down';
      } else if (currentScrollPosition < lastScrollPosition) {
        scrollDirection = 'up';
      }

      setLastScrollPosition(currentScrollPosition);

      if (scrollDirection === 'down' && currentScrollPosition > initialPosition + searchBarHeight) {
        searchBar.setAttribute(
          'style',
          `position: fixed; top: -${searchBarHeight}px; left: 0; right: 0; z-index: 100; transition: top 0.3s`,
        );
        placeholder.style.height = `${searchBarHeight}px`;
      } else if (scrollDirection === 'up' && currentScrollPosition > initialPosition + searchBarHeight) {
        searchBar.setAttribute(
          'style',
          'position: fixed; top: 0; left: 0; right: 0; z-index: 100; transition: top 0.3s',
        );
        placeholder.style.height = `${searchBarHeight}px`;
      } else if (currentScrollPosition < initialPosition) {
        searchBar.setAttribute('style', '');
        placeholder.style.height = '0';
      }
    },
    [lastScrollPosition, searchBar, placeholder, initialPosition, searchBarHeight],
  );

  useEffect(() => {
    const throttledHandleScroll: EventListener = e => {
      requestAnimationFrame(() => handleScroll(e));
    };

    const root = document.getElementById('root');

    root?.addEventListener('scroll', throttledHandleScroll, {passive: true});

    return () => {
      root?.removeEventListener('scroll', throttledHandleScroll);
    };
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
