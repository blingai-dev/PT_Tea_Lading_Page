import AdminSidebar from '@/components/admin/sidebar'
import { Toaster } from 'react-hot-toast'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#F8F9FB]">
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-6">{children}</main>
    </div>
  )
}
