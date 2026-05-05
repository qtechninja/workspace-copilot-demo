import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ChatPage from './pages/ChatPage';
import AdminPage from './pages/AdminPage';
import SourcesPage from './pages/SourcesPage';
import { ToastContainer } from './components/ui/Toast';

export default function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/sources" element={<SourcesPage />} />
        </Routes>
      </Layout>
      <ToastContainer />
    </>
  );
}
