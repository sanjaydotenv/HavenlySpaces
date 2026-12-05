import React from "react";
import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="max-w-2xl text-center">
        {/* Error Code */}
        <h1 className="font-heading text-8xl font-bold text-primary sm:text-9xl">
          404
        </h1>

        {/* Heading */}
        <h2 className="mt-6 font-heading text-3xl text-text-primary sm:text-5xl">
          This Page Doesn't Exist
        </h2>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-text-secondary sm:text-lg">
          The page you're looking for may have been moved, deleted, or never
          existed. Let's get you back to a beautiful space.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:opacity-90"
        >
          Back to Home
          <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
