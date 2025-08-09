import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Award,
  Edit,
  Save,
  X
} from 'lucide-react';

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@school.edu',
    phone: '+880 1712-345678',
    address: 'Dhaka, Bangladesh',
    subjects: ['Mathematics', 'Physics'],
    experience: '5 years',
    education: 'MSc in Mathematics',
    bio: 'Experienced mathematics teacher with a passion for helping students understand complex concepts through practical examples and interactive learning methods.',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg'
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-2">Manage your profile and personal information</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all duration-200"
              >
                <Save className="w-5 h-5 inline mr-2" />
                Save Changes
              </button>
              <button
                onClick={handleCancel}
                className="px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl font-medium transition-colors duration-200"
              >
                <X className="w-5 h-5 inline mr-2" />
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all duration-200"
            >
              <Edit className="w-5 h-5 inline mr-2" />
              Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <User className="w-16 h-16 text-white" />
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{profile.name}</h2>
              <p className="text-gray-600 mb-4">Mathematics Teacher</p>
              <div className="flex items-center justify-center space-x-2 mb-6">
                <Award className="w-5 h-5 text-emerald-600" />
                <span className="text-sm text-gray-600">{profile.experience} experience</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">{profile.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">{profile.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">{profile.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">{profile.education}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({...editedProfile, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
                  />
                ) : (
                  <p className="text-gray-900">{profile.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => setEditedProfile({...editedProfile, email: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
                  />
                ) : (
                  <p className="text-gray-900">{profile.email}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={(e) => setEditedProfile({...editedProfile, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
                  />
                ) : (
                  <p className="text-gray-900">{profile.phone}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.address}
                    onChange={(e) => setEditedProfile({...editedProfile, address: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
                  />
                ) : (
                  <p className="text-gray-900">{profile.address}</p>
                )}
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subjects</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.subjects.join(', ')}
                    onChange={(e) => setEditedProfile({...editedProfile, subjects: e.target.value.split(', ')})}
                    className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {profile.subjects.map((subject, index) => (
                      <span key={index} className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                        {subject}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.experience}
                    onChange={(e) => setEditedProfile({...editedProfile, experience: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
                  />
                ) : (
                  <p className="text-gray-900">{profile.experience}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Education</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.education}
                    onChange={(e) => setEditedProfile({...editedProfile, education: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
                  />
                ) : (
                  <p className="text-gray-900">{profile.education}</p>
                )}
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/30">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bio</h3>
            {isEditing ? (
              <textarea
                value={editedProfile.bio}
                onChange={(e) => setEditedProfile({...editedProfile, bio: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 bg-gray-100/80 rounded-xl border-0 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 