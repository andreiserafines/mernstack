import React from 'react';

export default function Footer() {
  return (
    <div className="flex items-center justify-center">
      <p className="text-neutral-600 dark:text-neutral-400">
        &copy; {new Date().getFullYear()} Built and designed by Andrei Portugal.
      </p>
    </div>
  );
}
