import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';

import Dashboard from '@/pages/Dashboard';
import Diagnostics from '@/pages/Diagnostics';
import SourceCode from '@/pages/SourceCode';
import SystemInfo from '@/pages/SystemInfo';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/toolkit" element={<Diagnostics />} />

          {/* Legacy redirects */}
          <Route path="/diagnostics" element={<Navigate to="/toolkit" replace />} />
          <Route path="/solutions" element={<Navigate to="/toolkit" replace />} />

          <Route path="/journal" element={<SourceCode />} />
          <Route path="/about" element={<SystemInfo />} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;