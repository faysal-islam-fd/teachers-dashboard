import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  Users,
  Calendar,
  X
} from 'lucide-react';
import { assignments, classes } from '../data/mockData';
import { useModal } from '../components/Layout/DashboardLayout';

const Assignments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const { setModalOpen } = useModal();

  const statuses = ['all', 'active', 'completed', 'overdue'];
  const subjects = ['all', 'Mathematics', 'English', 'Physics', 'Biology', 'Chemistry'];

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || assignment.status === selectedStatus;
    const matchesSubject = selectedSubject === 'all' || assignment.subject === selectedSubject;
    
    return matchesSearch && matchesStatus && matchesSubject;
  });

  const openAssignmentModal = (assignment: any) => {
    setSelectedAssignment(assignment);
    setShowAssignmentModal(true);
    setModalOpen(true);
  };

  const closeAssignmentModal = () => {
    setShowAssignmentModal(false);
    setSelectedAssignment(null);
    setModalOpen(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
          <p className="text-gray-600 mt-2">Manage assignments and track student submissions</p>
        </div>
        <button className="mt-4 sm:mt-0 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all duration-200">
          <Plus className="w-5 h-5 inline mr-2" />
          Create Assignment
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
            />
          </div>

          {/* Subject Filter */}
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject === 'all' ? 'All Subjects' : subject}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedStatus('all');
              setSelectedSubject('all');
            }}
            className="px-4 py-3 bg-gray-200/80 hover:bg-gray-300/80 rounded-xl font-medium transition-colors duration-200"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Assignments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAssignments.map((assignment) => (
          <div key={assignment.id} className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
                  <p className="text-sm text-gray-500">{assignment.subject}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(assignment.status)}
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(assignment.status)}`}>
                  {assignment.status}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 line-clamp-2">{assignment.description}</p>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Due Date:</span>
                <span className="font-medium text-gray-900">{assignment.dueDate}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Submissions:</span>
                <span className="font-medium text-gray-900">{assignment.submittedCount}/{assignment.totalSubmissions}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Points:</span>
                <span className="font-medium text-gray-900">{assignment.points}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                <Calendar className="w-4 h-4 inline mr-1" />
                Due {new Date(assignment.dueDate).toLocaleDateString()}
              </div>
              <button
                onClick={() => openAssignmentModal(assignment)}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all duration-200"
              >
                <Eye className="w-4 h-4 inline mr-1" />
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Assignment Modal */}
      {showAssignmentModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[70] p-4">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Assignment Details</h2>
                <button
                  onClick={closeAssignmentModal}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Assignment Info */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedAssignment.title}</h3>
                  <div className="flex items-center space-x-4 mb-4">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(selectedAssignment.status)}`}>
                      {selectedAssignment.status}
                    </span>
                    <span className="text-sm text-gray-600">{selectedAssignment.subject}</span>
                    <span className="text-sm text-gray-600">{selectedAssignment.points} points</span>
                  </div>
                  <p className="text-gray-600">{selectedAssignment.description}</p>
                </div>

                {/* Submission Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-emerald-50/80 rounded-xl">
                    <Users className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">{selectedAssignment.submittedCount}</p>
                    <p className="text-sm text-gray-600">Submitted</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50/80 rounded-xl">
                    <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">{selectedAssignment.totalSubmissions}</p>
                    <p className="text-sm text-gray-600">Total Students</p>
                  </div>
                </div>

                {/* Due Date */}
                <div className="p-4 bg-gray-50/80 rounded-xl">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-900">Due Date</span>
                  </div>
                  <p className="text-lg text-gray-900">{new Date(selectedAssignment.dueDate).toLocaleDateString()}</p>
                </div>

                {/* Attachments */}
                {selectedAssignment.attachments.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Attachments</h4>
                    <div className="space-y-2">
                      {selectedAssignment.attachments.map((attachment: string, index: number) => (
                        <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50/80 rounded-xl">
                          <FileText className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-700">{attachment}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                  <button className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all duration-200">
                    Grade Submissions
                  </button>
                  <button className="px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors duration-200">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="px-4 py-3 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors duration-200">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments; 