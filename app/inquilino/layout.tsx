'use client';

import Sidebar from '@/app/components/organisms/Sidebar';
import TopBar from '@/app/components/organisms/TopBar';
import RouteGuard from '@/app/components/guards/RouteGuard';

export default function TenantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RouteGuard allowedRoles={['inquilino']}>
      <div className="min-h-screen bg-bg-darker flex">
        {/* Sidebar -- desktop: fixed, mobile: overlay */}
        <Sidebar role="inquilino" />

        {/* Main area */}
        <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
          <TopBar />

          <main
            id="main-content"
            className="flex-1 p-4 sm:p-6 lg:p-8 pb-20 lg:pb-8"
          >
            {children}
          </main>
        </div>
      </div>
    </RouteGuard>
  );
}
