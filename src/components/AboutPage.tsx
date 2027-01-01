import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const ROUTES = [
  { route: '/', method: 'GET', handler: 'home()', purpose: 'Displays the welcome homepage and Register Now button.' },
  { route: '/register', method: 'GET', handler: 'register()', purpose: 'Shows the blank student registration form.' },
  { route: '/register', method: 'POST', handler: 'register()', purpose: 'Reads request.form, validates inputs, and saves valid data in memory.' },
  { route: '/result', method: 'GET', handler: 'result()', purpose: 'Displays the latest submitted student registration summary.' },
  { route: '/about', method: 'GET', handler: 'about()', purpose: 'Shows project purpose, technologies, and route overview.' },
];

const TEST_CASES = [
  { label: 'Valid student details', expected: 'Redirects to /result with confirmation banner and formatted summary.' },
  { label: 'Empty registration form', expected: 'Returns HTTP 400 and shows friendly errors for all 7 required fields.' },
  { label: 'Invalid email address', expected: 'Flags email format error while keeping valid fields filled in.' },
  { label: 'Missing roll number', expected: 'Displays "Roll number is required." inline and in error summary.' },
  { label: 'Invalid phone number', expected: 'Rejects letters or numbers that are not exactly 10 digits.' },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 md:py-16">
      <div className="mb-10">
        <p className="mb-2 text-sm font-medium text-blue-300">Project Documentation</p>
        <h1 className="headline-balance mb-3 text-[clamp(1.85rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-white">
          About This Project
        </h1>
        <p className="max-w-[66ch] text-base leading-relaxed text-[#98a9c5]">
          Designed as a first-year B.Tech Computer Science &amp; Engineering mini project to
          demonstrate how Python Flask routes connect HTML forms, Jinja2 templates, and
          responsive CSS styling without database complexity.
        </p>
      </div>

      <section className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-xl border border-navy-800 bg-navy-900 p-6 sm:p-7">
          <h2 className="mb-3 text-lg font-semibold text-white">Project Purpose</h2>
          <p className="mb-3 text-sm leading-relaxed text-[#98a9c5]">
            The Student Registration System provides a clean workflow for collecting student
            identity, academic department, year of study, gender, and contact details. Every
            submission is validated on the server before displaying a confirmation summary.
          </p>
          <p className="text-sm leading-relaxed text-[#98a9c5]">
            Records are stored in Python memory using a simple list and dictionary so
            beginners can focus on HTTP requests, form handling, and template rendering
            without setting up SQL or authentication.
          </p>
        </article>

        <article className="rounded-xl border border-navy-800 bg-navy-900 p-6 sm:p-7">
          <h2 className="mb-3 text-lg font-semibold text-white">Technologies Used</h2>
          <ul className="space-y-2.5 text-sm text-[#98a9c5]">
            <li>
              <strong className="font-semibold text-white">Python 3:</strong> Server-side logic
              and regex-based email/phone validation.
            </li>
            <li>
              <strong className="font-semibold text-white">Flask:</strong> Lightweight web
              framework handling routing and <code className="text-blue-200">request.form</code>.
            </li>
            <li>
              <strong className="font-semibold text-white">HTML5:</strong> Semantic page structure
              and accessible registration form inputs.
            </li>
            <li>
              <strong className="font-semibold text-white">CSS3:</strong> Responsive dark navy
              and blue interface for desktop and mobile.
            </li>
            <li>
              <strong className="font-semibold text-white">Jinja2:</strong> Dynamic templating for
              dropdown loops, errors, and student result rendering.
            </li>
          </ul>
        </article>
      </section>

      <section className="mb-6 rounded-xl border border-navy-800 bg-navy-900 p-6 sm:p-7">
        <h2 className="mb-4 text-lg font-semibold text-white">Flask Application Routes</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-navy-800 text-xs font-medium text-[#98a9c5]">
                <th className="py-2.5 pr-4">Route</th>
                <th className="py-2.5 pr-4">Method</th>
                <th className="py-2.5 pr-4">Function</th>
                <th className="py-2.5">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {ROUTES.map((item) => (
                <tr
                  key={`${item.route}-${item.method}`}
                  className="border-b border-navy-800/60 last:border-none"
                >
                  <td className="py-3 pr-4 font-mono text-xs text-blue-300">{item.route}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-white">{item.method}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#cbd6e8]">{item.handler}</td>
                  <td className="py-3 text-[#98a9c5]">{item.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-navy-800 bg-navy-900 p-6 sm:p-7">
        <h2 className="mb-4 text-lg font-semibold text-white">Verification Test Cases</h2>
        <div className="divide-y divide-navy-800/70">
          {TEST_CASES.map((tc, index) => (
            <div
              key={tc.label}
              className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <span className="shrink-0 font-mono text-xs text-blue-300 tabular-nums sm:w-52">
                0{index + 1}. {tc.label}
              </span>
              <span className="text-sm text-[#98a9c5]">{tc.expected}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/register')}
          className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg bg-cobalt-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
        >
          Try Registration Form
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/files')}
          className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-navy-800 bg-navy-900 px-6 py-2.5 text-sm font-semibold text-[#e2eaf6] transition-colors hover:border-navy-700 hover:bg-navy-850"
        >
          Browse Flask Source Files
        </button>
      </div>
    </div>
  );
}
