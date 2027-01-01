import { useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import type { PageRoute } from '../types';

interface HomePageProps {
  totalRegistered: number;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMAGE = '/src/assets/images/campus_navy_architecture_1798811005119.jpg';

export function HomePage({ totalRegistered, onNavigate }: HomePageProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 md:py-16 lg:py-20">
      {/* Split Hero */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-3 text-sm font-medium text-blue-300">
            B.Tech CSE Mini Project · Python &amp; Flask
          </p>
          <h1 className="headline-balance mb-5 text-[clamp(2.25rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            Student Registration System
          </h1>
          <p className="mb-8 max-w-[52ch] text-base leading-relaxed text-[#98a9c5]">
            A straightforward, beginner-friendly web application that collects student
            personal and academic details through a validated registration form and
            displays a clean confirmation summary.
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/register')}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-cobalt-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-cobalt-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              Register Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/files')}
              className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-lg border border-navy-800 bg-navy-900 px-6 py-3 text-sm font-semibold text-[#e2eaf6] transition-colors duration-150 hover:border-navy-700 hover:bg-navy-850 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              View Flask Files
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#98a9c5]">
            <span>In-memory storage</span>
            <span aria-hidden="true">·</span>
            <span>Server-side validation</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-[#cbd6e8]">
              {totalRegistered} {totalRegistered === 1 ? 'student' : 'students'} registered this session
            </span>
          </div>
        </div>

        {/* Campus Visual Panel */}
        <div className="relative overflow-hidden rounded-xl border border-navy-800 bg-navy-900 lg:col-span-6">
          {!imageError ? (
            <img
              src={HERO_IMAGE}
              alt="Modern university engineering campus atrium at dusk"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full min-h-[280px] w-full object-cover lg:min-h-[380px]"
            />
          ) : (
            <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0e1930] via-[#132548] to-[#0a1120] p-8 text-center lg:min-h-[380px]">
              <Building2 className="mb-3 h-10 w-10 text-blue-400" aria-hidden="true" />
              <p className="font-display text-lg font-semibold text-white">
                Engineering Department Portal
              </p>
              <p className="mt-1 text-sm text-[#98a9c5]">
                Academic Registration &amp; Student Confirmation
              </p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
          <div className="absolute right-0 bottom-0 left-0 p-6">
            <p className="font-display text-base font-semibold text-white">
              Ready to submit your details?
            </p>
            <p className="mt-1 text-sm text-[#cbd6e8]">
              Name, roll number, email, department, year, gender, and 10-digit phone number.
            </p>
          </div>
        </div>
      </section>

      {/* Registration Checklist & Core Architecture */}
      <section className="mt-16 border-t border-navy-800 pt-12 md:mt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
          <div>
            <p className="mb-2 font-mono text-xs font-medium text-blue-300 tabular-nums">
              01. Flask Routing
            </p>
            <h2 className="mb-2 text-lg font-semibold text-white">
              Clean GET &amp; POST Flow
            </h2>
            <p className="text-sm leading-relaxed text-[#98a9c5]">
              Connects the homepage, registration form, result confirmation page, and project
              overview using standard Flask routes and <code className="text-blue-200">request.form</code>.
            </p>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-medium text-blue-300 tabular-nums">
              02. Input Validation
            </p>
            <h2 className="mb-2 text-lg font-semibold text-white">
              Friendly Error Handling
            </h2>
            <p className="text-sm leading-relaxed text-[#98a9c5]">
              Blocks empty submissions, verifies email formatting, requires a roll number and
              department selection, and checks that phone numbers contain 10 valid digits.
            </p>
          </div>

          <div>
            <p className="mb-2 font-mono text-xs font-medium text-blue-300 tabular-nums">
              03. Instant Summary
            </p>
            <h2 className="mb-2 text-lg font-semibold text-white">
              Session Confirmation
            </h2>
            <p className="text-sm leading-relaxed text-[#98a9c5]">
              Stores valid student records in memory with no database setup required and displays
              each submission clearly on the result page.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
