import { useState, type FormEvent } from 'react';
import { AlertCircle } from 'lucide-react';
import {
  DEPARTMENTS,
  EMPTY_FORM,
  GENDERS,
  YEARS_OF_STUDY,
  validateRegistration,
  type PageRoute,
  type RegistrationFormData,
  type ValidationErrors,
} from '../types';

interface RegisterPageProps {
  onSubmitValid: (student: RegistrationFormData) => void;
  onNavigate: (route: PageRoute) => void;
}

export function RegisterPage({ onSubmitValid, onNavigate }: RegisterPageProps) {
  const [formData, setFormData] = useState<RegistrationFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});

  const errorList = Object.values(errors).filter(Boolean) as string[];

  const handleChange = (field: keyof RegistrationFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { cleaned, errors: nextErrors } = validateRegistration(formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setFormData(EMPTY_FORM);
    onSubmitValid(cleaned);
  };

  return (
    <div className="mx-auto max-w-[820px] px-5 py-12 sm:px-6 md:py-16">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-300">Academic Enrollment Form</p>
        <h1 className="headline-balance mb-3 text-[clamp(1.85rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-white">
          Student Registration
        </h1>
        <p className="max-w-[60ch] text-base leading-relaxed text-[#98a9c5]">
          Complete all required fields below. Inputs are validated using the same rules as{' '}
          <code className="text-blue-200">app.py</code> and stored in memory for this session.
        </p>
      </div>

      {errorList.length > 0 && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-400/35 bg-red-500/10 p-5 text-red-200"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-red-100">
                Please fix {errorList.length} {errorList.length === 1 ? 'error' : 'errors'} before submitting:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-red-200">
                {errorList.map((msg) => (
                  <li key={msg}>{msg}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-navy-800 bg-navy-900 p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Student Full Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="fullName" className="text-sm font-medium text-[#d7e2f4]">
              Student Full Name <span className="text-blue-400">*</span>
            </label>
            <input
              id="fullName"
              name="full_name"
              type="text"
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              placeholder="e.g., Aarav Sharma"
              aria-invalid={Boolean(errors.fullName)}
              className={`min-h-[44px] w-full rounded-lg border bg-[#0b1424] px-3.5 py-2.5 text-sm text-white placeholder-[#647899] transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                errors.fullName ? 'border-red-400' : 'border-navy-800'
              }`}
            />
            {errors.fullName && (
              <p className="text-xs font-medium text-red-300">{errors.fullName}</p>
            )}
          </div>

          {/* Roll Number */}
          <div className="flex flex-col gap-2">
            <label htmlFor="rollNumber" className="text-sm font-medium text-[#d7e2f4]">
              Roll Number <span className="text-blue-400">*</span>
            </label>
            <input
              id="rollNumber"
              name="roll_number"
              type="text"
              value={formData.rollNumber}
              onChange={(e) => handleChange('rollNumber', e.target.value)}
              placeholder="e.g., 25CS1042"
              aria-invalid={Boolean(errors.rollNumber)}
              className={`min-h-[44px] w-full rounded-lg border bg-[#0b1424] px-3.5 py-2.5 font-mono text-sm text-white placeholder-[#647899] transition-colors tabular-nums focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                errors.rollNumber ? 'border-red-400' : 'border-navy-800'
              }`}
            />
            {errors.rollNumber && (
              <p className="text-xs font-medium text-red-300">{errors.rollNumber}</p>
            )}
          </div>

          {/* Email Address */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-[#d7e2f4]">
              Email Address <span className="text-blue-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="student@college.edu"
              aria-invalid={Boolean(errors.email)}
              className={`min-h-[44px] w-full rounded-lg border bg-[#0b1424] px-3.5 py-2.5 text-sm text-white placeholder-[#647899] transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                errors.email ? 'border-red-400' : 'border-navy-800'
              }`}
            />
            {errors.email && (
              <p className="text-xs font-medium text-red-300">{errors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-sm font-medium text-[#d7e2f4]">
              Phone Number <span className="text-blue-400">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              maxLength={14}
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(errors.phone)}
              className={`min-h-[44px] w-full rounded-lg border bg-[#0b1424] px-3.5 py-2.5 font-mono text-sm text-white placeholder-[#647899] transition-colors tabular-nums focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                errors.phone ? 'border-red-400' : 'border-navy-800'
              }`}
            />
            {errors.phone && (
              <p className="text-xs font-medium text-red-300">{errors.phone}</p>
            )}
          </div>

          {/* Department */}
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="department" className="text-sm font-medium text-[#d7e2f4]">
              Department <span className="text-blue-400">*</span>
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={(e) => handleChange('department', e.target.value)}
              aria-invalid={Boolean(errors.department)}
              className={`min-h-[44px] w-full rounded-lg border bg-[#0b1424] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                errors.department ? 'border-red-400' : 'border-navy-800'
              }`}
            >
              <option value="">-- Select your department --</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <p className="text-xs font-medium text-red-300">{errors.department}</p>
            )}
          </div>

          {/* Year of Study */}
          <div className="flex flex-col gap-2">
            <label htmlFor="yearOfStudy" className="text-sm font-medium text-[#d7e2f4]">
              Year of Study <span className="text-blue-400">*</span>
            </label>
            <select
              id="yearOfStudy"
              name="year_of_study"
              value={formData.yearOfStudy}
              onChange={(e) => handleChange('yearOfStudy', e.target.value)}
              aria-invalid={Boolean(errors.yearOfStudy)}
              className={`min-h-[44px] w-full rounded-lg border bg-[#0b1424] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                errors.yearOfStudy ? 'border-red-400' : 'border-navy-800'
              }`}
            >
              <option value="">-- Select year --</option>
              {YEARS_OF_STUDY.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            {errors.yearOfStudy && (
              <p className="text-xs font-medium text-red-300">{errors.yearOfStudy}</p>
            )}
          </div>

          {/* Gender */}
          <div className="flex flex-col gap-2">
            <label htmlFor="gender" className="text-sm font-medium text-[#d7e2f4]">
              Gender <span className="text-blue-400">*</span>
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              aria-invalid={Boolean(errors.gender)}
              className={`min-h-[44px] w-full rounded-lg border bg-[#0b1424] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                errors.gender ? 'border-red-400' : 'border-navy-800'
              }`}
            >
              <option value="">-- Select gender --</option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            {errors.gender && (
              <p className="text-xs font-medium text-red-300">{errors.gender}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg bg-cobalt-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-cobalt-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Submit Registration
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-navy-800 bg-transparent px-6 py-2.5 text-sm font-semibold text-[#cbd6e8] transition-colors duration-150 hover:border-navy-700 hover:bg-navy-850 hover:text-white"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
