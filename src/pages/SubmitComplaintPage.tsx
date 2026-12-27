import { FormEvent, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Copy } from 'lucide-react';
import {
  COMPLAINT_CATEGORIES,
  type Complaint,
  type ComplaintCategory,
  type ComplaintPriority,
  type NewComplaintInput,
} from '../types/complaint';

interface SubmitComplaintPageProps {
  onSubmitComplaint: (input: NewComplaintInput) => Complaint;
  onTrackById: (id: string) => void;
}

interface FormErrors {
  studentName?: string;
  email?: string;
  title?: string;
  description?: string;
}

export function SubmitComplaintPage({
  onSubmitComplaint,
  onTrackById,
}: SubmitComplaintPageProps) {
  const [studentName, setStudentName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<ComplaintCategory>('IT & Wi-Fi');
  const [priority, setPriority] = useState<ComplaintPriority>('Medium');
  const [location, setLocation] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<Complaint | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (title.trim().length < 5) {
      nextErrors.title = 'Please enter a short descriptive title (at least 5 characters).';
    }
    if (description.trim().length < 15) {
      nextErrors.description = 'Please describe the issue in at least 15 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const created = onSubmitComplaint({
      studentName,
      email,
      category,
      priority,
      location,
      title,
      description,
    });
    setSubmittedRecord(created);
  };

  const handleReset = () => {
    setStudentName('');
    setEmail('');
    setCategory('IT & Wi-Fi');
    setPriority('Medium');
    setLocation('');
    setTitle('');
    setDescription('');
    setErrors({});
    setSubmittedRecord(null);
    setCopiedId(false);
  };

  const handleCopyId = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(submittedRecord.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  if (submittedRecord) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Complaint submitted successfully
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md mx-auto">
            Your complaint has been logged and assigned a unique tracking ID. Keep this
            ID safe to check status updates and official responses.
          </p>

          <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-6">
            <p className="text-xs font-medium text-slate-500">Your Unique Complaint ID</p>
            <div className="mt-2 flex items-center justify-center gap-3 flex-wrap">
              <span className="font-mono text-2xl sm:text-3xl font-semibold text-blue-700 tracking-tight tabular-nums">
                {submittedRecord.id}
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copiedId ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy ID
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600">
              <span>{submittedRecord.category}</span>
              <span aria-hidden="true">·</span>
              <span>Priority: {submittedRecord.priority}</span>
              <span aria-hidden="true">·</span>
              <span>Status: {submittedRecord.status}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onTrackById(submittedRecord.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Track This Complaint
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
          Submit a Complaint
        </h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Fill out the details below to lodge a new campus grievance. A unique
          Complaint ID will be generated automatically upon submission.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="student-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors ${
                  errors.studentName ? 'border-red-400' : 'border-slate-300 focus:border-blue-600'
                }`}
              />
              {errors.studentName && (
                <p className="mt-1.5 text-xs text-red-600">{errors.studentName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="student-email"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="student-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@campus.edu"
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors ${
                  errors.email ? 'border-red-400' : 'border-slate-300 focus:border-blue-600'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="complaint-category"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Category <span className="text-red-600">*</span>
              </label>
              <select
                id="complaint-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-blue-600"
              >
                {COMPLAINT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="complaint-priority"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Priority Level
              </label>
              <select
                id="complaint-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as ComplaintPriority)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-blue-600"
              >
                <option value="Low">Low — General suggestion</option>
                <option value="Medium">Medium — Needs attention</option>
                <option value="High">High — Urgent disruption</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="complaint-location"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Campus Location <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <input
              id="complaint-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Block B, 2nd Floor Reading Room"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="complaint-title"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Complaint Title <span className="text-red-600">*</span>
            </label>
            <input
              id="complaint-title"
              type="text"
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize the issue in one concise line"
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors ${
                errors.title ? 'border-red-400' : 'border-slate-300 focus:border-blue-600'
              }`}
            />
            <div className="mt-1.5 flex items-center justify-between gap-2">
              {errors.title ? (
                <p className="text-xs text-red-600">{errors.title}</p>
              ) : (
                <span className="text-xs text-slate-500">Keep it clear and specific</span>
              )}
              <span className="text-xs text-slate-400 tabular-nums">
                {title.length}/120
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="complaint-description"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Detailed Description <span className="text-red-600">*</span>
            </label>
            <textarea
              id="complaint-description"
              rows={5}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain what happened, when it started, and how it affects students..."
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 resize-y transition-colors ${
                errors.description
                  ? 'border-red-400'
                  : 'border-slate-300 focus:border-blue-600'
              }`}
            />
            <div className="mt-1.5 flex items-center justify-between gap-2">
              {errors.description ? (
                <p className="text-xs text-red-600">{errors.description}</p>
              ) : (
                <span className="text-xs text-slate-500">Minimum 15 characters</span>
              )}
              <span className="text-xs text-slate-400 tabular-nums">
                {description.length}/1000
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Submit Complaint
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              Clear Form
            </button>
          </div>
        </form>

        {/* Submission Guidelines Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Helpful filing tips
            </h2>
            <ul className="mt-3 space-y-3 text-sm text-slate-600 leading-relaxed">
              <li>Include the exact building, floor, or room number when applicable.</li>
              <li>Mention when the issue started so staff can verify recent logs.</li>
              <li>Save your generated Complaint ID to check responses without signing in.</li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
            <h2 className="font-display text-base font-semibold text-blue-900">
              Expected response times
            </h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-blue-900/80">High Priority</dt>
                <dd className="font-mono text-xs font-semibold text-blue-900 tabular-nums">
                  Within 24 hrs
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-blue-900/80">Medium Priority</dt>
                <dd className="font-mono text-xs font-semibold text-blue-900 tabular-nums">
                  2–3 days
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-blue-900/80">Low Priority</dt>
                <dd className="font-mono text-xs font-semibold text-blue-900 tabular-nums">
                  5–7 days
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
