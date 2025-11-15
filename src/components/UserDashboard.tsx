import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  FileImage,
  Video,
  Share2,
  TrendingUp,
  Users,
  Link as LinkIcon,
  Settings,
  CreditCard,
  Crown,
  Copy,
} from 'lucide-react';
import { toast } from 'sonner';

interface UserDashboardProps {
  onNavigate?: (tab: string) => void;
}

export function UserDashboard({ onNavigate }: UserDashboardProps) {
  // Mock user data - in production, this would come from API/database
  const userStats = {
    totalFlyers: 12,
    totalVideos: 3,
    totalViews: 1247,
    totalPosts: 8,
    referrals: 5,
    currentPlan: 'Pro',
    flyersLimit: 'Unlimited',
    videosUsed: 3,
    videosLimit: 5,
  };

  const referralLink = 'https://promotehub.app/ref/USER123';

  const handleCopyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success('Referral link copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Welcome Back!</h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">Here's what's happening with your promotional content</p>
        </div>
        <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 w-fit">
          <Crown className="size-4 mr-2" />
          {userStats.currentPlan} Plan
        </Badge>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Flyers</CardTitle>
            <FileImage className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.totalFlyers}</div>
            <p className="text-xs text-slate-500 mt-1">
              {userStats.flyersLimit === 'Unlimited' ? 'Unlimited' : `${userStats.totalFlyers}/${userStats.flyersLimit}`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Videos Created</CardTitle>
            <Video className="size-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.totalVideos}</div>
            <p className="text-xs text-slate-500 mt-1">
              {userStats.videosUsed}/{userStats.videosLimit} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Views</CardTitle>
            <TrendingUp className="size-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.totalViews.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1">+12% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Posts Scheduled</CardTitle>
            <Share2 className="size-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.totalPosts}</div>
            <p className="text-xs text-slate-500 mt-1">Across all platforms</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with creating promotional content</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            <Button
              className="h-auto py-6 flex flex-col items-start gap-2"
              onClick={() => onNavigate?.('generate')}
            >
              <FileImage className="size-6" />
              <div className="text-left">
                <div className="font-semibold">Create Flyer</div>
                <div className="text-xs font-normal opacity-80">Design a promotional flyer</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-6 flex flex-col items-start gap-2"
              onClick={() => onNavigate?.('video')}
            >
              <Video className="size-6" />
              <div className="text-left">
                <div className="font-semibold">Create Video</div>
                <div className="text-xs font-normal opacity-80">Generate a promo video</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-6 flex flex-col items-start gap-2"
              onClick={() => onNavigate?.('schedule-post')}
            >
              <Share2 className="size-6" />
              <div className="text-left">
                <div className="font-semibold">Schedule Post</div>
                <div className="text-xs font-normal opacity-80">Auto-post to social media</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-6 flex flex-col items-start gap-2"
              onClick={() => onNavigate?.('settings')}
            >
              <Settings className="size-6" />
              <div className="text-left">
                <div className="font-semibold">Settings</div>
                <div className="text-xs font-normal opacity-80">Manage your account</div>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Usage Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Usage</CardTitle>
            <CardDescription>Track your plan limits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Videos</span>
                <span className="text-sm text-slate-600">
                  {userStats.videosUsed}/{userStats.videosLimit}
                </span>
              </div>
              <Progress value={(userStats.videosUsed / userStats.videosLimit) * 100} />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Flyers</span>
                <span className="text-sm text-slate-600">{userStats.flyersLimit}</span>
              </div>
              <Progress value={100} className="bg-green-100" />
            </div>

            <Button variant="outline" className="w-full mt-4">
              <CreditCard className="size-4 mr-2" />
              Upgrade Plan
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Referral System */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="size-5 text-blue-600" />
                Referral Program
              </CardTitle>
              <CardDescription>Share your link and earn rewards</CardDescription>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {userStats.referrals} Referrals
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Your Referral Link</label>
            <div className="flex gap-2">
              <div className="flex-1 bg-white border rounded-lg px-4 py-2 text-sm font-mono text-slate-600 overflow-x-auto">
                {referralLink}
              </div>
              <Button onClick={handleCopyReferralLink}>
                <Copy className="size-4 mr-2" />
                Copy
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            <div className="text-center p-4 bg-white rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{userStats.referrals}</div>
              <div className="text-xs text-slate-600 mt-1">Total Referrals</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <div className="text-2xl font-bold text-green-600">£{userStats.referrals * 5}</div>
              <div className="text-xs text-slate-600 mt-1">Earnings</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <div className="text-2xl font-bold text-purple-600">Silver</div>
              <div className="text-xs text-slate-600 mt-1">Status Tier</div>
            </div>
          </div>

          <p className="text-sm text-slate-600 text-center">
            Earn £5 for every friend who subscribes to a paid plan!
          </p>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest promotional content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                type: 'flyer',
                title: 'Summer Sale Flyer',
                date: '2 hours ago',
                views: 142,
                icon: FileImage,
                color: 'text-blue-600',
              },
              {
                type: 'video',
                title: 'Product Launch Video',
                date: '1 day ago',
                views: 523,
                icon: Video,
                color: 'text-purple-600',
              },
              {
                type: 'post',
                title: 'Instagram Post',
                date: '2 days ago',
                views: 234,
                icon: Share2,
                color: 'text-orange-600',
              },
              {
                type: 'flyer',
                title: 'Event Announcement',
                date: '3 days ago',
                views: 189,
                icon: FileImage,
                color: 'text-blue-600',
              },
            ].map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 bg-slate-100 rounded-lg ${activity.color}`}>
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{activity.title}</div>
                      <div className="text-xs text-slate-500">{activity.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{activity.views}</div>
                    <div className="text-xs text-slate-500">views</div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
