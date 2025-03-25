import {useCallback, useRef, useState} from 'react';
import {useEffect} from 'react';

const LoadMoreDelay = 1000;

export const useLoadMore = ({onGetMore}: {onGetMore: () => Promise<void>}) => {
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const onGetMoreDebounced = useThrottle(onGetMore, LoadMoreDelay);
  const isLoadingRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !isLoadingRef.current) {
            console.log('load more');
            isLoadingRef.current = true;
            onGetMoreDebounced();
            setTimeout(() => {
              isLoadingRef.current = false;
            }, LoadMoreDelay);
          }
        });
      },
      {
        rootMargin: '100px',
        threshold: 0.1,
      },
    );
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, [onGetMoreDebounced]);

  return {loadMoreRef};
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay = 300,
): (...args: Parameters<T>) => void {
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  const debouncedCallback = (...args: Parameters<T>) => {
    // Clear previous timer
    if (timer) {
      clearTimeout(timer);
    }

    // Set new timer
    const newTimer = setTimeout(() => {
      callback(...args);
    }, delay);

    setTimer(newTimer);
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [timer]);

  return debouncedCallback;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay = 300,
): (...args: Parameters<T>) => void {
  const lastRan = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastArgsRef = useRef<Parameters<T> | null>(null);

  // Cleanup function to clear any timeout
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      lastArgsRef.current = args;

      // If this is the first call or enough time has elapsed since last call
      if (now - lastRan.current >= delay) {
        lastRan.current = now;
        callback(...args);
      } else {
        // Clear any existing timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        // Schedule a call for when the delay has passed
        timeoutRef.current = setTimeout(
          () => {
            lastRan.current = Date.now();
            if (lastArgsRef.current) {
              callback(...lastArgsRef.current);
            }
          },
          delay - (now - lastRan.current),
        );
      }
    },
    [callback, delay],
  );
}
