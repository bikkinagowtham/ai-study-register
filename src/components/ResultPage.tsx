import { CheckCircle2, FileText } from 'lucide-react';
import type { PageRoute, StudentRecord } from '../types';

interface ResultPageProps {
  latestStudent: StudentRecord | null;
  allStudents: StudentRecord[];
  onNavigate: (route: PageRoute) => void;
}

export function ResultPage({ latestStudent, allStudents, onNavigate }: ResultPageProps) {
  if (!latestStudent) {
    return (
      <div className="mx-auto max-w-[760px] px-5 py-16 sm:px-6 md:py-24">
        <div className="rounded-xl border border-navy-800 bg-navy-900 px-6 py-14 text-center sm:px-10">
          <FileText className="mx-auto mb-4 h-9 w-9 text-blue-400" aria-hidden="true" />
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-white">
            No Registration Submitted Yet
          </h1>
          <p className="mx-auto mb-8 max-w-[46ch] text-sm leading-relaxed text-[#98a9c5]">
            Submit the student registration form first to view your confirmation summary here.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/register')}
              className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg bg-cobalt-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
            >
              Go to Registration Form
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-navy-800 bg-navy-950 px-6 py-2.5 text-sm font-semibold text-[#d7e2f4] transition-colors hover:border-navy-700 hover:bg-navy-850"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[820px] px-5 py-12 sm:px-6 md:py-16">
      {/* Success Confirmation Banner */}
      <div
        role="status"
        className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-5 text-emerald-100"
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-emerald-100">Registration Successful!</p>
          <p className="mt-0.5 text-sm text-emerald-200/90">
            Your student details have been validated and recorded in memory for this session.
          </p>
        </div>
      </div>

      {/* Submitted Student Summary */}
      <section className="rounded-xl border border-navy-800 bg-navy-900 p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-navy-800 pb-5">
          <div>
            <p className="mb-1 text-sm font-medium text-blue-300 tabular-nums">
              Confirmation Summary · {latestStudent.registrationId}
            </p>
            <h1 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-white">
              {latestStudent.fullName}
            </h1>
          </div>
          <p className="text-xs text-[#98a9c5]">Submitted {latestStudent.submittedAt}</p>
        </div>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
          <div className="border-b border-navy-800/70 pb-3.5">
            <dt className="mb-1 text-xs font-medium text-[#98a9c5]">Roll Number</dt>
            <dd className="font-mono text-base font-medium text-white tabular-nums">
              {latestStudent.rollNumber}
            </dd>
          </div>

          <div className="border-b border-navy-800/70 pb-3.5">
            <dt className="mb-1 text-xs font-medium text-[#98a9c5]">Email Address</dt>
            <dd className="break-words text-base font-medium text-white">{latestStudent.email}</dd>
          </div>

          <div className="border-b border-navy-800/70 pb-3.5 sm:col-span-2">
            <dt className="mb-1 text-xs font-medium text-[#98a9c5]">Department</dt>
            <dd className="text-base font-medium text-white">{latestStudent.department}</dd>
          </div>

          <div className="border-b border-navy-800/70 pb-3.5">
            <dt className="mb-1 text-xs font-medium text-[#98a9c5]">Year of Study</dt>
            <dd className="text-base font-medium text-white">{latestStudent.yearOfStudy}</dd>
          </div>

          <div className="border-b border-navy-800/70 pb-3.5">
            <dt className="mb-1 text-xs font-medium text-[#98a9c5]">Gender</dt>
            <dd className="text-base font-medium text-white">{latestStudent.gender}</dd>
          </div>

          <div className="border-b border-navy-800/70 pb-3.5">
            <dt className="mb-1 text-xs font-medium text-[#98a9c5]">Phone Number</dt>
            <dd className="font-mono text-base font-medium text-white tabular-nums">
              {latestStudent.phone}
            </dd>
          </div>

          <div className="border-b border-navy-800/70 pb-3.5">
            <dt className="mb-1 text-xs font-medium text-[#98a9c5]">Total Session Entries</dt>
            <dd className="font-mono text-base font-medium text-white tabular-nums">
              {allStudents.length}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg bg-cobalt-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
          >
            Return to Homepage
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/register')}
            className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-navy-800 bg-transparent px-6 py-2.5 text-sm font-semibold text-[#cbd6e8] transition-colors hover:border-navy-700 hover:bg-navy-850 hover:text-white"
          >
            Register Another Student
          </button>
        </div>
      </section>

      {/* In-memory session table when multiple students are added */}
      {allStudents.length > 1 && (
        <section className="mt-8 rounded-xl border border-navy-800 bg-navy-900 p-6 sm:p-8">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Session Registrations ({allStudents.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-navy-800 text-xs font-medium text-[#98a9c5]">
                  <th className="py-2.5 pr-4">ID</th>
                  <th className="py-2.5 pr-4">Name</th>
                  <th className="py-2.5 pr-4">Roll No</th>
                  <th className="py-2.5 pr-4">Year</th>
                  <th className="py-2.5">Phone</th>
                </tr>
              </thead>
              <tbody>
                {allStudents.map((student) => (
                  <tr
                    key={student.registrationId}
                    className="border-b border-navy-800/60 last:border-none"
                  >
                    <td className="py-3 pr-4 font-mono text-xs text-blue-300 tabular-nums">
                      {student.registrationId}
                    </td>
                    <td className="py-3 pr-4 font-medium text-white">{student.fullName}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#cbd6e8] tabular-nums">
                      {student.rollNumber}
                    </td>
                    <td className="py-3 pr-4 text-[#cbd6e8]">{student.yearOfStudy}</td>
                    <td className="py-3 font-mono text-xs text-[#cbd6e8] tabular-nums">
                      {student.phone}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
