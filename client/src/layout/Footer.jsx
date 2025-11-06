import React from 'react';

export default function Footer() {
  return (
    <div className="absolute bottom-0 inset-x-0 flex items-center justify-center py-4">
      <p className="text-neutral-600 dark:text-neutral-400">
        &copy; {new Date().getFullYear()} Built and designed by Andrei Portugal.
      </p>
    </div>
  );
}
