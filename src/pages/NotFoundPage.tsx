import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="bg-surface min-h-[65vh] flex items-center justify-center py-16">
      <div className="max-w-lg mx-auto px-gutter text-center space-y-5">
        <span className="inline-block px-4 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-bold uppercase tracking-widest">
          404 • PAGE NOT FOUND
        </span>
        <h1 className="font-display-md text-primary-container font-extrabold">
          We couldn&apos;t find that page
        </h1>
        <p className="font-body-md text-on-surface-variant">
          The product or route you requested may have moved. Explore our Korean skincare, ramyun,
          and global collections below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-7 py-3 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors"
          >
            Back to Homepage
          </Link>
          <Link
            to="/shop"
            className="px-7 py-3 rounded-full bg-surface-container-low text-on-surface font-label-lg font-semibold hover:bg-surface-container transition-colors"
          >
            Shop All Products
          </Link>
        </div>
      </div>
    </div>
  );
}
