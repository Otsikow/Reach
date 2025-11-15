import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { CalendarIcon, FileImage, Upload } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function SchedulePost() {
  const [date, setDate] = useState<Date>();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['facebook']);
  const [postContent, setPostContent] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const platforms = [
    { id: 'facebook', name: 'Facebook', icon: '📘', color: 'bg-blue-100 text-blue-700' },
    { id: 'instagram', name: 'Instagram', icon: '📸', color: 'bg-pink-100 text-pink-700' },
    { id: 'twitter', name: 'Twitter', icon: '🐦', color: 'bg-sky-100 text-sky-700' },
    { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'bg-indigo-100 text-indigo-700' },
    { id: 'youtube', name: 'YouTube', icon: '📹', color: 'bg-red-100 text-red-700' },
  ];

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSchedulePost = () => {
    if (!postContent.trim()) {
      toast.error('Please enter post content');
      return;
    }
    if (selectedPlatforms.length === 0) {
      toast.error('Please select at least one platform');
      return;
    }
    if (!date) {
      toast.error('Please select a date and time');
      return;
    }

    toast.success(`Post scheduled for ${format(date, 'PPP p')} on ${selectedPlatforms.length} platform(s)`);

    // Reset form
    setPostContent('');
    setImagePreview(null);
    setDate(undefined);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Schedule a Post</h2>
        <p className="text-slate-600 mt-1">Schedule content to be posted across multiple social platforms</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Post Content</CardTitle>
            <CardDescription>Create your post and select where to share it</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Post Text */}
            <div className="space-y-2">
              <Label htmlFor="post-content">Post Text</Label>
              <Textarea
                id="post-content"
                placeholder="What do you want to share?"
                className="min-h-[150px] resize-none"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
              />
              <p className="text-xs text-slate-500">{postContent.length} characters</p>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Media</Label>
              <div className="border-2 border-dashed rounded-lg p-6">
                {imagePreview ? (
                  <div className="space-y-4">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-auto rounded-lg max-h-[300px] object-contain"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setImagePreview(null)}
                      className="w-full"
                    >
                      Remove Image
                    </Button>
                  </div>
                ) : (
                  <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center gap-2">
                    <FileImage className="size-12 text-slate-400" />
                    <div className="text-center">
                      <p className="text-sm font-medium text-slate-700">Upload an image</p>
                      <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
                    </div>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                    <Button variant="outline" size="sm" type="button">
                      <Upload className="size-4 mr-2" />
                      Choose File
                    </Button>
                  </label>
                )}
              </div>
            </div>

            {/* Platform Selection */}
            <div className="space-y-3">
              <Label>Select Platforms</Label>
              <div className="grid sm:grid-cols-2 gap-3">
                {platforms.map((platform) => (
                  <div
                    key={platform.id}
                    className={cn(
                      'flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors',
                      selectedPlatforms.includes(platform.id)
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    )}
                    onClick={() => handlePlatformToggle(platform.id)}
                  >
                    <Checkbox
                      id={platform.id}
                      checked={selectedPlatforms.includes(platform.id)}
                      onCheckedChange={() => handlePlatformToggle(platform.id)}
                    />
                    <div className="flex-1 flex items-center gap-2">
                      <span className="text-xl">{platform.icon}</span>
                      <Label htmlFor={platform.id} className="cursor-pointer font-medium">
                        {platform.name}
                      </Label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scheduling Options */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Schedule</CardTitle>
              <CardDescription>When should this be posted?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Date & Time Picker */}
              <div className="space-y-2">
                <Label>Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        'w-full justify-start text-left font-normal',
                        !date && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 size-4" />
                      {date ? format(date, 'PPP') : 'Pick a date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input id="time" type="time" defaultValue="09:00" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select defaultValue="gmt">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gmt">GMT (London)</SelectItem>
                    <SelectItem value="est">EST (New York)</SelectItem>
                    <SelectItem value="pst">PST (Los Angeles)</SelectItem>
                    <SelectItem value="cet">CET (Paris)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" onClick={handleSchedulePost}>
                Schedule Post
              </Button>
              <Button variant="outline" className="w-full">
                Save as Draft
              </Button>
              <Button variant="ghost" className="w-full">
                Preview
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
