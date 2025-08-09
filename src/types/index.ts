export interface Student {
  id: string;
  name: string;
  phoneNumber: string;
  subjects: string[];
  selectedMonth?: string;
  selectedDate: string;
  selectedSlot: string;
  learningGoals?: string;
  status: 'active';
}

export interface TutoringRequest {
  id: string;
  studentId: string;
  studentName: string;
  phoneNumber: string;
  subject: string;
  requestDate: string;
  status: 'pending' | 'accepted' | 'rejected';
  selectedDate: string;
  selectedSlot: string;
  selectedMonth?: string;
  learningGoals: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
  method: 'cash' | 'bank' | 'mobile-banking';
  month: string;
  description: string;
}

export interface TutorProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  experience: string;
  education: string;
  location: string;
  monthlyRate: number;
  availability: string[];
  bio: string;
  avatar?: string;
  rating: number;
  totalStudents: number;
  totalEarnings: number;
}

export interface DashboardStats {
  totalStudents: number;
  pendingRequests: number;
  totalEarnings: number;
  thisMonthEarnings: number;
  averageRating: number;
  totalRequests: number;
  acceptedRequests: number;
  rejectedRequests: number;
}

export interface ModalContextType {
  isModalOpen: boolean;
  setModalOpen: (open: boolean) => void;
} 

// Mirrors appointment-booking TutorTuitionInfo for consistency with eTuition page
export interface TutorTuitionInfo {
  expectedSalary: string;
  status: string;
  daysPerWeek: string;
  tuitionStyle: string;
  experience: string;
  place: string;
  facilities: string;
  medium: string;
  classes: string;
}

export interface TutorEducation {
  degree: string;
  institution: string;
  year: string;
}