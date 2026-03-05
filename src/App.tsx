import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { Sidebar } from '@/components/layout/Sidebar';
import { LandingPage } from '@/pages/LandingPage';
import { Login } from '@/pages/Login';
import { Dashboard } from '@/pages/admin/Dashboard';
import { Clients } from '@/pages/admin/Clients';
import { Obligations } from '@/pages/admin/Obligations';
import { Documents } from '@/pages/admin/Documents';
import { Financial } from '@/pages/admin/Financial';
import { Tasks } from '@/pages/admin/Tasks';
import { Tickets } from '@/pages/admin/Tickets';
import { ClientPortal } from '@/pages/portal/ClientPortal';
import { cn } from '@/lib/utils';

// Layout do Admin
function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      <div className={cn(
        "flex-1 transition-all duration-300",
        sidebarCollapsed ? "ml-20" : "ml-64"
      )}>
        {children}
      </div>
    </div>
  );
}

// Rota protegida para Admin
function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <AdminLayout>{children}</AdminLayout>;
}

// Rota protegida para Portal do Cliente
function ProtectedPortalRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Login */}
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route 
        path="/admin/dashboard" 
        element={
          <ProtectedAdminRoute>
            <Dashboard onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/clients" 
        element={
          <ProtectedAdminRoute>
            <Clients onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/companies" 
        element={
          <ProtectedAdminRoute>
            <Clients onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/onboarding" 
        element={
          <ProtectedAdminRoute>
            <Clients onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/obligations" 
        element={
          <ProtectedAdminRoute>
            <Obligations onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/obligations/templates" 
        element={
          <ProtectedAdminRoute>
            <Obligations onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/documents" 
        element={
          <ProtectedAdminRoute>
            <Documents onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/financial" 
        element={
          <ProtectedAdminRoute>
            <Financial onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/financial/invoices" 
        element={
          <ProtectedAdminRoute>
            <Financial onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/financial/plans" 
        element={
          <ProtectedAdminRoute>
            <Financial onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/financial/contracts" 
        element={
          <ProtectedAdminRoute>
            <Financial onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/tasks" 
        element={
          <ProtectedAdminRoute>
            <Tasks onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/tickets" 
        element={
          <ProtectedAdminRoute>
            <Tickets onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/reports" 
        element={
          <ProtectedAdminRoute>
            <Dashboard onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      <Route 
        path="/admin/settings" 
        element={
          <ProtectedAdminRoute>
            <Dashboard onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          </ProtectedAdminRoute>
        } 
      />
      
      {/* Client Portal Routes */}
      <Route 
        path="/portal" 
        element={
          <ProtectedPortalRoute>
            <ClientPortal />
          </ProtectedPortalRoute>
        } 
      />
      <Route 
        path="/portal/documents" 
        element={
          <ProtectedPortalRoute>
            <ClientPortal />
          </ProtectedPortalRoute>
        } 
      />
      <Route 
        path="/portal/documents/upload" 
        element={
          <ProtectedPortalRoute>
            <ClientPortal />
          </ProtectedPortalRoute>
        } 
      />
      <Route 
        path="/portal/obligations" 
        element={
          <ProtectedPortalRoute>
            <ClientPortal />
          </ProtectedPortalRoute>
        } 
      />
      <Route 
        path="/portal/financial" 
        element={
          <ProtectedPortalRoute>
            <ClientPortal />
          </ProtectedPortalRoute>
        } 
      />
      <Route 
        path="/portal/tickets" 
        element={
          <ProtectedPortalRoute>
            <ClientPortal />
          </ProtectedPortalRoute>
        } 
      />
      <Route 
        path="/portal/tickets/new" 
        element={
          <ProtectedPortalRoute>
            <ClientPortal />
          </ProtectedPortalRoute>
        } 
      />
      
      {/* Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
