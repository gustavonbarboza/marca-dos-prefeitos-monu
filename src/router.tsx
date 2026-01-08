import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Start from '@/pages/Start';
import Form from '@/pages/Form';
import End from '@/pages/End';
import AskYorN from './pages/AskYorN';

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
        <Route path="/ask1" element={<AskYorN />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;