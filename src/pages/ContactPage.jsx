import React from "react";
import { Link } from "react-router";

const ContactPage = () => {
  const contactDetails = [
    {
      icon: "mail",
      title: "Email",
      value: "hello@havenlyspaces.com",
      href: "mailto:hello@havenlyspaces.com",
    },
    {
      icon: "call",
      title: "Phone",
      value: "+1 (805) 555-0142",
      href: "tel:+18055550142",
    },
    {
      icon: "location_on",
      title: "Studio",
      value: "Santa Barbara, California",
      href: "https://maps.google.com/?q=Santa+Barbara+California",
    },
  ];

  const projectTypes = [
    "Residential Interior Design",
    "Home Renovation",
    "Furniture & Décor Styling",
    "Space Planning",
    "Commercial Interiors",
    "Other",
  ];

  return (
    <main className="bg-surface text-text-primary">
      {/* Hero */}
      <section className="border-b border-outline-variant">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-secondary" />

              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                Get in Touch
              </span>
            </div>

            <h1 className="max-w-4xl font-heading text-4xl leading-tight tracking-tight sm:text-5xl md:text-7xl">
              Let&apos;s Create
              <br />
              <span className="text-secondary">Something Beautiful.</span>
            </h1>

            <p className="max-w-2xl text-base leading-8 text-text-secondary md:text-lg">
              Whether you&apos;re planning a complete home transformation or
              simply looking for a fresh perspective, we&apos;d love to hear
              about your ideas.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="border-b border-outline-variant py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-8 lg:grid-cols-12 lg:gap-16">
          {/* Left Contact Information */}
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                Start a Conversation
              </span>

              <h2 className="font-heading text-3xl leading-tight sm:text-4xl">
                Tell Us About Your Space.
              </h2>

              <p className="text-sm leading-7 text-text-secondary">
                Share a little about your project, your vision, and what you
                hope to create. Our studio will be happy to discuss the
                possibilities with you.
              </p>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col">
              {contactDetails.map((detail, index) => (
                <a
                  key={index}
                  href={detail.href}
                  target={detail.title === "Studio" ? "_blank" : undefined}
                  rel={detail.title === "Studio" ? "noreferrer" : undefined}
                  className="group flex items-start gap-5 border-b border-outline-variant py-6 first:border-t"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-outline-variant bg-surface-container transition-colors group-hover:border-primary">
                    <span className="material-symbols-outlined text-xl text-secondary">
                      {detail.icon}
                    </span>
                  </span>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-text-secondary">
                      {detail.title}
                    </span>

                    <span className="text-base text-text-primary transition-colors group-hover:text-secondary">
                      {detail.value}
                    </span>
                  </div>

                  <span className="material-symbols-outlined ml-auto text-lg text-text-secondary transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </a>
              ))}
            </div>

            {/* Studio Hours */}
            <div className="border border-outline-variant bg-surface-container p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-xl text-secondary">
                  schedule
                </span>

                <h3 className="font-heading text-xl">Studio Hours</h3>
              </div>

              <div className="mt-5 flex flex-col gap-3 text-sm text-text-secondary">
                <div className="flex justify-between gap-4">
                  <span>Monday – Friday</span>
                  <span className="text-text-primary">9 AM – 5 PM</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span>Saturday</span>
                  <span className="text-text-primary">By Appointment</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span>Sunday</span>
                  <span className="text-text-primary">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(event) => event.preventDefault()}
              className="flex flex-col gap-7 border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 md:p-10"
            >
              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
                  Project Inquiry
                </span>

                <h2 className="font-heading text-3xl sm:text-4xl">
                  Tell Us More
                </h2>

                <p className="text-sm leading-7 text-text-secondary">
                  Complete the details below and let&apos;s begin planning your
                  space.
                </p>
              </div>

              {/* Name Fields */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="firstName" className="text-sm font-medium">
                    First Name
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="Your first name"
                    required
                    className="h-14 w-full border border-outline-variant bg-surface px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="text-sm font-medium">
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Your last name"
                    required
                    className="h-14 w-full border border-outline-variant bg-surface px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary"
                  />
                </div>
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="h-14 w-full border border-outline-variant bg-surface px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (000) 000-0000"
                    className="h-14 w-full border border-outline-variant bg-surface px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary"
                  />
                </div>
              </div>

              {/* Project Type */}
              <div className="flex flex-col gap-2">
                <label htmlFor="projectType" className="text-sm font-medium">
                  Project Type
                </label>

                <select
                  id="projectType"
                  name="projectType"
                  defaultValue=""
                  required
                  className="h-14 w-full border border-outline-variant bg-surface px-4 text-sm text-text-primary outline-none transition-colors focus:border-primary"
                >
                  <option value="" disabled>
                    Select your project type
                  </option>

                  {projectTypes.map((type, index) => (
                    <option key={index} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Project Location */}
              <div className="flex flex-col gap-2">
                <label htmlFor="location" className="text-sm font-medium">
                  Project Location
                </label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="City, State"
                  className="h-14 w-full border border-outline-variant bg-surface px-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary"
                />
              </div>

              {/* Budget */}
              <div className="flex flex-col gap-2">
                <label htmlFor="budget" className="text-sm font-medium">
                  Estimated Project Budget
                </label>

                <select
                  id="budget"
                  name="budget"
                  defaultValue=""
                  className="h-14 w-full border border-outline-variant bg-surface px-4 text-sm text-text-primary outline-none transition-colors focus:border-primary"
                >
                  <option value="" disabled>
                    Select your budget range
                  </option>

                  <option value="under-25k">Under $25,000</option>
                  <option value="25k-50k">$25,000 – $50,000</option>
                  <option value="50k-100k">$50,000 – $100,000</option>
                  <option value="100k-250k">$100,000 – $250,000</option>
                  <option value="250k-plus">$250,000+</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Tell Us About Your Project
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Share your ideas, inspiration, timeline, or anything else you'd like us to know..."
                  required
                  className="w-full resize-y border border-outline-variant bg-surface px-4 py-4 text-sm leading-7 text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 border border-primary bg-primary px-7 py-4 text-sm font-medium text-text-white transition-colors duration-200 hover:bg-text-secondary"
              >
                Send Project Inquiry
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </button>

              <p className="text-center text-xs leading-6 text-text-secondary">
                By submitting this form, you agree to be contacted by our studio
                regarding your project inquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="border-b border-outline-variant bg-surface-container">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-16 md:px-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
              Visit Our Studio
            </span>

            <h2 className="font-heading text-3xl leading-tight sm:text-4xl">
              A Place to Begin.
            </h2>

            <p className="text-sm leading-7 text-text-secondary">
              We welcome conversations about thoughtful interiors, architecture,
              and the spaces we call home.
            </p>

            <a
              href="https://maps.google.com/?q=Santa+Barbara+California"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 border-b border-primary pb-2 text-sm font-medium"
            >
              Get Directions
              <span className="material-symbols-outlined text-lg">
                arrow_outward
              </span>
            </a>
          </div>

          <div className="relative min-h-[280px] overflow-hidden border border-outline-variant bg-surface lg:col-span-7">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
              alt="Havenly Spaces studio inspired interior"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
              <a
                href="https://maps.google.com/?q=Santa+Barbara+California"
                target="_blank"
                rel="noreferrer"
                aria-label="Open studio location in Google Maps"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white bg-surface text-text-primary shadow-lg transition-transform hover:scale-110"
              >
                <span className="material-symbols-outlined text-2xl">
                  location_on
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center md:px-8 md:py-20">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-white/70">
            Your Next Chapter
          </span>

          <h2 className="max-w-3xl font-heading text-3xl leading-tight text-text-white sm:text-4xl md:text-5xl">
            Every Great Space Starts With a Conversation.
          </h2>

          <p className="max-w-xl text-sm leading-7 text-text-white/70">
            We look forward to hearing what you have in mind.
          </p>

          <Link
            to="/projects"
            className="inline-flex items-center gap-3 border border-surface bg-surface px-7 py-4 text-sm font-medium text-text-primary transition-colors hover:bg-surface-container"
          >
            Explore Our Work
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
