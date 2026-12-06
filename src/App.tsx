import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { DashboardLayout } from './components/DashboardLayout';
import { ToastContainer } from './components/ToastContainer';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { DashboardOverviewPage } from './pages/DashboardOverviewPage';
import { DocsPage } from './pages/DocsPage';
import { FeatureDiscoveryPage } from './pages/FeatureDiscoveryPage';
import { LandingPage } from './pages/LandingPage';
import { PlatformPage } from './pages/PlatformPage';
import { ReportsPage } from './pages/ReportsPage';
import { RepositoriesPage } from './pages/RepositoriesPage';
import { SettingsPage } from './pages/SettingsPage';
import { TaskGeneratorPage } from './pages/TaskGeneratorPage';
import { TaskPackagesPage } from './pages/TaskPackagesPage';
import { ValidationCenterPage } from './pages/ValidationCenterPage';
import { WorkflowPage } from './pages/WorkflowPage';

function ScrollToHashOrTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <WorkspaceProvider>
      <BrowserRouter>
        <ScrollToHashOrTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/workflow" element={<WorkflowPage />} />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/docs" element={<DocsPage />} />

          <Route path="/app" element={<DashboardLayout />}>
            <Route index element={<DashboardOverviewPage />} />
            <Route path="repositories" element={<RepositoriesPage />} />
            <Route path="discovery" element={<FeatureDiscoveryPage />} />
            <Route path="generator" element={<TaskGeneratorPage />} />
            <Route path="packages" element={<TaskPackagesPage />} />
            <Route path="validation" element={<ValidationCenterPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </WorkspaceProvider>
  );
}
