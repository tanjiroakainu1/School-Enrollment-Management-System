import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import { studentNav, ROLE_COLOR } from './nav';
import { mockNotifications } from '../../data/mockData';
import type { Notification } from '../../types';
import { Bell, CreditCard, Calendar, Megaphone } from 'lucide-react';

const iconMap = {
  enrollment: Bell,
  payment: CreditCard,
  schedule: Calendar,
  announcement: Megaphone,
};

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <DashboardLayout navItems={studentNav} roleColor={ROLE_COLOR}>
      <PageHeader title="Notifications" description={`You have ${unread} unread notification${unread !== 1 ? 's' : ''}`}
        action={unread > 0 ? <Button size="sm" variant="secondary" onClick={markAllRead}>Mark All Read</Button> : undefined} />

      <div className="space-y-3 max-w-2xl">
        {notifications.map((notif) => {
          const Icon = iconMap[notif.type];
          return (
            <div key={notif.id}
              className={`premium-card p-4 cursor-pointer transition-colors ${
                notif.read ? 'border-gray-200 dark:border-slate-600' : 'border-orange-300 dark:border-orange-700 bg-orange-50 dark:bg-orange-950/30'
              }`}
              onClick={() => markRead(notif.id)}>
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${notif.read ? 'bg-gray-100 dark:bg-slate-700' : 'bg-orange-100 dark:bg-orange-900/50'}`}>
                  <Icon className={`w-4 h-4 ${notif.read ? 'text-gray-500 dark:text-slate-300' : 'text-orange-600 dark:text-orange-400'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className={`font-medium ${notif.read ? 'text-gray-700 dark:text-slate-300' : 'text-gray-900 dark:text-slate-100'}`}>{notif.title}</p>
                    {!notif.read && <span className="w-2 h-2 bg-orange-500 rounded-full" />}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-slate-300 mt-1">{notif.message}</p>
                  <p className="text-xs text-gray-400 dark:text-slate-300 mt-2">{notif.date}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
