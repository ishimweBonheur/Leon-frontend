import React from 'react';

interface SkeletonProps {
  type?: 'text' | 'title' | 'avatar' | 'image' | 'card' | 'table';
  className?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({ type = 'text', className = '' }) => {
  const baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-700 rounded';
  
  const typeClasses = {
    text: 'h-4 w-3/4',
    title: 'h-8 w-1/2',
    avatar: 'h-12 w-12 rounded-full',
    image: 'h-48 w-full',
    card: 'h-64 w-full',
    table: 'h-12 w-full'
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]} ${className}`} />
  );
};

export const SkeletonGroup: React.FC<{
  count: number;
  type?: 'text' | 'title' | 'avatar' | 'image' | 'card' | 'table';
  className?: string;
}> = ({ count, type = 'text', className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} type={type} />
      ))}
    </div>
  );
};

export default Skeleton; 