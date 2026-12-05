import React from "react";
import { Link } from "react-router";

const HomePage = () => {
  const projects = [
    {
      title: "The Olive Residence",
      category: "Residential",
      location: "Santa Barbara, CA",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    },
  ];

  const featuredProjects = [
    {
      title: "The Olive Residence",
      category: "Residential",
      location: "Santa Barbara, CA",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Minimalist Apartment",
      category: "Residential",
      location: "San Francisco, CA",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Modern Villa",
      category: "Renovation",
      location: "Carmel-by-the-Sea, CA",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Scandinavian Living",
      category: "Residential",
      location: "Portland, OR",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Contemporary Workspace",
      category: "Commercial",
      location: "Los Angeles, CA",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Warm Urban Home",
      category: "Renovation",
      location: "Brooklyn, NY",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    },
  ];

  const services = [
    {
      icon: "architecture",
      title: "Residential Interior Design",
      description:
        "Full-scope interior design, material direction, and custom details crafted around how your household lives.",
    },
    {
      icon: "home_repair_service",
      title: "Home Renovation",
      description:
        "Thoughtful transformations, kitchen and bath remodeling, and seamless coordination from plans to completion.",
    },
    {
      icon: "chair",
      title: "Furniture & Décor Styling",
      description:
        "Curated furniture, textiles, vintage finds, and sculptural objects layered for warmth and character.",
    },
    {
      icon: "grid_view",
      title: "Space Planning",
      description:
        "Intentional layouts, natural light, and room proportions designed to create better everyday flow.",
    },
    {
      icon: "lightbulb",
      title: "Lighting Design",
      description:
        "Layered lighting plans that shape the mood of your home from morning sunlight to quiet evenings.",
    },
    {
      icon: "storefront",
      title: "Commercial Interiors",
      description:
        "Boutique hospitality, serene studios, and bespoke workspaces designed with timeless character.",
    },
  ];

  const process = [
    {
      number: "01",
      title: "Discover",
      description:
        "We understand your architecture, daily routines, and aesthetic preferences through an in-depth consultation.",
    },
    {
      number: "02",
      title: "Design",
      description:
        "Spatial plans, material boards, and design concepts bring your architectural vision into focus.",
    },
    {
      number: "03",
      title: "Refine",
      description:
        "We carefully refine finishes, lighting, furniture, and every detail of your interior.",
    },
    {
      number: "04",
      title: "Transform",
      description:
        "Installation, styling, and the final walkthrough bring your thoughtfully designed space to life.",
    },
  ];

  const testimonials = [
    {
      quote:
        "Havenly Spaces turned our house into a serene sanctuary. Every room feels calm, sunlit, and deeply personal.",
      name: "Claire & Julian Mercer",
      project: "Full Home Renovation",
    },
    {
      quote:
        "Their attention to natural textures and lighting completely changed how we experience our apartment.",
      name: "Marcus Halvorsen",
      project: "Residential Interior Design",
    },
    {
      quote:
        "The studio delivered a workspace that inspires our entire creative team every single morning.",
      name: "Nadia Okafor",
      project: "Commercial Interiors",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-outline-variant">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-12 lg:gap-12">
          {/* Hero Content */}
          <div className="flex flex-col items-start gap-7 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-secondary" />

              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                Interior Design Studio
              </span>
            </div>

            <h1 className="max-w-xl font-heading text-4xl leading-tight tracking-tight text-text-primary sm:text-5xl md:text-6xl">
              Spaces That Feel Like Home.
            </h1>

            <p className="max-w-lg text-base leading-8 text-text-secondary md:text-lg">
              We create timeless interiors that bring together thoughtful
              design, natural materials, and everyday comfort.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center border border-primary bg-primary px-6 py-4 text-sm font-medium text-text-white transition-colors duration-200 hover:bg-text-secondary"
              >
                Explore Our Projects
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-primary bg-transparent px-6 py-4 text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-surface-container"
              >
                Book a Consultation
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-6">
            <div className="border border-outline-variant bg-surface-container p-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
                  alt="Sunlit luxury living room with warm neutral interiors"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-b border-outline-variant py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                Selected Portfolio
              </span>

              <h2 className="font-heading text-3xl text-text-primary sm:text-4xl md:text-5xl">
                Featured Projects
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-text-secondary"
            >
              View All Works
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Link
                to="/project-details"
                key={index}
                className="group flex flex-col border border-outline-variant bg-surface-container-lowest transition-colors duration-200 hover:border-primary"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                      {project.category}
                    </span>

                    <h3 className="font-heading text-xl text-text-primary">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-text-secondary">
                    {project.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-outline-variant bg-surface-container py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                What We Do
              </span>

              <h2 className="font-heading text-3xl text-text-primary sm:text-4xl md:text-5xl">
                Our Services
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-text-secondary"
            >
              Explore Service Details
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={index}
                className="flex h-full flex-col gap-5 border border-outline-variant bg-surface-container-lowest p-6 md:p-8"
              >
                <span className="material-symbols-outlined text-3xl text-text-primary">
                  {service.icon}
                </span>

                <h3 className="font-heading text-xl text-text-primary">
                  {service.title}
                </h3>

                <p className="text-sm leading-7 text-text-secondary">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="border-b border-outline-variant py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-8 lg:grid-cols-12 lg:gap-14">
          {/* Image */}
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] max-h-[600px] overflow-hidden border border-outline-variant bg-surface-container">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Quiet architectural interior with natural materials"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6 lg:pl-8">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Our Philosophy
            </span>

            <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl md:text-5xl">
              Designing for the Way You Live.
            </h2>

            <p className="text-base leading-8 text-text-secondary">
              A meaningful room is never assembled for photographs alone. We
              begin with how morning light enters your kitchen, where your
              family gathers at dusk, and the tactile materials that grow richer
              with every passing year.
            </p>

            <p className="text-sm leading-7 text-text-secondary">
              By pairing architectural restraint with deeply personal details
              and functional flow, our studio creates spaces that feel grounded,
              effortless, and unmistakably yours.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 border-b border-primary pb-2 text-sm font-medium text-text-primary transition-colors hover:text-text-secondary"
            >
              Meet the Studio
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="border-b border-outline-variant bg-surface-container py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              How We Work
            </span>

            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl md:text-5xl">
              Our 4-Step Process
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <article
                key={index}
                className="flex h-full flex-col gap-5 border border-outline-variant bg-surface p-6 md:p-8"
              >
                <span className="font-heading text-3xl text-text-secondary">
                  {step.number}
                </span>

                <h3 className="font-heading text-xl text-text-primary">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-text-secondary">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-b border-outline-variant py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Client Stories
            </span>

            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl md:text-5xl">
              Words From Our Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <article
                key={index}
                className="flex h-full flex-col justify-between gap-8 border border-outline-variant bg-surface-container-lowest p-6 md:p-8"
              >
                <div className="flex flex-col gap-4">
                  <span className="font-heading text-5xl leading-none text-text-secondary">
                    “
                  </span>

                  <p className="text-sm leading-7 text-text-primary">
                    {testimonial.quote}
                  </p>
                </div>

                <div className="flex flex-col gap-2 border-t border-outline-variant pt-5">
                  <h3 className="text-base font-medium text-text-primary">
                    {testimonial.name}
                  </h3>

                  <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                    {testimonial.project}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-primary">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
          alt="Elegant interior at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-7 px-6 py-20 text-center md:px-8 md:py-28">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-white">
            Begin Your Journey
          </span>

          <h2 className="max-w-3xl font-heading text-3xl leading-tight text-text-white sm:text-4xl md:text-5xl">
            Let&apos;s Create a Space You&apos;ll Love.
          </h2>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center border border-surface bg-surface px-7 py-4 text-sm font-medium text-text-primary transition-colors hover:bg-surface-container"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
