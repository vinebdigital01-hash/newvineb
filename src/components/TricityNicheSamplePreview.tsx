'use client';

import { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';

export type TricityNicheVariant = 'immigration' | 'coaching' | 'clinic';

const IMMIGRATION_BRANCHES = [
  {
    id: 'mohali',
    city: 'Mohali',
    address: 'Phase 7 / Sector 70, Mohali, Punjab (Sample Office Slot)',
    licence: 'PB-SAS-LA-XXXX (Sample)',
    validity: 'Valid Till: DD-MM-YYYY (Editable)',
    timing: 'Mon to Sat · 9:30 AM to 6:30 PM',
    batches: [
      { course: 'IELTS Academic (Morning)', days: 'Mon - Fri', time: '8:30 AM - 10:30 AM', seats: 'Open' },
      { course: 'PTE Core Fast-Track', days: 'Mon - Sat', time: '11:00 AM - 1:00 PM', seats: 'Few Seats' },
      { course: 'IELTS General (Working)', days: 'Mon - Fri', time: '6:00 PM - 7:30 PM', seats: 'Open' },
    ],
  },
  {
    id: 'chandigarh',
    city: 'Chandigarh',
    address: 'Sector 17 / Sector 34A, Chandigarh (Sample Office Slot)',
    licence: 'CH-UT-LA-XXXX (Sample)',
    validity: 'Valid Till: DD-MM-YYYY (Editable)',
    timing: 'Mon to Sat · 10:00 AM to 6:30 PM',
    batches: [
      { course: 'IELTS Academic (Intensive)', days: 'Mon - Fri', time: '9:00 AM - 11:00 AM', seats: 'Open' },
      { course: 'Spoken English & Interview Prep', days: 'Tue, Thu, Sat', time: '3:00 PM - 4:30 PM', seats: 'Open' },
    ],
  },
  {
    id: 'panchkula',
    city: 'Panchkula',
    address: 'Sector 11 / Sector 20, Panchkula, Haryana (Sample Office Slot)',
    licence: 'HR-PKL-LA-XXXX (Sample)',
    validity: 'Valid Till: DD-MM-YYYY (Editable)',
    timing: 'Mon to Sat · 10:00 AM to 6:00 PM',
    batches: [
      { course: 'IELTS Foundation Batch', days: 'Mon - Fri', time: '10:30 AM - 12:30 PM', seats: 'Open' },
      { course: 'Visitor / Study Visa File Desk', days: 'By Appointment', time: '2:00 PM - 5:30 PM', seats: 'Open' },
    ],
  },
] as const;

const IMMIGRATION_PATHS = [
  'Study Visa Assessment',
  'IELTS / PTE Coaching Batch',
  'Visitor / Tourist Visa Desk',
  'PR Points Counselling',
] as const;

const COACHING_COURSES = [
  {
    id: 'neet-jee',
    name: 'NEET / JEE Foundation & Target',
    mode: 'Offline Classroom',
    schedule: 'Mon - Sat · 4:00 PM - 7:30 PM',
    batchStatus: 'Admissions Open',
    duration: '12 Months',
  },
  {
    id: 'foundation-9-10',
    name: 'Class 9 & 10 Board Foundation',
    mode: 'Offline + Weekend Test',
    schedule: 'Mon, Wed, Fri · 4:30 PM - 6:30 PM',
    batchStatus: 'Few Seats',
    duration: 'Academic Year',
  },
  {
    id: 'cuet-commerce',
    name: 'CUET / Class 12 Commerce Track',
    mode: 'Hybrid (Classroom + Notes)',
    schedule: 'Tue, Thu, Sat · 3:30 PM - 5:30 PM',
    batchStatus: 'Admissions Open',
    duration: '6 Months',
  },
  {
    id: 'gov-exams',
    name: 'SSC / Banking / State Exams',
    mode: 'Morning Batch',
    schedule: 'Mon - Fri · 8:00 AM - 10:30 AM',
    batchStatus: 'Next Batch Soon',
    duration: '6 Months',
  },
] as const;

const CLINIC_TREATMENTS = [
  { id: 'consult', name: 'General Consultation & Check-up', slotNote: '20 min slot' },
  { id: 'scaling', name: 'Dental Cleaning & Polishing (Sample)', slotNote: '30 min slot' },
  { id: 'rct', name: 'Root Canal Evaluation (Sample)', slotNote: '30 min slot' },
  { id: 'followup', name: 'Follow-up & Report Review', slotNote: '15 min slot' },
] as const;

const CLINIC_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:00 PM',
  '5:00 PM',
  '6:30 PM',
  '7:30 PM',
] as const;

export function TricityNicheSamplePreview({ variant }: { variant: TricityNicheVariant }) {
  const [branchId, setBranchId] = useState<'mohali' | 'chandigarh' | 'panchkula'>('mohali');
  const [visaGoal, setVisaGoal] = useState<string>(IMMIGRATION_PATHS[0]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COACHING_COURSES[0].id);
  const [studentClass, setStudentClass] = useState('Class 11 / 12');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(CLINIC_TREATMENTS[0].id);
  const [selectedSlot, setSelectedSlot] = useState<string>(CLINIC_SLOTS[0]);
  const [previewNotice, setPreviewNotice] = useState<string | null>(null);

  if (variant === 'immigration') {
    const branch =
      IMMIGRATION_BRANCHES.find((b) => b.id === branchId) ?? IMMIGRATION_BRANCHES[0];

    return (
      <div className="rounded-3xl bg-white text-[#0F172A] border border-slate-200 shadow-2xl overflow-hidden">
        <div className="bg-amber-50 border-b border-amber-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
          <span className="font-semibold inline-flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
            SAMPLE PREVIEW (Demo Layout Only)
          </span>
          <span className="font-mono text-[11px]">
            Not a real consultancy, branch, or licence
          </span>
        </div>

        <div className="p-6 sm:p-8 border-b border-slate-200 space-y-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0369A1] font-semibold">
                Licence-First Immigration &amp; IELTS Portal
              </p>
              <h3 className="text-2xl font-bold tracking-tight">
                Sample Visa &amp; IELTS Consultancy (Your Firm Name)
              </h3>
              <p className="text-xs text-slate-600">
                No visa approval guarantees displayed. Public licence details sit right below the headline for parent and student verification.
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 shrink-0 space-y-1">
              <p className="font-semibold inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Licence Box (Sample)
              </p>
              <p className="font-mono text-[11px]">{branch.licence}</p>
              <p className="text-[11px] text-emerald-800">{branch.validity}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sample branch offices">
            {IMMIGRATION_BRANCHES.map((b) => {
              const active = b.id === branch.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setBranchId(b.id);
                    setPreviewNotice(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {b.city} Branch
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/70">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0369A1] font-semibold">
                {branch.city} Office Details (Sample)
              </p>
              <p className="text-sm text-slate-800 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
                <span>{branch.address}</span>
              </p>
              <p className="text-xs text-slate-600 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{branch.timing}</span>
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A]">
                  {branch.city} IELTS &amp; Consultation Batches
                </span>
                <span className="font-mono text-[10px] text-slate-500">Editable Schedule</span>
              </div>
              <div className="divide-y divide-slate-200">
                {branch.batches.map((row) => (
                  <div
                    key={row.course}
                    className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#0F172A]">{row.course}</p>
                      <p className="text-slate-500">
                        {row.days} · {row.time}
                      </p>
                    </div>
                    <span className="rounded-full bg-cyan-50 border border-cyan-200 text-[#0369A1] px-2.5 py-0.5 text-[10px] font-semibold">
                      {row.seats}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0369A1] font-semibold">
                Sample Enquiry Widget
              </p>
              <h4 className="text-base font-bold text-[#0F172A] mt-0.5">
                Book a Counselling Slot
              </h4>
            </div>
            <label className="block space-y-1.5 text-xs">
              <span className="font-medium text-slate-700">Enquiry Category</span>
              <select
                value={visaGoal}
                onChange={(e) => {
                  setVisaGoal(e.target.value);
                  setPreviewNotice(null);
                }}
                className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-[#0F172A] focus:border-[#0369A1] focus:outline-none"
              >
                {IMMIGRATION_PATHS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-600 leading-relaxed">
              Prefilled WhatsApp preview:{' '}
              <span className="text-[#0F172A] font-medium">
                &ldquo;Hi, I want {visaGoal} details at your {branch.city} office.&rdquo;
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                setPreviewNotice(
                  `Sample ready: enquiry routes to your ${branch.city} counsellor WhatsApp + optional CRM lead inbox.`
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Test Branch WhatsApp Routing
            </button>
            {previewNotice && (
              <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-800">
                {previewNotice}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'coaching') {
    const selectedCourse =
      COACHING_COURSES.find((c) => c.id === selectedCourseId) ?? COACHING_COURSES[0];

    return (
      <div className="rounded-3xl bg-white text-[#0F172A] border border-slate-200 shadow-2xl overflow-hidden">
        <div className="bg-amber-50 border-b border-amber-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
          <span className="font-semibold inline-flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
            SAMPLE PREVIEW (Demo Layout Only)
          </span>
          <span className="font-mono text-[11px]">
            Not a real institute or admission topper claim
          </span>
        </div>

        <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0369A1] font-semibold">
              Admissions &amp; Demo Class Funnel
            </p>
            <h3 className="text-2xl font-bold tracking-tight">
              Sample Coaching Institute (Your Institute Name)
            </h3>
            <p className="text-xs text-slate-600">
              Clear batch schedules, syllabus highlights, faculty profile slots, and one-tap demo class booking for parents.
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-[#0369A1]" />
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/70">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500 font-semibold">
              Select a Course Batch (Sample Schedule)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COACHING_COURSES.map((course) => {
                const active = course.id === selectedCourse.id;
                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => {
                      setSelectedCourseId(course.id);
                      setPreviewNotice(null);
                    }}
                    className={`text-left rounded-2xl p-4 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-white text-[#0F172A] border-slate-200 hover:border-[#0369A1]'
                    }`}
                  >
                    <p className="text-sm font-bold leading-snug">{course.name}</p>
                    <p
                      className={`text-[11px] mt-1 ${
                        active ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {course.mode} · {course.duration}
                    </p>
                    <p
                      className={`text-[11px] font-mono mt-2 ${
                        active ? 'text-[#38BDF8]' : 'text-[#0369A1]'
                      }`}
                    >
                      {course.batchStatus}
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <p className="text-slate-500">Faculty &amp; Fee Structure Slot</p>
                <p className="font-semibold text-[#0F172A]">
                  Displayed with your real educator profiles and written fee table (no hidden charges).
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0369A1] font-semibold">
                Demo Class Request (Sample)
              </p>
              <h4 className="text-base font-bold text-[#0F172A] mt-0.5">
                {selectedCourse.name}
              </h4>
              <p className="text-xs text-slate-500 mt-1">{selectedCourse.schedule}</p>
            </div>
            <label className="block space-y-1.5 text-xs">
              <span className="font-medium text-slate-700">Student Stage</span>
              <select
                value={studentClass}
                onChange={(e) => {
                  setStudentClass(e.target.value);
                  setPreviewNotice(null);
                }}
                className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-[#0F172A] focus:border-[#0369A1] focus:outline-none"
              >
                <option value="Class 9 / 10">Class 9 / 10</option>
                <option value="Class 11 / 12">Class 11 / 12</option>
                <option value="Dropper / Target Batch">Dropper / Target Batch</option>
                <option value="Graduate / Competitive Exam">Graduate / Competitive Exam</option>
              </select>
            </label>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-600 leading-relaxed">
              Prefilled WhatsApp preview:{' '}
              <span className="text-[#0F172A] font-medium">
                &ldquo;Hi, I want a free demo class for {selectedCourse.name} ({studentClass}).&rdquo;
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                setPreviewNotice(
                  'Sample ready: demo enquiry lands on your admissions WhatsApp and optional follow-up CRM.'
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              Test Demo Class Booking
            </button>
            {previewNotice && (
              <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-800">
                {previewNotice}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  const selectedTreatment =
    CLINIC_TREATMENTS.find((t) => t.id === selectedTreatmentId) ?? CLINIC_TREATMENTS[0];

  return (
    <div className="rounded-3xl bg-white text-[#0F172A] border border-slate-200 shadow-2xl overflow-hidden">
      <div className="bg-amber-50 border-b border-amber-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
        <span className="font-semibold inline-flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
          SAMPLE PREVIEW (Demo Layout Only)
        </span>
        <span className="font-mono text-[11px]">
          Not a real clinic, doctor, or medical guarantee
        </span>
      </div>

      <div className="p-6 sm:p-8 border-b border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-8 space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0369A1] font-semibold">
            Doctor Profile &amp; WhatsApp Appointment Page
          </p>
          <h3 className="text-2xl font-bold tracking-tight">
            Sample Dental &amp; Specialty Clinic (Your Clinic Name)
          </h3>
          <p className="text-xs text-slate-600 flex items-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#0369A1] shrink-0 mt-0.5" />
            <span>Your Clinic Street Address, Google Maps Pin &amp; Parking Note</span>
          </p>
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Morning 10:00 AM - 2:00 PM · Evening 5:00 PM - 8:30 PM (Editable)</span>
          </p>
        </div>

        <div className="md:col-span-4 rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5 text-[#0369A1]" />
          </div>
          <div className="space-y-0.5 text-xs">
            <p className="font-bold text-[#0F172A]">Dr. Name (Placeholder)</p>
            <p className="text-slate-600">BDS / MBBS / MD (Your Degree)</p>
            <p className="font-mono text-[10px] text-[#0369A1]">Reg No: STATE-XXXXX</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/70">
        <div className="lg:col-span-6 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500 font-semibold">
            Treatments / Services Menu (Sample)
          </p>
          <div className="space-y-2">
            {CLINIC_TREATMENTS.map((t) => {
              const active = t.id === selectedTreatment.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedTreatmentId(t.id);
                    setPreviewNotice(null);
                  }}
                  className={`w-full text-left rounded-xl px-4 py-3 border flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white text-[#0F172A] border-slate-200 hover:border-[#0369A1]'
                  }`}
                >
                  <span className="font-semibold flex items-center gap-2">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? 'text-[#38BDF8]' : 'text-[#0369A1]'
                      }`}
                    />
                    {t.name}
                  </span>
                  <span className={`font-mono text-[10px] ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {t.slotNote}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0369A1] font-semibold">
              Pick Preferred Slot (Sample)
            </p>
            <h4 className="text-base font-bold text-[#0F172A] mt-0.5">
              Request Appointment on WhatsApp
            </h4>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {CLINIC_SLOTS.map((slot) => {
              const active = slot === selectedSlot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setPreviewNotice(null);
                  }}
                  className={`py-2 rounded-lg text-[11px] font-mono font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0369A1] text-white border-[#0369A1]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0369A1]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-600 leading-relaxed">
            Prefilled WhatsApp preview:{' '}
            <span className="text-[#0F172A] font-medium">
              &ldquo;Hello, I would like to request {selectedTreatment.name} around {selectedSlot}.&rdquo;
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              setPreviewNotice(
                'Sample ready: appointment request opens your reception WhatsApp so staff confirms the final time.'
              )
            }
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Test WhatsApp Appointment Request
          </button>
          {previewNotice && (
            <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-800">
              {previewNotice}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
