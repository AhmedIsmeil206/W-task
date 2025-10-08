import { useEffect, useRef, useCallback } from 'react';

interface UseInfiniteScrollOptions {
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  threshold?: number;
  rootMargin?: string;
}

export const useInfiniteScroll = ({
  loading,
  hasMore,
  onLoadMore,
  threshold = 300,
  rootMargin = '300px',
}: UseInfiniteScrollOptions) => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isLoadingRef = useRef(loading);
  
  useEffect(() => {
    isLoadingRef.current = loading;
  }, [loading]);

  const lastElementRef = useCallback(
    (node: HTMLElement | null) => {
      if (!node) return;
      
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      observerRef.current = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (!entry) return;
          
          if (entry.isIntersecting && hasMore && !isLoadingRef.current) {
            onLoadMore();
          }
        },
        {
          rootMargin: rootMargin,
          threshold: threshold / 1000, 
        }
      );

      observerRef.current.observe(node);
    },
    [hasMore, onLoadMore, rootMargin]
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return lastElementRef;
};