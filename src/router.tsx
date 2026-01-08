import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Start from '@/pages/Start';
import Form from '@/pages/Form';
import End from '@/pages/End';
import Ask from './pages/Ask';

const AppRouter = () => {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        <Route path="/start" element={<Start />} />
        <Route path="/form" element={<Form />} />
        <Route path="/end" element={<End />} />
        <Route path="/ask" element={<Ask />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;