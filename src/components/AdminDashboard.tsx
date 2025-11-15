import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Users,
  DollarSign,
  TrendingUp,
  Activity,
  Search,
  Ban,
  CheckCircle,
  Mail,
  Crown,
} from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [announcement, setAnnouncement] = useState('');

  // Mock admin data
  const stats = {
    totalUsers: 1247,
    activeSubscriptions: 342,
    monthlyRevenue: 3418.58,
    totalRevenue: 24589.43,
    newUsersThisMonth: 89,
    churnRate: 2.3,
  };

  const users = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      plan: 'Pro',
      status: 'active',
      joined: '2025-10-12',
      revenue: 9.99,
    },
    {
      id: '2',
      name: 'Michael Torres',
      email: 'michael@example.com',
      plan: 'Business',
      status: 'active',
      joined: '2025-09-23',
      revenue: 29.99,
    },
    {
      id: '3',
      name: 'Lisa Patel',
      email: 'lisa@example.com',
      plan: 'Free',
      status: 'active',
      joined: '2025-11-01',
      revenue: 0,
    },
    {
      id: '4',
      name: 'James Wilson',
      email: 'james@example.com',
      plan: 'Pro',
      status: 'suspended',
      joined: '2025-08-15',
      revenue: 9.99,
    },
  ];

  const activities = [
    { user: 'Sarah Johnson', action: 'Created flyer', time: '5 minutes ago' },
    { user: 'Michael Torres', action: 'Upgraded to Business plan', time: '1 hour ago' },
    { user: 'Lisa Patel', action: 'Signed up', time: '2 hours ago' },
    { user: 'Emma Davis', action: 'Scheduled 3 posts', time: '3 hours ago' },
    { user: 'John Smith', action: 'Created video', time: '5 hours ago' },
  ];

  const handleSuspendUser = (userId: string, userName: string) => {
    toast.success(`User ${userName} has been suspended`);
  };

  const handleActivateUser = (userId: string, userName: string) => {
    toast.success(`User ${userName} has been activated`);
  };

  const handleBroadcastAnnouncement = () => {
    if (!announcement.trim()) {
      toast.error('Please enter an announcement message');
      return;
    }
    toast.success('Announcement sent to all users!');
    setAnnouncement('');
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-600 mt-1">Manage users, subscriptions, and platform settings</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Users</CardTitle>
            <Users className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">+{stats.newUsersThisMonth} this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Active Subscriptions</CardTitle>
            <Crown className="size-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeSubscriptions}</div>
            <p className="text-xs text-slate-500 mt-1">{stats.churnRate}% churn rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Monthly Revenue</CardTitle>
            <DollarSign className="size-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">£{stats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">+15% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Revenue</CardTitle>
            <TrendingUp className="size-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">£{stats.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">All time</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="activity">Activity Logs</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="broadcast">Broadcast</TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>View and manage all platform users</CardDescription>
              <div className="flex items-center gap-2 mt-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <Input
                    placeholder="Search by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-slate-500">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={user.plan === 'Business' ? 'default' : 'secondary'}
                          className={
                            user.plan === 'Business'
                              ? 'bg-purple-600'
                              : user.plan === 'Pro'
                                ? 'bg-blue-600'
                                : ''
                          }
                        >
                          {user.plan}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.status === 'active' ? 'default' : 'destructive'}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-slate-600">{user.joined}</TableCell>
                      <TableCell className="font-medium">£{user.revenue}/mo</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {user.status === 'active' ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleSuspendUser(user.id, user.name)}
                            >
                              <Ban className="size-3 mr-1" />
                              Suspend
                            </Button>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleActivateUser(user.id, user.name)}
                            >
                              <CheckCircle className="size-3 mr-1" />
                              Activate
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Logs Tab */}
        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Real-time user activity across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Activity className="size-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        <span className="text-blue-600">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Reports</CardTitle>
              <CardDescription>Track subscription revenue and payment metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-700 mb-1">MRR (Monthly Recurring Revenue)</p>
                    <p className="text-2xl font-bold text-green-900">£{stats.monthlyRevenue.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-700 mb-1">ARR (Annual Recurring Revenue)</p>
                    <p className="text-2xl font-bold text-blue-900">
                      £{(stats.monthlyRevenue * 12).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-sm text-purple-700 mb-1">Average Revenue Per User</p>
                    <p className="text-2xl font-bold text-purple-900">
                      £{(stats.monthlyRevenue / stats.activeSubscriptions).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Revenue by Plan</h3>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Plan</TableHead>
                        <TableHead>Subscribers</TableHead>
                        <TableHead>Monthly Revenue</TableHead>
                        <TableHead>Percentage</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Free</TableCell>
                        <TableCell>905</TableCell>
                        <TableCell>£0</TableCell>
                        <TableCell>0%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Pro</TableCell>
                        <TableCell>287</TableCell>
                        <TableCell>£2,867.13</TableCell>
                        <TableCell>83.9%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Business</TableCell>
                        <TableCell>55</TableCell>
                        <TableCell>£551.45</TableCell>
                        <TableCell>16.1%</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Broadcast Tab */}
        <TabsContent value="broadcast" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Broadcast Announcement</CardTitle>
              <CardDescription>Send a message to all users via email and in-app notification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Announcement Message</label>
                <Textarea
                  placeholder="Enter your announcement message here..."
                  value={announcement}
                  onChange={(e) => setAnnouncement(e.target.value)}
                  rows={6}
                />
              </div>
              <Button onClick={handleBroadcastAnnouncement} className="w-full">
                <Mail className="size-4 mr-2" />
                Send to All Users ({stats.totalUsers} users)
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Previous Broadcasts</CardTitle>
              <CardDescription>History of announcements sent to users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { message: 'New video templates available!', date: '2025-11-10', recipients: 1247 },
                  { message: 'Scheduled maintenance on Sunday', date: '2025-11-05', recipients: 1203 },
                  { message: 'Welcome to PromoteHub v2.0', date: '2025-10-28', recipients: 1158 },
                ].map((broadcast, index) => (
                  <div key={index} className="p-3 bg-slate-50 rounded-lg border">
                    <p className="font-medium text-sm mb-1">{broadcast.message}</p>
                    <p className="text-xs text-slate-500">
                      Sent to {broadcast.recipients} users on {broadcast.date}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
