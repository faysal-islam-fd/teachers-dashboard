import React, { useEffect, useMemo, useState } from 'react';
import { Save, X, Edit, Info } from 'lucide-react';
import type { TutorTuitionInfo } from '../types';

const STORAGE_KEY = 'teacher_tuition_info_v1';

const defaultInfo: TutorTuitionInfo = {
  expectedSalary: '',
  status: 'Available',
  daysPerWeek: '3',
  tuitionStyle: 'Online',
  experience: '',
  place: 'Student Home',
  facilities: '',
  medium: 'English',
  classes: '',
};

const TuitionInfo: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [info, setInfo] = useState<TutorTuitionInfo>(defaultInfo);
  const [draft, setDraft] = useState<TutorTuitionInfo>(defaultInfo);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as TutorTuitionInfo;
        setInfo({ ...defaultInfo, ...parsed });
        setDraft({ ...defaultInfo, ...parsed });
      } catch {
        // ignore
      }
    }
  }, []);

  const handleSave = () => {
    setInfo(draft);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(info);
    setIsEditing(false);
  };

  const labelClass = 'block text-sm font-medium text-gray-700 mb-2';
  const inputClass = 'w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
            <Info className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tuition Info</h1>
            <p className="text-gray-600 mt-1">Match the fields shown on the eTuition page so students see accurate details</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          {isEditing ? (
            <>
              <button onClick={handleSave} className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all duration-200">
                <Save className="w-5 h-5 inline mr-2" /> Save
              </button>
              <button onClick={handleCancel} className="px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl font-medium transition-colors duration-200">
                <X className="w-5 h-5 inline mr-2" /> Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setIsEditing(true)} className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all duration-200">
              <Edit className="w-5 h-5 inline mr-2" /> Edit
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Summary Card */}
        <div className="lg:col-span-1">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Preview</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Expected Salary</span><span className="font-medium">{info.expectedSalary || '-'}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Status</span><span className="font-medium text-green-700">{info.status || '-'}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Days/Week</span><span className="font-medium">{info.daysPerWeek || '-'}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Tuition Style</span><span className="font-medium">{info.tuitionStyle || '-'}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Experience</span><span className="font-medium">{info.experience || '-'}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Place</span><span className="font-medium">{info.place || '-'}</span></div>
              <div><div className="text-gray-600">Extra Facilities</div><div className="font-medium">{info.facilities || '-'}</div></div>
              <div className="flex justify-between"><span className="text-gray-600">Medium</span><span className="font-medium">{info.medium || '-'}</span></div>
              <div><div className="text-gray-600">Preferred Class</div><div className="font-medium">{info.classes || '-'}</div></div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Expected Minimum Salary</label>
                {isEditing ? (
                  <input className={inputClass} value={draft.expectedSalary} onChange={(e) => setDraft({ ...draft, expectedSalary: e.target.value })} placeholder="e.g. 5000 BDT/month" />
                ) : (
                  <p className="text-gray-900">{info.expectedSalary || '-'}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Current Status for Tuition</label>
                {isEditing ? (
                  <select className={inputClass} value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
                    <option>Available</option>
                    <option>Busy</option>
                    <option>Not Taking</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{info.status || '-'}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Days Per Week</label>
                {isEditing ? (
                  <select className={inputClass} value={draft.daysPerWeek} onChange={(e) => setDraft({ ...draft, daysPerWeek: e.target.value })}>
                    {['1','2','3','4','5','6','7'].map(d => (<option key={d} value={d}>{d}</option>))}
                  </select>
                ) : (
                  <p className="text-gray-900">{info.daysPerWeek || '-'}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Preferred Tuition Style</label>
                {isEditing ? (
                  <select className={inputClass} value={draft.tuitionStyle} onChange={(e) => setDraft({ ...draft, tuitionStyle: e.target.value })}>
                    <option>Online</option>
                    <option>Offline</option>
                    <option>Hybrid</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{info.tuitionStyle || '-'}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Tutoring Experience</label>
                {isEditing ? (
                  <input className={inputClass} value={draft.experience} onChange={(e) => setDraft({ ...draft, experience: e.target.value })} placeholder="e.g. 3 years in math tutoring" />
                ) : (
                  <p className="text-gray-900">{info.experience || '-'}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Place of Learning</label>
                {isEditing ? (
                  <select className={inputClass} value={draft.place} onChange={(e) => setDraft({ ...draft, place: e.target.value })}>
                    <option>Student Home</option>
                    <option>Tutor Home</option>
                    <option>Online</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{info.place || '-'}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Extra Facilities</label>
                {isEditing ? (
                  <textarea className={inputClass} rows={3} value={draft.facilities} onChange={(e) => setDraft({ ...draft, facilities: e.target.value })} placeholder="e.g. Free extra class before exams, homework help" />
                ) : (
                  <p className="text-gray-900 whitespace-pre-wrap">{info.facilities || '-'}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Preferred Medium of Instruction</label>
                {isEditing ? (
                  <select className={inputClass} value={draft.medium} onChange={(e) => setDraft({ ...draft, medium: e.target.value })}>
                    <option>English</option>
                    <option>Bengali</option>
                    <option>Hindi</option>
                    <option>Arabic</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{info.medium || '-'}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Preferred Class</label>
                {isEditing ? (
                  <input className={inputClass} value={draft.classes} onChange={(e) => setDraft({ ...draft, classes: e.target.value })} placeholder="e.g. Class 5-8, O/A Levels, University Foundation" />
                ) : (
                  <p className="text-gray-900">{info.classes || '-'}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TuitionInfo;


