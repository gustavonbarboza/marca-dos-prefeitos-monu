import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Inicial from '@/pages/Inicial';
import Form from '@/pages/Form';

const AppRouter = () => {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        <Route path="/inicio" element={<Inicial />} />
        <Route path="/form" element={<Form />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;