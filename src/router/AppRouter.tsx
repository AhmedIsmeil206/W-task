import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { HomePage } from '../pages/home-page';
import { JobsPage } from '../pages/Jobs-page';
import { SearchPage } from '../pages/Search-page';
import { JobDetailPage } from '../pages/Job-detail-page';
import { SkillDetailPage } from '../pages/Skill-detail-Page';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/jobs" element={<Layout><JobsPage /></Layout>} />
        <Route path="/jobs/search" element={<Layout><SearchPage /></Layout>} />
        <Route path="/job/:uuid" element={<Layout><JobDetailPage /></Layout>} />
        <Route path="/skill/:uuid" element={<Layout><SkillDetailPage /></Layout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};