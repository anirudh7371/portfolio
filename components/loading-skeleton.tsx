/**
 * Loading skeleton that matches section layouts
 * Prevents layout shift and improves perceived performance
 */

interface LoadingSkeletonProps {
  count?: number;
  variant?: 'card' | 'row' | 'input';
}

export function LoadingSkeleton({
  count = 1,
  variant = 'card',
}: LoadingSkeletonProps) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (variant === 'input') {
    return (
      <div className="admin-field">
        <div className="skeleton skeleton-text w-16 mb-2" />
        <div className="skeleton skeleton-input" />
      </div>
    );
  }

  if (variant === 'row') {
    return (
      <div className="admin-item">
        <div className="skeleton skeleton-text w-48 h-5 mb-2" />
        <div className="skeleton skeleton-text w-32 h-4" />
      </div>
    );
  }

  return (
    <>
      {items.map((i) => (
        <div key={i} className="section-card skeleton-card">
          <div className="skeleton skeleton-text w-3/4 h-6 mb-4" />
          <div className="skeleton skeleton-text w-full h-4 mb-2" />
          <div className="skeleton skeleton-text w-5/6 h-4" />
        </div>
      ))}
    </>
  );
}
