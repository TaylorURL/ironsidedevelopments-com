import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import CommercialView from './views/commercial/CommercialView';
import AboutView from './views/companies/AboutView';
import ContactView from './views/companies/ContactView';
import NotFoundView from './views/errors/NotFoundView';
import HomeView from './views/home/HomeView';
import PrivacyView from './views/legal/PrivacyView';
import ProjectsView from './views/projects/ProjectsView';
import ResidentialView from './views/residential/ResidentialView';

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/residential" element={<ResidentialView />} />
        <Route path="/commercial" element={<CommercialView />} />
        <Route path="/projects" element={<ProjectsView />} />
        <Route path="/about" element={<AboutView />} />
        <Route path="/contact" element={<ContactView />} />
        <Route path="/privacy" element={<PrivacyView />} />
        <Route path="*" element={<NotFoundView />} />
      </Routes>
    </Layout>
  );
}
