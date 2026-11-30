import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { AuthProvider } from '../context/AuthContext';
import { publicService } from '../services/publicService';

function App() {
  useEffect(() => {
    // Wake up backend & prefetch specialities in background while user views Home
    publicService.warmUp();
    publicService.getSpecialities().catch(() => {});
  }, []);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
