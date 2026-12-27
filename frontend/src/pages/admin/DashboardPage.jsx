import { useEffect, useState } from 'react';
import { FolderKanban, Wrench, MessageSquare, Eye, Mail } from 'lucide-react';
import { adminApi } from '../../api';
import AdminLayout from '../../components/layout/AdminLayout';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getDashboardStats()
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Projects', value: stats.total_projects, icon: FolderKanban, color: 'text-accent-cyan' },
    { label: 'Published', value: stats.published_projects, icon: Eye, color: 'text-accent-green' },
    { label: 'Drafts', value: stats.draft_projects, icon: FolderKanban, color: 'text-yellow-400' },
    { label: 'Skills', value: stats.total_skills, icon: Wrench, color: 'text-purple-400' },
    { label: 'Messages', value: stats.total_messages, icon: MessageSquare, color: 'text-blue-400' },
    { label: 'Unread', value: stats.unread_messages, icon: Mail, color: 'text-red-400' },
  ] : [];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-1">Welcome back</h2>
        <p className="text-text-secondary">Here's what's happening with your portfolio.</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {statCards.map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="card text-center">
                <Icon size={22} className={`${color} mx-auto mb-3`} />
                <p className="text-2xl font-bold text-text-primary">{value}</p>
                <p className="text-text-secondary text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>

          {/* Recent activity */}
          {stats?.recent_activities?.length > 0 && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {stats.recent_activities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <p className="text-text-secondary text-sm">{activity.action}</p>
                    <span className="text-text-secondary text-xs">
                      {new Date(activity.created_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </AdminLayout>
  );
}
