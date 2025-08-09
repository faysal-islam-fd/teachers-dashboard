import React from 'react';
import { Users, MessageSquare, Calendar, Clock } from 'lucide-react';
import { currentStudents, tutoringRequests } from '../data/mockData';

const Dashboard: React.FC = () => {
  const totalStudents = currentStudents.length;
  const pendingRequests = tutoringRequests.filter(r => r.status === 'pending').length;
  const upcomingSessions = tutoringRequests.filter(r => r.status === 'accepted').length;

  const recentStudents = currentStudents.slice(0, 5);
  const recentRequests = tutoringRequests.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Snapshot of your offline tutoring</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Total Students</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{totalStudents}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Pending Requests</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{pendingRequests}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Upcoming Sessions</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{upcomingSessions}</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Students */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Students</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">View all</button>
          </div>
          <div className="space-y-4">
            {recentStudents.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{student.name}</p>
                  <p className="text-xs text-gray-600">{student.subjects.join(', ')}</p>
                </div>
                <span className="text-xs text-gray-500">{student.selectedDate} • {student.selectedSlot}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Requests */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Requests</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">View all</button>
          </div>
          <div className="space-y-4">
            {recentRequests.map((req) => (
              <div key={req.id} className="p-3 rounded-xl hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900 truncate">{req.studentName}</p>
                    <p className="text-xs text-gray-600">{req.subject}</p>
                  </div>
                  <span className="text-xs text-gray-500 flex items-center gap-1"><Calendar className="w-4 h-4" />{req.selectedDate} • <Clock className="w-4 h-4" />{req.selectedSlot}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">{req.learningGoals}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 