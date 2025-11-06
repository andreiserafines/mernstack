import React from 'react';

export default function LandingPage() {
    return (
        <section className="flex flex-col items-center justify-center text-center py-64 px-6">

            <div className=''>
                <h1 className="text-4xl font-bold mb-4 text-neutral-900 dark:text-white">
                    Build Faster. Launch Better.
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 max-w-md">
                    A minimal Vite+React with an Express JS backend boilerplate for modern developers. Clean, responsive,
                    and theme-ready out of the box.
                </p>

                <button
                    className="mt-6 px-6 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg font-medium hover:opacity-90 transition"
                >
                    Get Started
                </button>
            </div>
        </section>

    )
}