import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/constants';

// Public Pages
import { LandingPage } from '@/pages/public/LandingPage';
import { AboutPage } from '@/pages/public/AboutPage';
import { FeaturesPage } from '@/pages/public/FeaturesPage';
import { HowItWorksPage } from '@/pages/public/HowItWorksPage';
import { ContactPage } from '@/pages/public/ContactPage';
import { FaqPage } from '@/pages/public/FaqPage';
import { PrivacyPolicyPage, TermsPage } from '@/pages/public/LegalPages';

// Auth Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { AccessDeniedPage } from '@/pages/auth/AuthStatusPages';

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { DepartmentsPage } from '@/pages/admin/DepartmentsPage';
import { ProgramsPage } from '@/pages/admin/ProgramsPage';
import { CoursesPage } from '@/pages/admin/CoursesPage';
import { AdminClosPage, AdminPlosPage, AdminMappingsPage } from '@/pages/admin/OutcomeManagementPages';
import { AdminUsersPage, AdminSemestersPage } from '@/pages/admin/PeopleSemestersPages';
import { AdminAtRiskPage } from '@/pages/admin/AnalyticsRiskPages';
import { AccreditationReportsPage } from '@/pages/admin/AccreditationPages';

// Instructor Pages
import { InstructorDashboard } from '@/pages/instructor/InstructorDashboard';
import { InstructorCoursesPage, InstructorCourseDetailPage } from '@/pages/instructor/InstructorCoursesPages';
import { SyllabusParserPage } from '@/pages/instructor/SyllabusParserPage';
import {
  InstructorClosPage,
  AssessmentBlueprintPage,
  InstructorAssessmentsPage,
} from '@/pages/instructor/BlueprintAndAssessmentsPages';
import { MarksEntryPage, GradebookPage } from '@/pages/instructor/MarksAndGradebookPages';
import { InstructorAnalyticsHubPage } from '@/pages/instructor/InstructorAnalyticsPages';
import { AiQuestionGeneratorPage } from '@/pages/instructor/AiTeachingStudioPages';

// Student Pages
import { StudentDashboard } from '@/pages/student/StudentDashboard';
import {
  StudentCoursesPage,
  StudentAttainmentPage,
  CompetencyRadarPage,
} from '@/pages/student/StudentOutcomePages';
import { StudentAssessmentsGradesPage } from '@/pages/student/StudentAssessmentsGradesPages';
import { PredictiveAnalyticsPage, StudentStudyPlanPage } from '@/pages/student/StudentAiPages';

// Shared Pages
import { SmartChatbotPage } from '@/pages/shared/SmartChatbotPage';
import { NotificationsPage } from '@/pages/shared/NotificationsPage';
import { ProfilePage } from '@/pages/shared/ProfilePage';
import { SettingsPage } from '@/pages/shared/SettingsPage';
import { HelpPage } from '@/pages/shared/HelpPage';
import { ErrorStatusPage } from '@/pages/shared/ErrorPages';

export function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Route>

      {/* AUTH ROUTES */}
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/access-denied" element={<AccessDeniedPage />} />

      {/* ADMIN PORTAL */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="departments" element={<DepartmentsPage />} />
        <Route path="programs" element={<ProgramsPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="clos" element={<AdminClosPage />} />
        <Route path="plos" element={<AdminPlosPage />} />
        <Route path="mappings" element={<AdminMappingsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="faculty" element={<Navigate to="/admin/users" replace />} />
        <Route path="students" element={<Navigate to="/admin/users" replace />} />
        <Route path="semesters" element={<AdminSemestersPage />} />
        <Route path="analytics" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="at-risk-students" element={<AdminAtRiskPage />} />
        <Route path="accreditation-reports" element={<AccreditationReportsPage />} />
        <Route path="accreditation" element={<Navigate to="/admin/accreditation-reports" replace />} />
        <Route path="sar-reports" element={<Navigate to="/admin/accreditation-reports" replace />} />
        <Route path="cqi" element={<Navigate to="/admin/accreditation-reports" replace />} />
        <Route path="notifications" element={<Navigate to="/notifications" replace />} />
        <Route path="settings" element={<Navigate to="/settings" replace />} />
      </Route>

      {/* INSTRUCTOR PORTAL */}
      <Route
        path="/instructor"
        element={
          <ProtectedRoute allowedRoles={[ROLES.INSTRUCTOR]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/instructor/dashboard" replace />} />
        <Route path="dashboard" element={<InstructorDashboard />} />
        <Route path="courses" element={<InstructorCoursesPage />} />
        <Route path="courses/:courseId" element={<InstructorCourseDetailPage />} />
        <Route path="syllabus-parser" element={<SyllabusParserPage />} />
        <Route path="clos" element={<InstructorClosPage />} />
        <Route path="blueprints" element={<AssessmentBlueprintPage />} />
        <Route path="assessments" element={<InstructorAssessmentsPage />} />
        <Route path="marks-entry" element={<MarksEntryPage />} />
        <Route path="gradebook" element={<GradebookPage />} />
        <Route path="analytics" element={<InstructorAnalyticsHubPage />} />
        <Route path="students" element={<Navigate to="/instructor/analytics" replace />} />
        <Route path="at-risk" element={<Navigate to="/instructor/analytics" replace />} />
        <Route path="ai-question-generator" element={<AiQuestionGeneratorPage />} />
        <Route path="ai-rubric-generator" element={<Navigate to="/instructor/ai-question-generator" replace />} />
        <Route path="assistant" element={<SmartChatbotPage mode="assistant" />} />
        <Route path="reports" element={<Navigate to="/instructor/gradebook" replace />} />
        <Route path="settings" element={<Navigate to="/settings" replace />} />
      </Route>

      {/* STUDENT PORTAL */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/student/dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="courses" element={<StudentCoursesPage />} />
        <Route path="attainment" element={<StudentAttainmentPage />} />
        <Route path="performance" element={<Navigate to="/student/attainment" replace />} />
        <Route path="clo-attainment" element={<Navigate to="/student/attainment" replace />} />
        <Route path="plo-attainment" element={<Navigate to="/student/attainment" replace />} />
        <Route path="competency-radar" element={<CompetencyRadarPage />} />
        <Route path="assessments" element={<StudentAssessmentsGradesPage />} />
        <Route path="grades" element={<Navigate to="/student/assessments" replace />} />
        <Route path="predictions" element={<PredictiveAnalyticsPage />} />
        <Route path="study-plan" element={<StudentStudyPlanPage />} />
        <Route path="recommendations" element={<Navigate to="/student/study-plan" replace />} />
        <Route path="remedial-learning" element={<Navigate to="/student/study-plan" replace />} />
        <Route path="ai-tutor" element={<SmartChatbotPage mode="tutor" />} />
        <Route path="history" element={<Navigate to="/student/dashboard" replace />} />
        <Route path="notifications" element={<Navigate to="/notifications" replace />} />
        <Route path="profile" element={<Navigate to="/profile" replace />} />
        <Route path="settings" element={<Navigate to="/settings" replace />} />
      </Route>

      {/* SHARED AUTHENTICATED ROUTES */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/settings/appearance" element={<SettingsPage initialTab="appearance" />} />
        <Route path="/help" element={<HelpPage />} />
      </Route>

      {/* STATUS & FALLBACK ROUTES */}
      <Route path="/403" element={<AccessDeniedPage />} />
      <Route path="/404" element={<ErrorStatusPage code="404" title="Page Not Found" />} />
      <Route path="*" element={<ErrorStatusPage code="404" title="Page Not Found" />} />
    </Routes>
  );
}
