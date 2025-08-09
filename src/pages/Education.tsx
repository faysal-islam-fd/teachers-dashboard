import React, { useEffect, useState } from 'react';
import { Plus, Save, X, Edit, GraduationCap, Trash2 } from 'lucide-react';
import type { TutorEducation } from '../types';

const STORAGE_KEY = 'teacher_education_v1';

const Education: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [items, setItems] = useState<TutorEducation[]>([]);
  const [draft, setDraft] = useState<TutorEducation[]>([]);
  const [newItem, setNewItem] = useState<TutorEducation>({ degree: '', institution: '', year: '' });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as TutorEducation[];
        setItems(parsed);
        setDraft(parsed);
      } catch {
        // ignore
      }
    }
  }, []);

  const handleSave = () => {
    setItems(draft);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(items);
    setIsEditing(false);
  };

  const addDraftItem = () => {
    if (!newItem.degree || !newItem.institution || !newItem.year) return;
    const updated = [...draft, newItem];
    setDraft(updated);
    setNewItem({ degree: '', institution: '', year: '' });
  };

  const removeDraftItem = (index: number) => {
    const updated = draft.filter((_, i) => i !== index);
    setDraft(updated);
  };

  const label = 'block text-sm font-medium text-gray-700 mb-2';
  const input = 'w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Educational Qualification</h1>
            <p className="text-gray-600 mt-1">Add your degrees to display on the eTuition page</p>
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
        {/* List/Preview */}
        <div className="lg:col-span-1">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
            {items.length === 0 ? (
              <div className="text-gray-600 text-sm">No qualifications added yet.</div>
            ) : (
              <ul className="space-y-3 text-sm">
                {items.map((edu, idx) => (
                  <li key={`${edu.degree}-${idx}`} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-gray-900">{edu.degree}</div>
                      <div className="text-gray-600">{edu.institution} ({edu.year})</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Form/Edit List */}
        <div className="lg:col-span-2">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Your Degrees</h3>
            {isEditing ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={label}>Degree</label>
                    <input className={input} value={newItem.degree} onChange={(e) => setNewItem({ ...newItem, degree: e.target.value })} placeholder="e.g. BSc in CSE" />
                  </div>
                  <div>
                    <label className={label}>Institution</label>
                    <input className={input} value={newItem.institution} onChange={(e) => setNewItem({ ...newItem, institution: e.target.value })} placeholder="e.g. BRAC University" />
                  </div>
                  <div>
                    <label className={label}>Year</label>
                    <input className={input} value={newItem.year} onChange={(e) => setNewItem({ ...newItem, year: e.target.value })} placeholder="e.g. 2023" />
                  </div>
                </div>
                <div>
                  <button onClick={addDraftItem} className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100 text-emerald-700 font-medium hover:bg-emerald-200">
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
                <ul className="divide-y">
                  {draft.map((edu, idx) => (
                    <li key={`${edu.degree}-${idx}`} className="py-3 flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">{edu.degree}</div>
                        <div className="text-gray-600 text-sm">{edu.institution} ({edu.year})</div>
                      </div>
                      <button onClick={() => removeDraftItem(idx)} className="text-red-600 hover:text-red-700 p-2 rounded-xl hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="divide-y">
                {items.map((edu, idx) => (
                  <li key={`${edu.degree}-${idx}`} className="py-3">
                    <div className="font-medium text-gray-900">{edu.degree}</div>
                    <div className="text-gray-600 text-sm">{edu.institution} ({edu.year})</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;


