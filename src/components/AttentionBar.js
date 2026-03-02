'use client';

import Button from './ui/Button';

export default function AttentionBar() {
  return (
    <section className="bg-orange-600 text-white py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m0-4h.01M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z" />
          </svg>
          <span className="font-semibold">Attention Doctors and Distributors</span>
        </div>
        <div>
          <Button size="sm" onClick={() => window.location.href = '/contact'}>Get Started</Button>
        </div>
      </div>
    </section>
  );
}