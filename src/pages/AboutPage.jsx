import React from "react";
import { Link } from "react-router";

const AboutPage = () => {
  const stats = [
    { value: "14+", label: "Years of Practice" },
    { value: "120+", label: "Completed Spaces" },
    { value: "18", label: "Design Awards" },
    { value: "94%", label: "Client Referrals" },
  ];

  const team = [
    {
      name: "Clara Vance, AIA",
      role: "Founder & Principal Architect",
      description:
        "Trained in residential architecture in Copenhagen and Los Angeles, Clara leads spatial planning and material direction across every studio commission.",
    },
    {
      name: "Julian Mercer",
      role: "Design Director",
      description:
        "Specializing in bespoke millwork, stone detailing, and architectural lighting, Julian oversees technical execution from schematic design through build.",
    },
    {
      name: "Sora Takahashi",
      role: "Head of Furnishings & Styling",
      description:
        "Sora curates custom upholstery, vintage objects, and artisan textiles, bringing warmth and tactile balance to the final layer of each home.",
    },
  ];

  const values = [
    {
      title: "Honest Materiality",
      description:
        "We favor natural stone, solid timber, wool, and linen that develop patina rather than wearing out.",
    },
    {
      title: "Daylight First",
      description:
        "Every floor plan is oriented around natural light, sightlines, and cross-ventilation.",
    },
    {
      title: "Artisan Craft",
      description:
        "We partner with local cabinetmakers, ceramicists, and weavers to create one-of-a-kind details.",
    },
    {
      title: "Unhurried Clarity",
      description:
        "Transparent timelines, clear budgets, and attentive stewardship from first sketch to move-in.",
    },
  ];

  return (
    <main className="bg-surface text-text-primary">
      {/* Studio Introduction */}
      <section className="border-b border-outline-variant">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-12">
          {/* Content */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-secondary" />

              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                The Studio
              </span>
            </div>

            <h1 className="font-heading text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Quiet Architecture for Everyday Living.
            </h1>

            <p className="text-base leading-8 text-text-secondary md:text-lg">
              Founded in Santa Barbara in 2012, Havenly Spaces is an
              architectural interior design studio dedicated to warm minimalism,
              honest materials, and deeply livable proportions.
            </p>

            <p className="text-sm leading-7 text-text-secondary md:text-base">
              Our multidisciplinary team of interior architects, spatial
              planners, and textile curators collaborates with homeowners,
              builders, and artisans across California and New York.
            </p>
          </div>

          {/* Image */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-outline-variant bg-surface-container">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                alt="Sunlit interior design studio with warm natural materials"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Statistics */}
      <section className="border-b border-outline-variant bg-surface-container">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:px-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col gap-2 border-l border-outline-variant pl-5"
            >
              <span className="font-heading text-4xl text-text-primary sm:text-5xl">
                {stat.value}
              </span>

              <span className="text-xs font-medium uppercase tracking-[0.12em] text-text-secondary">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team */}
      <section className="border-b border-outline-variant py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-8">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Leadership
            </span>

            <h2 className="font-heading text-3xl text-text-primary sm:text-4xl md:text-5xl">
              Principals & Design Team
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {team.map((member, index) => (
              <article
                key={index}
                className="flex h-full flex-col gap-5 border border-outline-variant bg-surface-container-lowest p-6 md:p-8"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading text-2xl text-text-primary">
                    {member.name}
                  </h3>

                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-text-secondary">
                    {member.role}
                  </span>
                </div>

                <p className="text-sm leading-7 text-text-secondary">
                  {member.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Design Philosophy & Values */}
      <section className="border-b border-outline-variant bg-surface-container py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 md:px-8 lg:grid-cols-12 lg:gap-14">
          {/* Philosophy */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Studio Values
            </span>

            <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl md:text-5xl">
              What Guides Every Line We Draw.
            </h2>

            <p className="text-sm leading-7 text-text-secondary md:text-base">
              We believe good design is quiet. It reveals itself in the weight
              of a bronze door handle, the warmth of morning sun on limewash,
              and rooms that adapt gracefully as families grow.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {values.map((value, index) => (
              <article
                key={index}
                className="flex flex-col gap-4 border border-outline-variant bg-surface p-6 md:p-8"
              >
                <span className="font-heading text-2xl text-tertiary">
                  0{index + 1}
                </span>

                <h3 className="font-heading text-xl text-text-primary">
                  {value.title}
                </h3>

                <p className="text-sm leading-7 text-text-secondary">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-6 text-center md:px-8">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
            Work With Us
          </span>

          <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl md:text-5xl">
            Let&apos;s Shape a Home That Endures.
          </h2>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 border border-primary bg-primary px-7 py-4 text-sm font-medium text-text-white transition-colors duration-300 hover:bg-text-secondary"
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

export default AboutPage;
