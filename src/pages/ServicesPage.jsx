import React from "react";
import { Link } from "react-router";

const ServicesPage = () => {
  const services = [
    {
      number: "01",
      icon: "architecture",
      title: "Residential Interior Design",
      description:
        "Thoughtfully designed homes that reflect your personality, lifestyle, and the way you love to live.",
      details: [
        "Complete home interior design",
        "Living room and bedroom styling",
        "Material and finish selection",
        "Custom furniture planning",
      ],
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    },
    {
      number: "02",
      icon: "home_repair_service",
      title: "Home Renovation",
      description:
        "Transform existing spaces into beautiful, functional environments with a thoughtful renovation approach.",
      details: [
        "Kitchen and bathroom remodeling",
        "Interior layout improvements",
        "Material and finish upgrades",
        "Renovation design planning",
      ],
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    },
    {
      number: "03",
      icon: "chair",
      title: "Furniture & Décor Styling",
      description:
        "A curated combination of furniture, textiles, lighting, and decorative objects that bring a room together.",
      details: [
        "Furniture selection",
        "Art and accessories",
        "Textile and rug styling",
        "Final room decoration",
      ],
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    },
    {
      number: "04",
      icon: "grid_view",
      title: "Space Planning",
      description:
        "Create better flow, comfortable proportions, and purposeful layouts that make every square foot count.",
      details: [
        "Furniture layout planning",
        "Room zoning",
        "Circulation and flow",
        "Space optimization",
      ],
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    },
    {
      number: "05",
      icon: "lightbulb",
      title: "Lighting Design",
      description:
        "Layered lighting solutions that create atmosphere, highlight architecture, and support everyday living.",
      details: [
        "Ambient lighting",
        "Accent and task lighting",
        "Fixture selection",
        "Lighting layout planning",
      ],
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    },
    {
      number: "06",
      icon: "storefront",
      title: "Commercial Interiors",
      description:
        "Distinctive commercial spaces designed to express your brand and create memorable experiences.",
      details: [
        "Office and studio interiors",
        "Retail and boutique design",
        "Hospitality spaces",
        "Brand-focused styling",
      ],
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    },
  ];

  const process = [
    {
      number: "01",
      title: "Discover",
      description:
        "We begin with a conversation about your space, lifestyle, goals, and design preferences.",
    },
    {
      number: "02",
      title: "Design",
      description:
        "Our team develops layouts, moodboards, and material concepts for your project.",
    },
    {
      number: "03",
      title: "Refine",
      description:
        "We refine the details, finishes, furniture, and lighting to bring the vision together.",
    },
    {
      number: "04",
      title: "Transform",
      description:
        "Your design comes to life through thoughtful execution and final styling.",
    },
  ];

  const faqs = [
    {
      question: "What types of projects do you work on?",
      answer:
        "We work on residential homes, apartments, renovations, furniture styling, and selected commercial interior projects.",
    },
    {
      question: "Can I book a consultation before starting?",
      answer:
        "Yes. A consultation is the first step to understanding your space, goals, timeline, and the right design approach.",
    },
    {
      question: "Do you offer furniture and décor selection?",
      answer:
        "Yes. We help curate furniture, lighting, textiles, art, and decorative pieces that complement your interior.",
    },
    {
      question: "How do I get started with my project?",
      answer:
        "Simply contact our studio with a few details about your project. We will discuss your requirements and the next steps.",
    },
  ];

  return (
    <main className="bg-surface text-text-primary">
      {/* Hero Section */}
      <section className="border-b border-outline-variant bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-7 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-secondary" />

              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                What We Do
              </span>
            </div>

            <h1 className="font-heading text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Thoughtful Design.
              <br />
              <span className="text-secondary">Beautiful Living.</span>
            </h1>

            <p className="max-w-lg text-base leading-8 text-text-secondary md:text-lg">
              From the first floor plan to the final finishing touch, we create
              spaces that feel intentional, timeless, and unmistakably yours.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 border border-primary bg-primary px-7 py-4 text-sm font-medium text-text-white transition-colors hover:bg-text-secondary"
            >
              Discuss Your Project
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-outline-variant bg-surface-container p-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90"
                  alt="Beautiful modern interior with natural materials"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="border-b border-outline-variant py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Our Approach
            </span>

            <h2 className="mt-4 font-heading text-3xl leading-tight sm:text-4xl">
              Every Detail Has a Purpose.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-8 text-text-secondary">
              A beautiful interior is more than a collection of furniture and
              finishes. It is the relationship between light, materials,
              proportion, and the people who inhabit the space.
            </p>

            <p className="mt-5 text-sm leading-7 text-text-secondary">
              Our studio combines architectural thinking with a personal
              approach to design, creating interiors that balance visual
              simplicity with everyday comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="border-b border-outline-variant bg-surface-container py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Our Expertise
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl">
              Services Designed Around You
            </h2>

            <p className="max-w-2xl text-sm leading-7 text-text-secondary">
              A considered collection of design services to help you create a
              home or workspace that feels right.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group flex h-full flex-col border border-outline-variant bg-surface transition-colors duration-300 hover:border-primary"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center border border-white/30 bg-primary/80 font-heading text-sm text-text-white backdrop-blur-sm">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-2xl text-secondary">
                      {service.icon}
                    </span>

                    <h3 className="font-heading text-xl leading-snug">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    {service.description}
                  </p>

                  <ul className="mt-6 flex flex-col gap-3 border-t border-outline-variant pt-5">
                    {service.details.map((detail, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm text-text-secondary"
                      >
                        <span className="material-symbols-outlined mt-0.5 text-base text-secondary">
                          check
                        </span>

                        {detail}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-2 border-t border-outline-variant pt-5 text-sm font-medium text-text-primary transition-colors hover:text-secondary"
                  >
                    Enquire About This Service
                    <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="border-b border-outline-variant py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              The Journey
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl">
              From Vision to Reality
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <article
                key={step.number}
                className="flex flex-col gap-5 border border-outline-variant bg-surface-container-lowest p-6 md:p-8"
              >
                <span className="font-heading text-4xl text-tertiary">
                  {step.number}
                </span>

                <h3 className="font-heading text-xl">{step.title}</h3>

                <p className="text-sm leading-7 text-text-secondary">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-outline-variant bg-surface-container py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Common Questions
            </span>

            <h2 className="mt-4 font-heading text-3xl leading-tight sm:text-4xl">
              A Few Things to Know
            </h2>

            <p className="mt-5 text-sm leading-7 text-text-secondary">
              Have a question about working with our studio? Find a few helpful
              answers below.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 border-b border-primary pb-2 text-sm font-medium"
            >
              Ask Us a Question
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="flex flex-col lg:col-span-8">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group border-b border-outline-variant py-5 first:border-t"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium text-text-primary">
                  {faq.question}

                  <span className="material-symbols-outlined shrink-0 text-xl text-secondary transition-transform duration-300 group-open:rotate-180">
                    expand_more
                  </span>
                </summary>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-text-secondary">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-8 md:py-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-white/70">
              Start Something Beautiful
            </span>

            <h2 className="mt-4 max-w-2xl font-heading text-3xl leading-tight text-text-white sm:text-4xl md:text-5xl">
              Let&apos;s Make Your Space Feel Like You.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-text-white/70">
              Tell us about your home, your ideas, and what you hope to create.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 border border-surface bg-surface px-7 py-4 text-sm font-medium text-text-primary transition-colors hover:bg-surface-container"
          >
            Book a Consultation
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
