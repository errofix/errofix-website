
"use client";

import { useState } from "react";
import {
  Smartphone,
  Tablet,
  Laptop,
  Watch,
  Headphones,
  Glasses,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "iPhone Diagnostics",
    description: "Professional diagnosis of Apple device faults and performance issues.",
  },
  {
    number: "02",
    title: "iCloud & Activation Support",
    description: "Assistance with legitimate account access and activation issues.",
  },
  {
    number: "03",
    title: "iOS Software Repair",
    description: "iOS errors, updates, restore problems and software troubleshooting.",
  },
  {
    number: "04",
    title: "Boot Loop & Recovery",
    description: "Troubleshooting devices stuck on Apple logo or recovery mode.",
  },
  {
    number: "05",
    title: "Battery Replacement",
    description: "Battery health assessment and replacement services.",
  },
  {
    number: "06",
    title: "Screen & Display Repair",
    description: "Screen replacement and display troubleshooting.",
  },
  {
    number: "07",
    title: "Charging Port Repair",
    description: "Charging problems, port inspection and repair.",
  },
  {
    number: "08",
    title: "Camera & Speaker Repair",
    description: "Camera, microphone and audio troubleshooting.",
  },
  {
    number: "09",
    title: "Apple Spare Parts",
    description: "Apple device replacement parts and accessories.",
  },
  {
    number: "10",
    title: "Data Backup & Transfer",
    description: "Secure data backup and transfer between devices.",
  },
  {
    number: "11",
    title: "Face ID Troubleshooting",
    description: "Diagnosis of Face ID and related sensor issues.",
  },
  {
    number: "12",
    title: "General Apple Support",
    description: "Professional assistance with other Apple device problems.",
  },
];

const whatsapp = "https://wa.me/2347078766970";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* NAVIGATION */}
      <nav className="relative z-50 flex items-center justify-between border-b border-white/[0.07] px-6 py-6 md:px-14 lg:px-20">
        <a href="#" className="text-3xl font-bold tracking-[-0.07em]">
          errofix<span className="text-blue-400">.</span>
        </a>

        <div className="hidden items-center gap-10 text-sm text-gray-400 md:flex">
          <a href="#services" className="transition hover:text-white">Services</a>
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#contact" className="transition hover:text-white">Contact</a>
        </div>

        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-blue-100 md:block"
        >
          Contact ERROFIX ↗
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className="rounded-full border border-white/20 px-5 py-2 text-sm md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div className="relative z-40 flex flex-col gap-6 border-b border-white/10 bg-[#0b0d11] px-8 py-8 text-gray-300 md:hidden">
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a href={whatsapp} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            WhatsApp ↗
          </a>
        </div>
      )}

      {/* HERO - ORIGINAL DESIGN */}
      <section className="mx-auto grid min-h-[680px] max-w-[1600px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-14 lg:px-20">

        {/* HERO TEXT */}
        <div className="relative z-20 w-full">

          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-400" />
            <p className="text-[11px] tracking-[0.25em] text-gray-400">
              APPLE DEVICE TROUBLESHOOTING SPECIALISTS
            </p>
          </div>

          <h1 className="font-semibold leading-[1.12] tracking-[-0.045em]">
            <span className="block whitespace-nowrap text-[clamp(2.5rem,4.1vw,4.25rem)]">
              Your Apple device.
            </span>
            <span className="mt-3 block whitespace-nowrap text-[clamp(2.3rem,3.8vw,4rem)] text-gray-500">
              In trusted hands.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-gray-400">
            Professional iPhone diagnostics, iOS troubleshooting and software
            support. Precision, transparency and reliable service.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-blue-100"
            >
              Book a Diagnosis ↗
            </a>

            <a
              href="#services"
              className="rounded-full border border-white/20 px-7 py-4 text-sm transition hover:border-blue-400"
            >
              Explore Services
            </a>
          </div>

          <p className="mt-14 text-xs tracking-[0.2em] text-gray-500">
            <span className="mr-3 text-blue-400">●</span>
            BAUCHI, NIGERIA <span className="mx-2">/</span> ERROFIX
          </p>
        </div>

        {/* ORIGINAL DEVICE SHOWCASE */}
        <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d]">

          <div className="absolute h-80 w-80 rounded-full bg-blue-500/10 blur-[110px]" />

          <div className="absolute right-8 top-8 text-right">
            <p className="text-xs tracking-[0.3em] text-gray-500">ERROFIX</p>
            <p className="mt-1 text-[10px] text-gray-700">APPLE ECOSYSTEM</p>
          </div>

          {/* DEVICE GROUP */}
          <div className="relative z-10 flex h-[340px] w-full items-center justify-center">

            {/* LEFT IPHONE */}
            <div className="absolute left-[5%] top-12 h-60 w-28 -rotate-12 rounded-[2rem] border border-white/30 bg-gradient-to-br from-gray-400 via-gray-800 to-black shadow-2xl">
              <div className="mx-auto mt-3 h-2 w-10 rounded-full bg-black" />
              <span className="absolute bottom-5 left-0 right-0 text-center text-[9px] text-white/70">
                iPHONE
              </span>
            </div>

            {/* VISION PRO */}
            <div className="relative z-20 flex h-36 w-60 items-center justify-center rounded-[3rem] border border-white/40 bg-gradient-to-b from-gray-300 via-gray-600 to-gray-900 shadow-[0_0_70px_rgba(255,255,255,0.12)]">
              <div className="h-20 w-48 rounded-[2rem] border border-white/30 bg-gradient-to-r from-gray-900 via-gray-500 to-gray-900" />
              <span className="absolute bottom-3 text-[9px] tracking-[0.3em] text-white/70">
                VISION PRO
              </span>
            </div>

            {/* RIGHT DEVICE */}
            <div className="absolute right-[5%] top-16 h-60 w-28 rotate-12 rounded-[2rem] border border-white/30 bg-gradient-to-br from-gray-300 via-gray-700 to-black shadow-2xl">
              <div className="mx-auto mt-3 h-2 w-10 rounded-full bg-black" />
              <span className="absolute bottom-5 left-0 right-0 text-center text-[9px] text-white/70">
                APPLE
              </span>
            </div>

          </div>

          {/* SHOWCASE CAPTION */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/[0.08] bg-black/40 px-7 py-6">
            <p className="text-[10px] tracking-[0.3em] text-gray-500">
              TECHNOLOGY · PRECISION · TRUST
            </p>
            <p className="mt-2 text-sm text-white/80">
              A world of Apple innovation.
            </p>
          </div>

        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-white/[0.08] bg-white/[0.02] px-6 py-9 md:px-14 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          {[
            ["01", "Genuine Support", "Trusted and professional"],
            ["02", "Careful Diagnosis", "Precision before repair"],
            ["03", "Expert Care", "Quality-focused service"],
          ].map(([number, title, description]) => (
            <div key={number} className="flex items-center gap-5">
              <span className="text-sm text-blue-400">{number}</span>
              <div>
                <h3 className="font-medium">{title}</h3>
                <p className="mt-1 text-sm text-gray-500">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES - CLICKABLE CARDS */}
      <section id="services" className="mx-auto max-w-[1600px] px-6 py-28 md:px-14 lg:px-20">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs tracking-[0.35em] text-blue-400">
              WHAT WE DO
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              Expert care.
              <span className="block text-gray-500">Precision in every detail.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-gray-400">
            Dedicated Apple device troubleshooting and software support,
            delivered with attention to detail and a commitment to quality.
            Select a service to submit your request.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <button
              key={service.number}
              type="button"
              onClick={() => {
                setSelectedService(service.title);
                setFormOpen(true);
              }}
              className="group relative min-h-[260px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.055] to-transparent p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40"
            >
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-500/[0.04] blur-3xl transition group-hover:bg-blue-500/10" />

              <div className="relative flex items-center justify-between">
                <span className="text-sm tracking-widest text-blue-400">
                  {service.number}
                </span>

                <span className="text-xl text-gray-600 transition group-hover:translate-x-1 group-hover:text-blue-400">
                  ↗
                </span>
              </div>

              <div className="relative mt-12">
                <h3 className="text-xl font-medium tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {service.description}
                </p>

                <p className="mt-5 text-xs tracking-wider text-blue-400">
                  REQUEST THIS SERVICE →
                </p>
              </div>
            </button>
          ))}

        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Need help with your Apple device?
          </p>

          <button
            type="button"
            onClick={() => {
              setSelectedService("General Apple Support");
              setFormOpen(true);
            }}
            className="text-sm font-medium text-white transition hover:text-blue-400"
          >
            Speak with ERROFIX ↗
          </button>
        </div>

      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#111315] px-6 py-24 md:px-14 lg:px-20">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-3xl" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 md:flex-row md:items-center">

          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              Need Assistance?
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Let's get your Apple device <span className="text-white/40">back on track.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/50 md:text-base">
              Tell us what's wrong. Our team will help you understand the next
              steps and available support options.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/2347078766970?text=Hello%20ERROFIX%2C%20I%20need%20assistance%20with%20my%20Apple%20device."
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-black transition hover:bg-blue-400"
            >
              Contact on WhatsApp →
            </a>

            <a
              href="tel:+2347078766970"
              className="rounded-full border border-white/15 px-7 py-4 text-center text-sm font-semibold text-white transition hover:border-white/40"
            >
              Call ERROFIX
            </a>
          </div>

        </div>
      </section>

      {/* SERVICE LOCATION */}
      <section className="border-y border-white/[0.06] bg-[#08090a] px-6 py-24 md:px-14 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              Our Location
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Local expertise. <span className="text-white/40">Professional care.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/50">
              ERROFIX provides Apple device troubleshooting and software repair
              support in Bauchi, Nigeria. Contact us to discuss your device and
              arrange your service.
            </p>

            <div className="mt-8 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/30">Location</p>
                <p className="mt-1 text-white">Bauchi, Nigeria</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-white/30">Service enquiries</p>
                <a
                  href="https://wa.me/2347078766970"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-white transition hover:text-blue-400"
                >
                  Chat with ERROFIX on WhatsApp →
                </a>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#171a20] via-[#0d0f12] to-black p-8">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-blue-400/10" />
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-blue-400/10" />

            <div className="relative">
              <span className="text-4xl text-blue-400">⌖</span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
                Find ERROFIX
              </p>
              <h3 className="mt-2 text-3xl font-semibold text-white">Bauchi</h3>
              <p className="mt-2 text-sm text-white/40">Bauchi State, Nigeria</p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=ERROFIX+Bauchi+Nigeria"
              target="_blank"
              rel="noreferrer"
              className="relative mt-10 inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm text-white transition hover:border-blue-400/50 hover:bg-white/5"
            >
              Open Google Maps <span>↗</span>
            </a>
          </div>

        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="bg-[#0b0c0e] px-6 py-24 md:px-14 lg:px-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              How We Work
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              A better experience, <span className="text-white/40">step by step.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/50">
              We keep the process clear, structured and focused on your device.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Tell us",
                description: "Describe your device, its model and the issue you're experiencing.",
              },
              {
                number: "02",
                title: "Assessment",
                description: "We review the problem and explain the available support options.",
              },
              {
                number: "03",
                title: "Approval",
                description: "You receive the details and approve the proposed work before it begins.",
              },
              {
                number: "04",
                title: "Resolution",
                description: "We carry out the agreed service and update you on the outcome.",
              },
            ].map((step) => (
              <div key={step.number} className="relative border-t border-white/10 pt-7">
                <span className="text-sm font-semibold tracking-widest text-blue-400">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/45">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* REPAIR SHOWCASE */}
      <section className="border-y border-white/[0.06] bg-[#070809] px-6 py-24 md:px-14 lg:px-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              The ERROFIX Standard
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Precision in every <span className="text-white/40">detail.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/50 md:text-base">
              From software troubleshooting to hardware support, every device
              receives a careful and methodical approach.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <div className="group relative min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#17191d] to-black p-8">
              <div className="absolute right-8 top-8 text-5xl text-white/10">01</div>
              <div className="flex h-full flex-col justify-end">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                  Software Support
                </p>
                <h3 className="text-2xl font-semibold text-white">System recovery</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/50">
                  Professional troubleshooting for iOS errors, boot loops,
                  activation issues and software-related problems.
                </p>
              </div>
            </div>

            <div className="group relative min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#17191d] to-black p-8">
              <div className="absolute right-8 top-8 text-5xl text-white/10">02</div>
              <div className="flex h-full flex-col justify-end">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                  Hardware Support
                </p>
                <h3 className="text-2xl font-semibold text-white">Device restoration</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/50">
                  Careful assessment and repair support for screens, batteries,
                  charging ports and other hardware concerns.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#090a0b] px-6 py-24 md:px-14 lg:px-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              Customer Experiences
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Trust is built through <span className="text-white/40">every repair.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/50 md:text-base">
              Every device deserves careful attention, clear communication,
              and a professional troubleshooting experience.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {[
              {
                quote: "Professional attention and clear communication from start to finish.",
                name: "Customer Experience",
                service: "Device Support",
              },
              {
                quote: "A straightforward process that keeps you informed about your device.",
                name: "Customer Experience",
                service: "Software Troubleshooting",
              },
              {
                quote: "Careful handling and attention to the details that matter.",
                name: "Customer Experience",
                service: "Apple Device Care",
              },
            ].map((review, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"
              >
                <div className="mb-6 flex gap-1 text-blue-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>★</span>
                  ))}
                </div>

                <p className="min-h-20 text-sm leading-7 text-white/75">
                  “{review.quote}”
                </p>

                <div className="mt-8 border-t border-white/[0.08] pt-5">
                  <p className="text-sm font-semibold text-white">{review.name}</p>
                  <p className="mt-1 text-xs text-white/40">{review.service}</p>
                </div>
              </div>
            ))}

          </div>

          <p className="mt-8 text-xs text-white/30">
            These are illustrative experience statements, not verified customer reviews.
          </p>

        </div>
      </section>

      {/* SERVICE BOOKING */}
<section className="relative overflow-hidden bg-[#080808] px-6 py-28 md:px-14 lg:px-20">
  <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[120px]" />

  <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

    {/* LEFT CONTENT */}
    <div>
      <p className="text-xs tracking-[0.35em] text-blue-400">
        BOOK YOUR SERVICE
      </p>

      <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
        Your device.
        <span className="block text-gray-500">
          Our attention.
        </span>
      </h2>

      <p className="mt-7 max-w-lg text-sm leading-8 text-gray-400">
        Tell us about your Apple device and the issue you're experiencing.
        Our team will review your request and guide you on the next step.
      </p>

      <div className="mt-10 space-y-5">
        {[
          "Tell us about your device",
          "Describe the issue",
          "Continue directly to WhatsApp"
        ].map((item, index) => (
          <div key={item} className="flex items-center gap-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/30 text-xs text-blue-400">
              0{index + 1}
            </span>
            <p className="text-sm text-gray-400">{item}</p>
          </div>
        ))}
      </div>
    </div>

    {/* BOOKING FORM */}
    <div className="rounded-3xl border border-white/10 bg-[#101113] p-7 shadow-2xl md:p-10">

      <div className="mb-8">
        <p className="text-xs tracking-[0.25em] text-blue-400">
          SERVICE REQUEST
        </p>
        <h3 className="mt-3 text-2xl font-semibold">
          Tell us what you need.
        </h3>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          const data = new FormData(e.currentTarget);

          const message = `Hello ERROFIX, I would like to request a service.

Name: ${data.get("bookingName")}
WhatsApp: ${data.get("bookingPhone")}
Device: ${data.get("bookingDevice")}
Service: ${data.get("bookingService")}

Preferred Date: ${data.get("bookingDate")}

Problem Description:
${data.get("bookingProblem")}`;

          window.open(
            `${whatsapp}?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
          );

          e.currentTarget.reset();
        }}
        className="space-y-5"
      >

        <div>
          <label className="mb-2 block text-xs text-gray-400">
            Full Name
          </label>
          <input
            name="bookingName"
            required
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs text-gray-400">
            WhatsApp Number
          </label>
          <input
            name="bookingPhone"
            required
            type="tel"
            placeholder="+234..."
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs text-gray-400">
            Apple Device
          </label>
          <select
            name="bookingDevice"
            required
            defaultValue=""
            className="w-full rounded-xl border border-white/10 bg-[#151515] px-4 py-4 text-sm text-gray-300 outline-none focus:border-blue-400"
          >
            <option value="" disabled>Select your device</option>
            <option>iPhone</option>
            <option>iPad</option>
            <option>MacBook</option>
            <option>Apple Watch</option>
            <option>AirPods</option>
            <option>Vision Pro</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs text-gray-400">
            Service Required
          </label>
          <select
            name="bookingService"
            required
            defaultValue=""
            className="w-full rounded-xl border border-white/10 bg-[#151515] px-4 py-4 text-sm text-gray-300 outline-none focus:border-blue-400"
          >
            <option value="" disabled>Select a service</option>
            {services.map((service) => (
              <option key={service.number} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs text-gray-400">
            Preferred Date
          </label>
          <input
            name="bookingDate"
            type="date"
            min="2026-12-19"
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-gray-300 outline-none focus:border-blue-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs text-gray-400">
            Describe Your Problem
          </label>
          <textarea
            name="bookingProblem"
            required
            rows={4}
            placeholder="Tell us what is happening with your device..."
            className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-white px-6 py-4 text-sm font-semibold text-black transition hover:bg-blue-100"
        >
          Continue to WhatsApp ↗
        </button>

        <p className="text-center text-xs leading-6 text-gray-600">
          Your request will be prepared in WhatsApp for you to review and send.
        </p>

      </form>
    </div>

  </div>
</section>

      {/* DEVICE COMPATIBILITY */}
      <section className="border-y border-white/[0.08] bg-[#0c0e12] px-6 py-24 md:px-14 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.35em] text-blue-400">
                APPLE ECOSYSTEM
              </p>

              <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
                One destination.
                <span className="block text-gray-500">
                  Across your Apple devices.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              Explore our device support categories. Available services depend
              on the model, issue and parts availability.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">

            {[
              { icon: Smartphone, name: "iPhone", detail: "Diagnostics & repair" },
              { icon: Tablet, name: "iPad", detail: "Device support" },
              { icon: Laptop, name: "MacBook", detail: "Software support" },
              { icon: Watch, name: "Apple Watch", detail: "Device assistance" },
              { icon: Headphones, name: "AirPods", detail: "Audio troubleshooting" },
              { icon: Glasses, name: "Vision Pro", detail: "Device assistance" },
            ].map((device) => {
              const DeviceIcon = device.icon;

              return (
                <a
                  key={device.name}
                  href={`${whatsapp}?text=${encodeURIComponent(
                    `Hello ERROFIX, I need support for my ${device.name}. Please let me know the available services.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/[0.05]"
                >
                  <div className="flex justify-center">
                    <DeviceIcon
                      size={42}
                      strokeWidth={1.3}
                      className="text-gray-400 transition duration-300 group-hover:scale-110 group-hover:text-blue-400"
                    />
                  </div>

                  <h3 className="mt-6 text-base font-medium text-white">
                    {device.name}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-gray-500">
                    {device.detail}
                  </p>

                  <span className="mt-5 inline-block text-xs text-blue-400 opacity-0 transition group-hover:opacity-100">
                    Enquire ↗
                  </span>
                </a>
              );
            })}

          </div>
        </div>
      </section>

      {/* WHY CHOOSE ERROFIX */}
      <section className="relative overflow-hidden bg-[#080808] px-6 py-24 md:px-14 lg:px-20">

        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.35em] text-blue-400">
              THE ERROFIX STANDARD
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
              More than a repair.
              <span className="block text-gray-500">
                A commitment to quality.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-gray-400">
              Every device deserves attention, every problem deserves proper
              diagnosis, and every customer deserves clear communication.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                number: "01",
                title: "Professional Diagnosis",
                description: "We investigate the problem before recommending a solution."
              },
              {
                number: "02",
                title: "Careful Handling",
                description: "Your Apple device receives attention throughout the service process."
              },
              {
                number: "03",
                title: "Clear Communication",
                description: "We explain the issue and available service options clearly."
              },
              {
                number: "04",
                title: "Customer Focus",
                description: "Reliable support and a service experience built around your needs."
              }
            ].map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/[0.045]"
              >
                <span className="text-sm tracking-widest text-blue-400">
                  {item.number}
                </span>

                <h3 className="mt-12 text-xl font-medium text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>

                <div className="mt-8 h-px w-10 bg-blue-400/60 transition-all duration-300 group-hover:w-full" />
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="border-y border-white/[0.08] bg-[#0b0c0e] px-6 py-24 md:px-14 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div>
            <p className="text-xs tracking-[0.35em] text-blue-400">
              FREQUENTLY ASKED QUESTIONS
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
              Questions?
              <span className="block text-gray-500">We've got answers.</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-gray-400">
              Find answers to common questions about our Apple device
              troubleshooting, repair services and booking process.
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 border-b border-blue-400/50 pb-2 text-sm transition hover:text-blue-400"
            >
              Still have questions? Contact us ↗
            </a>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-3">

            {[
              {
                question: "Which Apple devices do you support?",
                answer: "We provide troubleshooting and support for iPhones and other compatible Apple devices. Contact us with your model to confirm the service available."
              },
              {
                question: "Do you diagnose devices before repair?",
                answer: "Yes. We assess the device and its symptoms before recommending an appropriate repair or troubleshooting solution."
              },
              {
                question: "Do you replace screens and batteries?",
                answer: "Yes. Screen and battery replacement services are available depending on the device model and parts availability."
              },
              {
                question: "Can I ask for a repair estimate first?",
                answer: "Yes. Send us your device model and a description of the problem through WhatsApp. We will discuss the available options and estimated cost."
              },
              {
                question: "How do I book a service?",
                answer: "Choose a service from our Services section, complete the request form and continue to WhatsApp to send us your details."
              },
              {
                question: "Where is ERROFIX located?",
                answer: "ERROFIX is based in Bauchi, Nigeria. Contact us through WhatsApp for location and service arrangements."
              }
            ].map((faq, index) => (
              <details
                key={index}
                className="group border-b border-white/10 py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium text-white">
                  {faq.question}

                  <span className="text-xl text-blue-400 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-5 max-w-xl text-sm leading-8 text-gray-400">
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="relative overflow-hidden border-y border-white/[0.08] bg-[#0c0e12] px-6 py-28 md:px-14 lg:px-20"
      >
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-500/[0.05] blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:items-center">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />
              <p className="text-xs tracking-[0.35em] text-blue-400">
                ABOUT ERROFIX
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Technology deserves precision.
              <span className="mt-2 block text-gray-500">
                Your device deserves care.
              </span>
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-gray-400">
              ERROFIX is focused on Apple device troubleshooting and software
              support. We approach every device with careful diagnostics,
              attention to detail and a commitment to reliable service.
            </p>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 border-b border-blue-400/50 pb-2 text-sm font-medium transition hover:text-blue-400"
            >
              Get in touch with us <span>↗</span>
            </a>
          </div>

          <div className="grid gap-4">

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <span className="text-xs tracking-[0.3em] text-blue-400">01 / APPROACH</span>
              <h3 className="mt-5 text-xl font-medium">Diagnosis before solutions.</h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                We focus on understanding the problem before recommending
                the appropriate support.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <span className="text-xs tracking-[0.3em] text-blue-400">02 / STANDARD</span>
              <h3 className="mt-5 text-xl font-medium">Precision and transparency.</h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                Clear communication and careful handling are central to
                the ERROFIX service experience.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <span className="text-xs tracking-[0.3em] text-blue-400">03 / COMMITMENT</span>
              <h3 className="mt-5 text-xl font-medium">Your device matters.</h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                Our goal is to provide dependable Apple device troubleshooting
                and customer-focused support.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden px-6 py-32 text-center md:px-14"
      >
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.08] blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-blue-400" />
            <p className="text-xs tracking-[0.35em] text-blue-400">
              LET'S CONNECT
            </p>
            <span className="h-px w-8 bg-blue-400" />
          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Your device needs attention?
            <span className="mt-3 block text-gray-500">
              We're here to help.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-gray-400">
            Tell us what's happening with your Apple device.
            Let's discuss the right support for your situation.
          </p>

          <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <button
              type="button"
              onClick={() => {
                setSelectedService("General Apple Support");
                setFormOpen(true);
              }}
              className="rounded-full bg-white px-9 py-4 text-sm font-semibold text-black transition hover:scale-[1.03] hover:bg-blue-100"
            >
              Request a Service ↗
            </button>

            <a
              href="#services"
              className="rounded-full border border-white/20 px-9 py-4 text-sm transition hover:border-blue-400"
            >
              View Our Services
            </a>

          </div>

          <p className="mt-10 text-xs tracking-[0.2em] text-gray-600">
            ERROFIX · BAUCHI, NIGERIA
          </p>

        </div>
      </section>

      {/* FOOTER */}
      {/* FLOATING WHATSAPP BUTTON */}
<a
  href="https://wa.me/2347078766970?text=Hello%20ERROFIX%2C%20I%20need%20help%20with%20my%20Apple%20device."
  target="_blank"
  rel="noreferrer"
  aria-label="Contact ERROFIX on WhatsApp"
  className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-green-400/30 bg-[#111] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(34,197,94,0.15)] transition hover:-translate-y-1 hover:border-green-400"
>
  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500 text-xl text-white">
    ☎
  </span>
  <span>Chat with us</span>
</a>

{/* FOOTER */}
<footer className="border-t border-white/[0.08] bg-[#070809] px-6 pt-20 pb-8 md:px-14 lg:px-20">

  <div className="mx-auto max-w-7xl">

    {/* MAIN FOOTER */}
    <div className="grid gap-14 border-b border-white/[0.08] pb-16 md:grid-cols-2 lg:grid-cols-4">

      {/* BRAND */}
      <div className="lg:col-span-2">
        <a href="#" className="text-4xl font-bold tracking-[-0.07em]">
          errofix<span className="text-blue-400">.</span>
        </a>

        <p className="mt-6 max-w-sm text-sm leading-8 text-gray-500">
          Your trusted Apple device troubleshooting and software support specialist.
          Precision, transparency and reliable service for every device.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]" />
          <p className="text-[10px] tracking-[0.25em] text-gray-500">
            TECHNOLOGY · PRECISION · TRUST
          </p>
        </div>
      </div>

      {/* NAVIGATION */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.25em] text-white">
          EXPLORE
        </h3>

        <div className="mt-7 flex flex-col gap-5 text-sm text-gray-500">
          <a href="#services" className="transition hover:text-blue-400">
            Our Services ↗
          </a>
          <a href="#about" className="transition hover:text-blue-400">
            About ERROFIX ↗
          </a>
          <a href="#contact" className="transition hover:text-blue-400">
            Contact Us ↗
          </a>
        </div>
      </div>

      {/* CONTACT */}
      <div>
        <h3 className="text-xs font-semibold tracking-[0.25em] text-white">
          GET IN TOUCH
        </h3>

        <div className="mt-7 space-y-5 text-sm text-gray-500">
          <div>
            <p className="mb-2 text-xs tracking-widest text-gray-600">
              LOCATION
            </p>
            <p>Bauchi, Nigeria</p>
          </div>

          <div>
            <p className="mb-2 text-xs tracking-widest text-gray-600">
              WHATSAPP
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-blue-400"
            >
              +234 707 876 6970 ↗
            </a>
          </div>
        </div>
      </div>

    </div>

    {/* BOTTOM FOOTER */}
    <div className="flex flex-col justify-between gap-5 pt-8 text-xs text-gray-600 sm:flex-row sm:items-center">

      <p>
        © 2026 ERROFIX. All rights reserved.
      </p>

      <p className="tracking-[0.2em]">
        BUILT ON PRECISION.
      </p>

      <a
        href="#"
        className="transition hover:text-white"
      >
        Back to top ↑
      </a>

    </div>

  </div>
</footer>
      {/* SERVICE REQUEST POPUP */}
      {formOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-md"
          onClick={() => setFormOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-form-title"
            className="relative my-auto w-full max-w-xl rounded-3xl border border-white/10 bg-[#101216] p-7 shadow-2xl md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close service request form"
              className="absolute right-6 top-6 text-2xl text-gray-400 hover:text-white"
            >
              ×
            </button>

            <p className="text-xs tracking-[0.3em] text-blue-400">
              ERROFIX SERVICE REQUEST
            </p>

            <h2
              id="service-form-title"
              className="mt-4 text-3xl font-semibold text-white"
            >
              Tell us what needs fixing.
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Complete the details below. Your request will open directly in our WhatsApp chat.
            </p>

            <form
              className="mt-8 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();

                const data = new FormData(e.currentTarget);

                const name = String(data.get("name") || "");
                const phone = String(data.get("phone") || "");
                const device = String(data.get("device") || "");
                const problem = String(data.get("problem") || "");

                const message = `Hello ERROFIX, I would like to request a service.

Name: ${name}
WhatsApp Number: ${phone}
Device Model: ${device}
Selected Service: ${selectedService}

Problem Description:
${problem}

Please let me know the next steps.`;

                const whatsappUrl = `https://wa.me/2347078766970?text=${encodeURIComponent(message)}`;

                window.open(whatsappUrl, "_blank", "noopener,noreferrer");

                setFormOpen(false);
              }}
            >

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Selected Service
                </label>
                <div className="rounded-xl border border-blue-400/30 bg-blue-400/5 px-4 py-4 text-sm text-blue-300">
                  {selectedService}
                </div>
              </div>

              <div>
                <label htmlFor="customer-name" className="mb-2 block text-sm text-gray-300">
                  Full Name
                </label>
                <input
                  id="customer-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <div>
                <label htmlFor="customer-phone" className="mb-2 block text-sm text-gray-300">
                  WhatsApp Number
                </label>
                <input
                  id="customer-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+234..."
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <div>
                <label htmlFor="device-model" className="mb-2 block text-sm text-gray-300">
                  Apple Device Model
                </label>
                <input
                  id="device-model"
                  name="device"
                  type="text"
                  required
                  placeholder="e.g. iPhone 13 Pro Max"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <div>
                <label htmlFor="device-problem" className="mb-2 block text-sm text-gray-300">
                  Describe Your Problem
                </label>
                <textarea
                  id="device-problem"
                  name="problem"
                  required
                  rows={4}
                  placeholder="Explain exactly what is happening with your device..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-blue-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-400"
              >
                Send Request on WhatsApp ↗
              </button>

              <p className="text-center text-xs text-gray-500">
                Your request will be prepared in WhatsApp for you to send.
              </p>

            </form>
          </div>
        </div>
      )}

    </main>
  );
}
