import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Video, Wand2, Upload, Play, Download, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useEnhanceVideoDescriptionMutation } from '@/hooks/useOpenAI';

export function VideoCreator() {
  const [videoDuration, setVideoDuration] = useState([30]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoGenerated, setVideoGenerated] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');

  const enhanceDescription = useEnhanceVideoDescriptionMutation();

  const templates = [
    { id: 'promo', name: 'Product Promo', description: 'Perfect for product launches', icon: '🚀', platform: 'YouTube' },
    { id: 'social', name: 'Social Media', description: 'Square format for Instagram', icon: '📱', platform: 'Instagram' },
    { id: 'youtube', name: 'YouTube Intro', description: 'Widescreen HD format', icon: '📹', platform: 'YouTube' },
    { id: 'story', name: 'Story/Reel', description: 'Vertical format for stories', icon: '📲', platform: 'Instagram' },
    { id: 'testimonial', name: 'Testimonial', description: 'Customer review format', icon: '⭐', platform: 'YouTube' },
    { id: 'event', name: 'Event Promo', description: 'Promote upcoming events', icon: '🎉', platform: 'Facebook' },
  ];

  const handleEnhanceDescription = () => {
    if (!videoDescription.trim()) {
      toast.error('Please enter a description first');
      return;
    }

    const template = templates.find(t => t.id === selectedTemplate);

    enhanceDescription.mutate(
      {
        description: videoDescription,
        targetPlatform: template?.platform,
      },
      {
        onSuccess: (data) => {
          setVideoDescription(data.enhancedDescription);
          toast.success('Description enhanced with AI!');
        },
        onError: (error) => {
          toast.error(error.message || 'Failed to enhance description');
        },
      }
    );
  };

  const handleGenerateVideo = () => {
    if (!selectedTemplate) {
      toast.error('Please select a template first');
      return;
    }
    if (!videoTitle.trim()) {
      toast.error('Please enter a video title');
      return;
    }
    if (!videoDescription.trim()) {
      toast.error('Please enter a video description');
      return;
    }

    setIsGenerating(true);
    toast.info('Generating your video...');

    // Simulate video generation
    setTimeout(() => {
      setIsGenerating(false);
      setVideoGenerated(true);
      toast.success('Video generated successfully!');
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Create Video</h2>
        <p className="text-slate-600 mt-1">Generate professional promotional videos in minutes</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video Configuration */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Video Details</CardTitle>
            <CardDescription>Configure your video content and style</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Template Selection */}
            <div className="space-y-3">
              <Label>Choose Template *</Label>
              <div className="grid sm:grid-cols-2 gap-3">
                {templates.map((template) => (
                  <Card
                    key={template.id}
                    className={`cursor-pointer transition-all ${
                      selectedTemplate === template.id
                        ? 'border-blue-600 border-2 bg-blue-50'
                        : 'hover:border-blue-400 border-2 border-transparent'
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <CardHeader className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{template.icon}</div>
                        <div className="flex-1">
                          <CardTitle className="text-base">{template.name}</CardTitle>
                          <CardDescription className="text-xs">{template.description}</CardDescription>
                        </div>
                        {selectedTemplate === template.id && (
                          <Badge className="bg-blue-600">Selected</Badge>
                        )}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>

            {/* Video Title */}
            <div className="space-y-2">
              <Label htmlFor="video-title">Video Title *</Label>
              <Input
                id="video-title"
                placeholder="Enter video title..."
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
              />
            </div>

            {/* Video Description */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="video-description">Description *</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleEnhanceDescription}
                  disabled={enhanceDescription.isPending || !videoDescription.trim()}
                >
                  {enhanceDescription.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600 mr-2" />
                      Enhancing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="size-4 mr-2" />
                      AI Enhance
                    </>
                  )}
                </Button>
              </div>
              <Textarea
                id="video-description"
                placeholder="Describe what your video should showcase..."
                className="min-h-[100px] resize-none"
                value={videoDescription}
                onChange={(e) => setVideoDescription(e.target.value)}
              />
              <p className="text-xs text-slate-500">
                Use AI to enhance your description for better engagement
              </p>
            </div>

            {/* Video Format */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="aspect-ratio">Aspect Ratio</Label>
                <Select defaultValue="16:9">
                  <SelectTrigger id="aspect-ratio">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                    <SelectItem value="1:1">1:1 (Square)</SelectItem>
                    <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                    <SelectItem value="4:5">4:5 (Social)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="resolution">Resolution</Label>
                <Select defaultValue="1080p">
                  <SelectTrigger id="resolution">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4k">4K (3840 × 2160)</SelectItem>
                    <SelectItem value="1080p">1080p (1920 × 1080)</SelectItem>
                    <SelectItem value="720p">720p (1280 × 720)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Duration Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Video Duration</Label>
                <Badge variant="secondary">{videoDuration[0]} seconds</Badge>
              </div>
              <Slider
                value={videoDuration}
                onValueChange={setVideoDuration}
                max={120}
                min={15}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>15s</span>
                <span>60s</span>
                <span>120s</span>
              </div>
            </div>

            {/* Music Selection */}
            <div className="space-y-2">
              <Label htmlFor="background-music">Background Music</Label>
              <Select defaultValue="upbeat">
                <SelectTrigger id="background-music">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Music</SelectItem>
                  <SelectItem value="upbeat">Upbeat & Energetic</SelectItem>
                  <SelectItem value="calm">Calm & Professional</SelectItem>
                  <SelectItem value="corporate">Corporate & Modern</SelectItem>
                  <SelectItem value="inspiring">Inspiring & Motivational</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Upload Media */}
            <div className="space-y-2">
              <Label>Upload Media (Optional)</Label>
              <div className="border-2 border-dashed rounded-lg p-6">
                <label htmlFor="media-upload" className="cursor-pointer flex flex-col items-center gap-2">
                  <Upload className="size-12 text-slate-400" />
                  <div className="text-center">
                    <p className="text-sm font-medium text-slate-700">Upload images or video clips</p>
                    <p className="text-xs text-slate-500">PNG, JPG, MP4 up to 50MB</p>
                  </div>
                  <input id="media-upload" type="file" accept="image/*,video/*" multiple className="hidden" />
                  <Button variant="outline" size="sm" type="button">
                    <Upload className="size-4 mr-2" />
                    Choose Files
                  </Button>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview & Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>Your video will appear here</CardDescription>
            </CardHeader>
            <CardContent>
              {videoGenerated ? (
                <div className="space-y-4">
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Play className="size-16 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full">
                      <Play className="size-4 mr-2" />
                      Play Video
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="size-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-slate-400">
                    <Video className="size-16 mx-auto mb-2" />
                    <p className="text-sm">Generate your video to preview</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage</CardTitle>
              <CardDescription>Monthly video quota</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Videos Used</span>
                  <span className="font-medium">3 / 5</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }} />
                </div>
                <p className="text-xs text-slate-500 text-center mt-2">2 videos remaining this month</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Generate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                className="w-full"
                onClick={handleGenerateVideo}
                disabled={isGenerating || !selectedTemplate || !videoTitle.trim() || !videoDescription.trim()}
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="size-4 mr-2" />
                    Generate Video
                  </>
                )}
              </Button>
              {!selectedTemplate && (
                <p className="text-xs text-center text-red-600">Please select a template</p>
              )}
              <Button variant="outline" className="w-full">
                Save as Draft
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
