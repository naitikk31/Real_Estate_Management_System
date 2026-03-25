// ===========================
// App.jsx — Multi-Portal Router
// Serves a completely different website per role
// ===========================

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Admin Portal (existing)
import Layout from './components/Layout';
import { ThemeProvider } from './components/ThemeProvider';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Agents from './pages/Agents';
import Owners from './pages/Owners';
import Properties from './pages/Properties';
import Transactions from './pages/Transactions';
import Payments from './pages/Payments';
import Visits from './pages/Visits';
import Profile from './pages/Profile';
import Login from './pages/Login';

// Customer Portal
import CustomerLayout from './portals/customer/CustomerLayout';
import CustomerHome from './portals/customer/pages/CustomerHome';
import CustomerProperties from './portals/customer/pages/CustomerProperties';
import MyTransactions from './portals/customer/pages/MyTransactions';
import MyPayments from './portals/customer/pages/MyPayments';
import MyVisits from './portals/customer/pages/MyVisits';

// Agent Portal
import AgentLayout from './portals/agent/AgentLayout';
import AgentHome from './portals/agent/pages/AgentHome';
import AgentProperties from './portals/agent/pages/AgentProperties';
import AgentTransactions from './portals/agent/pages/AgentTransactions';
import AgentVisits from './portals/agent/pages/AgentVisits';
import AgentPayments from './portals/agent/pages/AgentPayments';

// Owner Portal
import OwnerLayout from './portals/owner/OwnerLayout';
import OwnerHome from './portals/owner/pages/OwnerHome';
import OwnerProperties from './portals/owner/pages/OwnerProperties';
import OwnerTransactions from './portals/owner/pages/OwnerTransactions';
import OwnerVisits from './portals/owner/pages/OwnerVisits';
import OwnerPayments from './portals/owner/pages/OwnerPayments';

// Auth guard — redirects to login if no token
function RequireAuth({ children }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

// Admin protected route
function AdminRoute({ children }) {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (!token) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/" replace />;
  return <Layout>{children}</Layout>;
}

const TOAST_STYLE = {
  background: 'rgba(12,20,38,0.95)', color: '#f0f4ff',
  border: '1px solid rgba(212,175,55,0.15)', borderRadius: '14px',
  fontSize: '13px', fontFamily: 'Outfit, sans-serif',
  backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
};

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 3000, style: TOAST_STYLE,
          success: { iconTheme: { primary: '#d4af37', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }} />

        <Routes>
          {/* ── Public ──────────────────────────── */}
          <Route path="/login" element={<Login />} />

          {/* ── Admin Portal ────────────────────── */}
          <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
          <Route path="/customers" element={<AdminRoute><Customers /></AdminRoute>} />
          <Route path="/agents" element={<AdminRoute><Agents /></AdminRoute>} />
          <Route path="/owners" element={<AdminRoute><Owners /></AdminRoute>} />
          <Route path="/properties" element={<AdminRoute><Properties /></AdminRoute>} />
          <Route path="/transactions" element={<AdminRoute><Transactions /></AdminRoute>} />
          <Route path="/payments" element={<AdminRoute><Payments /></AdminRoute>} />
          <Route path="/visits" element={<AdminRoute><Visits /></AdminRoute>} />
          <Route path="/profile" element={<AdminRoute><Profile /></AdminRoute>} />

          {/* ── Customer Portal ──────────────────── */}
          <Route path="/customer" element={<RequireAuth><CustomerLayout><CustomerHome /></CustomerLayout></RequireAuth>} />
          <Route path="/customer/properties" element={<RequireAuth><CustomerLayout><CustomerProperties /></CustomerLayout></RequireAuth>} />
          <Route path="/customer/transactions" element={<RequireAuth><CustomerLayout><MyTransactions /></CustomerLayout></RequireAuth>} />
          <Route path="/customer/payments" element={<RequireAuth><CustomerLayout><MyPayments /></CustomerLayout></RequireAuth>} />
          <Route path="/customer/visits" element={<RequireAuth><CustomerLayout><MyVisits /></CustomerLayout></RequireAuth>} />

          {/* ── Agent Portal ─────────────────────── */}
          <Route path="/agent" element={<RequireAuth><AgentLayout><AgentHome /></AgentLayout></RequireAuth>} />
          <Route path="/agent/properties" element={<RequireAuth><AgentLayout><AgentProperties /></AgentLayout></RequireAuth>} />
          <Route path="/agent/transactions" element={<RequireAuth><AgentLayout><AgentTransactions /></AgentLayout></RequireAuth>} />
          <Route path="/agent/visits" element={<RequireAuth><AgentLayout><AgentVisits /></AgentLayout></RequireAuth>} />
          <Route path="/agent/payments" element={<RequireAuth><AgentLayout><AgentPayments /></AgentLayout></RequireAuth>} />

          {/* ── Owner Portal ─────────────────────── */}
          <Route path="/owner" element={<RequireAuth><OwnerLayout><OwnerHome /></OwnerLayout></RequireAuth>} />
          <Route path="/owner/properties" element={<RequireAuth><OwnerLayout><OwnerProperties /></OwnerLayout></RequireAuth>} />
          <Route path="/owner/transactions" element={<RequireAuth><OwnerLayout><OwnerTransactions /></OwnerLayout></RequireAuth>} />
          <Route path="/owner/visits" element={<RequireAuth><OwnerLayout><OwnerVisits /></OwnerLayout></RequireAuth>} />
          <Route path="/owner/payments" element={<RequireAuth><OwnerLayout><OwnerPayments /></OwnerLayout></RequireAuth>} />

          {/* ── Root → Role-based redirect ───────── */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

// Reads role from localStorage and sends user to their correct portal home
function RootRedirect() {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  const { role } = JSON.parse(localStorage.getItem('user') || '{}');
  if (role === 'customer') return <Navigate to="/customer" replace />;
  if (role === 'agent') return <Navigate to="/agent" replace />;
  if (role === 'owner') return <Navigate to="/owner" replace />;
  return <Navigate to="/admin" replace />;
}
