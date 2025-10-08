import React from 'react';
import { Loading } from '../common/Loading';

interface InfiniteScrollProps {
  loading: boolean;
  hasMore: boolean;
  children: React.ReactNode;
}

export const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
  loading,
  hasMore,
  children,
}) => {
  return (
    <div className="infinite-scroll">
      {children}
      
      {loading && (
        <div className="infinite-scroll__loading">
          <Loading size="md" />
          <p className="infinite-scroll__loading-text">Loading jobs...</p>
        </div>
      )}

      {!loading && !hasMore && (
        <div className="infinite-scroll__end">
          <p className="infinite-scroll__end-text">
            No More To Show
          </p>
        </div>
      )}
    </div>
  );
};