import React, { useState } from "react";
import { Link } from "react-router";

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filters = ["All Projects", "Residential", "Commercial", "Renovation"];

  const projects = [
    {
      title: "The Olive Residence",
      category: "Residential",
      location: "Santa Barbara, CA",
      year: "2026",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      size: "large",
    },
    {
      title: "Minimalist Apartment",
      category: "Residential",
      location: "San Francisco, CA",
      year: "2026",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      size: "small",
    },
    {
      title: "Modern Villa",
      category: "Renovation",
      location: "Carmel-by-the-Sea, CA",
      year: "2025",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
      size: "small",
    },
    {
      title: "Scandinavian Living",
      category: "Residential",
      location: "Portland, OR",
      year: "2025",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
      size: "large",
    },
    {
      title: "The Creative Studio",
      category: "Commercial",
      location: "Los Angeles, CA",
      year: "2025",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
      size: "small",
    },
    {
      title: "Warm Urban Home",
      category: "Renovation",
      location: "Brooklyn, NY",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
      size: "small",
    },
    {
      title: "The Quiet Retreat",
      category: "Residential",
      location: "Napa Valley, CA",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
      size: "large",
    },
    {
      title: "Modern Boutique",
      category: "Commercial",
      location: "Austin, TX",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      size: "small",
    },
  ];

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <main className="bg-surface text-text-primary">
      {/* Hero */}
      <section className="border-b border-outline-variant">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-secondary" />

              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                Our Portfolio
              </span>
            </div>

            <h1 className="max-w-4xl font-heading text-4xl leading-tight tracking-tight sm:text-5xl md:text-7xl">
              Spaces With
              <br />
              <span className="text-secondary">Stories to Tell.</span>
            </h1>

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <p className="max-w-xl text-base leading-8 text-text-secondary md:text-lg">
                A collection of thoughtfully designed interiors, each shaped by
                its architecture, its surroundings, and the people who call it
                home.
              </p>

              <div className="flex items-center gap-4 border-t border-outline-variant pt-5 md:border-t-0 md:pt-0">
                <span className="font-heading text-4xl text-text-primary">
                  {projects.length.toString().padStart(2, "0")}
                </span>

                <span className="max-w-[100px] text-xs leading-5 text-text-secondary">
                  Selected Interior Projects
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="border-b border-outline-variant py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Link
            to="/project-details"
            className="group relative block overflow-hidden bg-primary"
          >
            <div className="aspect-[16/9] max-h-[650px] overflow-hidden md:aspect-[21/9]">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
                alt="Featured luxury interior project"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-5 p-6 sm:p-10 md:flex-row md:items-end md:p-14">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-white/80">
                  Featured Project · 2026
                </span>

                <h2 className="font-heading text-3xl text-text-white sm:text-4xl md:text-6xl">
                  The Olive Residence
                </h2>

                <p className="text-sm text-text-white/80">
                  Santa Barbara, California
                </p>
              </div>

              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/50 text-text-white transition-colors group-hover:bg-surface group-hover:text-text-primary">
                <span className="material-symbols-outlined text-2xl">
                  arrow_outward
                </span>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          {/* Heading */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Selected Works
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl">
              Explore Our Projects
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 border-b border-outline-variant pb-5">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`border px-5 py-3 text-sm font-medium transition-colors duration-200 ${
                  activeFilter === filter
                    ? "border-primary bg-primary text-text-white"
                    : "border-outline-variant bg-transparent text-text-secondary hover:border-primary hover:text-text-primary"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <Link
                to="/project-details"
                key={project.title}
                className={`group flex flex-col ${
                  project.size === "large" && activeFilter === "All Projects"
                    ? "md:mt-10"
                    : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-outline-variant bg-surface-container">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/10" />

                  <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-primary/20 text-text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <span className="material-symbols-outlined text-xl">
                      arrow_outward
                    </span>
                  </span>
                </div>

                <div className="flex flex-col gap-4 border-b border-outline-variant py-5 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-text-secondary">
                      {project.category} · {project.year}
                    </span>

                    <h3 className="font-heading text-2xl text-text-primary transition-colors group-hover:text-secondary">
                      {project.title}
                    </h3>

                    <p className="text-sm text-text-secondary">
                      {project.location}
                    </p>
                  </div>

                  <span className="text-xs font-medium text-text-secondary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="border border-outline-variant bg-surface-container-low p-12 text-center">
              <h3 className="font-heading text-2xl">No projects found</h3>

              <p className="mt-3 text-sm text-text-secondary">
                Try selecting another category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-8 md:py-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-white/70">
              Your Space, Your Story
            </span>

            <h2 className="mt-4 max-w-2xl font-heading text-3xl leading-tight text-text-white sm:text-4xl md:text-5xl">
              Have a Project in Mind?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-text-white/70">
              Let&apos;s create something thoughtful, timeless, and uniquely
              yours.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 border border-surface bg-surface px-7 py-4 text-sm font-medium text-text-primary transition-colors hover:bg-surface-container"
          >
            Start Your Project
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ProjectsPage;
