import React, { useState, createContext, useContext } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  BarChart3, 
  FileText, 
  User, 
  Settings, 
  Menu, 
  X, 
  Bell, 
  Search,
  GraduationCap,
  Home,
  DollarSign,
  MessageSquare,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { NotificationBell, NotificationDropdownProvider } from './Notifications';

interface ModalContextType {
  isModalOpen: boolean;
  setModalOpen: (open: boolean) => void;
}

const ModalContext = createContext<ModalContextType>({
  isModalOpen: false,
  setModalOpen: () => {},
});

export const useModal = () => useContext(ModalContext);

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Requests', href: '/requests', icon: MessageSquare },
    { name: 'Students', href: '/students', icon: Users },
    { name: 'Tuition Info', href: '/tuition-info', icon: BookOpen },
    { name: 'Education', href: '/education', icon: GraduationCap },
  ];

  const modalContextValue = {
    isModalOpen,
    setModalOpen: setIsModalOpen,
  };

  return (
    <ModalContext.Provider value={modalContextValue}>
      <div className="min-h-screen bg-gray-50">
        <NotificationDropdownProvider>
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-[900] w-64 bg-white/80 backdrop-blur-xl border-r border-white/30 shadow-xl transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} ${isModalOpen ? '-translate-x-full' : 'lg:translate-x-0'} transition-transform duration-300 ease-in-out flex flex-col`}>
          {/* Header */}
          <div className="flex items-center gap-3 p-6 border-b border-gray-200/50 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Tutor Dashboard</h1>
              <p className="text-sm text-gray-600">Manage your tutoring</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/30'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Profile Section */}
          <div className="p-3 border-t border-gray-200/50 flex-shrink-0">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Sarah Johnson</p>
                <p className="text-xs text-gray-600 truncate">Mathematics Tutor</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden fixed top-4 left-4 z-60">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl bg-white/80 backdrop-blur-xl border border-white/30 shadow-lg"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Main content */}
        <div className={`${isModalOpen ? '' : 'lg:pl-64'}`}>
          {/* Header */}
          <header className="relative z-[950] bg-white/80 backdrop-blur-xl border-b border-white/30 shadow-sm">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  {navigation.find(item => item.href === location.pathname)?.name || 'Dashboard'}
                </h2>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Search */}
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent w-64"
                  />
                </div>

                {/* Notifications */}
                <NotificationBell />

                {/* Profile */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  {user && (
                    <button
                      onClick={() => { logout(); navigate('/login'); }}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      title="Logout"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="hidden sm:inline">Logout</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        </NotificationDropdownProvider>
      </div>
    </ModalContext.Provider>
  );
};

export default DashboardLayout; 