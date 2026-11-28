/* eslint-disable react-refresh/only-export-components -- This file exports a router instance, not a React component, so Fast Refresh is not applicable here. */
import { createBrowserRouter } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import { ProtectedRoute } from '../components/auth/ProtectedRoute';
import { AdminRoute } from '../components/auth/AdminRoute';
import Home from '../pages/Home/Home';

const NotFound = lazy(() => import('../pages/NotFound/NotFound'));
const Login = lazy(() => import('../pages/Auth/Login'));
const Register = lazy(() => import('../pages/Auth/Register'));
const DoctorsList = lazy(() => import('../pages/Doctors/DoctorsList'));
const DoctorDetails = lazy(() => import('../pages/Doctors/DoctorDetails'));
const HospitalsList = lazy(() => import('../pages/Hospitals/HospitalsList'));
const HospitalDetails = lazy(() => import('../pages/Hospitals/HospitalDetails'));
const LabTestsList = lazy(() => import('../pages/LabTests/LabTestsList'));
const LabTestDetails = lazy(() => import('../pages/LabTests/LabTestDetails'));
const SurgeriesList = lazy(() => import('../pages/Surgeries/SurgeriesList'));
const SurgeryDetails = lazy(() => import('../pages/Surgeries/SurgeryDetails'));
const HealthContentList = lazy(() => import('../pages/HealthContent/HealthContentList'));
const HealthContentDetails = lazy(() => import('../pages/HealthContent/HealthContentDetails'));
const CareServicesList = lazy(() => import('../pages/CareServices/CareServicesList'));
const CareServiceDetails = lazy(() => import('../pages/CareServices/CareServiceDetails'));
const MyRequests = lazy(() => import('../pages/User/MyRequests'));
const Profile = lazy(() => import('../pages/User/Profile'));

// Admin Pages
const AdminDashboard = lazy(() => import('../pages/Admin/Dashboard'));
const AdminAppointmentRequests = lazy(() => import('../pages/Admin/AppointmentRequests'));
const AdminDoctorsList = lazy(() => import('../pages/Admin/DoctorsList'));
const AdminCreateDoctor = lazy(() => import('../pages/Admin/CreateDoctor'));
const AdminHospitalsList = lazy(() => import('../pages/Admin/HospitalsList'));
const AdminCreateHospital = lazy(() => import('../pages/Admin/CreateHospital'));

// A simple fallback for suspense
const PageLoader = () => (
  <div className="flex min-h-[50vh] items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600"></div>
  </div> 
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, 
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: (
          <Suspense fallback={<PageLoader />}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: 'register',
        element: (
          <Suspense fallback={<PageLoader />}>
            <Register />
          </Suspense>
        ),
      },
      {
        path: 'doctors',
        element: (
          <Suspense fallback={<PageLoader />}>
            <DoctorsList />
          </Suspense>
        ),
      },
      {
        path: 'doctors/:id',
        element: (
          <Suspense fallback={<PageLoader />}>
            <DoctorDetails />
          </Suspense>
        ),
      },
      {
        path: 'hospitals',
        element: (
          <Suspense fallback={<PageLoader />}>
            <HospitalsList />
          </Suspense>
        ),
      },
      {
        path: 'hospitals/:id',
        element: (
          <Suspense fallback={<PageLoader />}>
            <HospitalDetails />
          </Suspense>
        ),
      },
      {
        path: 'lab-tests',
        element: (
          <Suspense fallback={<PageLoader />}>
            <LabTestsList />
          </Suspense>
        ),
      },
      {
        path: 'lab-tests/:id',
        element: (
          <Suspense fallback={<PageLoader />}>
            <LabTestDetails />
          </Suspense>
        ),
      },
      {
        path: 'surgeries',
        element: (
          <Suspense fallback={<PageLoader />}>
            <SurgeriesList />
          </Suspense>
        ),
      },
      {
        path: 'surgeries/:id',
        element: (
          <Suspense fallback={<PageLoader />}>
            <SurgeryDetails />
          </Suspense>
        ),
      },
      {
        path: 'health-content',
        element: (
          <Suspense fallback={<PageLoader />}>
            <HealthContentList />
          </Suspense>
        ),
      },
      {
        path: 'health-content/:slug',
        element: (
          <Suspense fallback={<PageLoader />}>
            <HealthContentDetails />
          </Suspense>
        ),
      },
      {
        path: 'care-services',
        element: (
          <Suspense fallback={<PageLoader />}>
            <CareServicesList />
          </Suspense>
        ),
      },
      {
        path: 'services',
        element: (
          <Suspense fallback={<PageLoader />}>
            <CareServicesList />
          </Suspense>
        ),
      },
      {
        path: 'senior-care',
        element: (
          <Suspense fallback={<PageLoader />}>
            <CareServicesList />
          </Suspense>
        ),
      },
      {
        path: 'women-care',
        element: (
          <Suspense fallback={<PageLoader />}>
            <CareServicesList />
          </Suspense>
        ),
      },
      {
        path: 'kid-care',
        element: (
          <Suspense fallback={<PageLoader />}>
            <CareServicesList />
          </Suspense>
        ),
      },
      {
        path: 'care-services/:slug',
        element: (
          <Suspense fallback={<PageLoader />}>
            <CareServicesList />
          </Suspense>
        ),
      },
      {
        path: 'my-requests',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <MyRequests />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      {
        path: 'profile',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <Profile />
            </Suspense>
          </ProtectedRoute>
        ),
      },
      // Future routes can be added here
    ],
  },
  {
    path: '/admin',
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageLoader />}>
            <AdminDashboard />
          </Suspense>
        ),
      },
      {
        path: 'appointments',
        element: (
          <Suspense fallback={<PageLoader />}>
            <AdminAppointmentRequests />
          </Suspense>
        ),
      },
      {
        path: 'doctors',
        element: (
          <Suspense fallback={<PageLoader />}>
            <AdminDoctorsList />
          </Suspense>
        ),
      },
      {
        path: 'doctors/create',
        element: (
          <Suspense fallback={<PageLoader />}>
            <AdminCreateDoctor />
          </Suspense>
        ),
      },
      {
        path: 'hospitals',
        element: (
          <Suspense fallback={<PageLoader />}>
            <AdminHospitalsList />
          </Suspense>
        ),
      },
      {
        path: 'hospitals/create',
        element: (
          <Suspense fallback={<PageLoader />}>
            <AdminCreateHospital />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<PageLoader />}>
        <NotFound />
      </Suspense>
    ),
  },
]);
