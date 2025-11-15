import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ImageIcon, Wand2, Download, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { useNanaBanana } from '@/hooks/useNanaBanana';

export function ImageCreator() {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '4:5'>('1:1');
  const [style, setStyle] = useState<'realistic' | 'artistic' | 'minimalist' | 'vibrant' | 'professional'>('professional');

  const { mutate: generateImage, isPending, data: generatedImage } = useNanaBanana();

  const handleGenerateImage = () => {
    if (!prompt.trim()) {
      toast.error('Please enter a description for your image');
      return;
    }

    generateImage(
      {
        prompt,
        aspectRatio,
        style,
      },
      {
        onSuccess: () => {
          toast.success('Image generated successfully!');
        },
        onError: (error) => {
          toast.error(error.message || 'Failed to generate image');
        },
      }
    );
  };

  const handleDownload = async () => {
    if (!generatedImage?.imageUrl) return;

    try {
      const response = await fetch(generatedImage.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `generated-image-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success('Image downloaded!');
    } catch (error) {
      toast.error('Failed to download image');
    }
  };

  const handleCopyUrl = () => {
    if (!generatedImage?.imageUrl) return;
    navigator.clipboard.writeText(generatedImage.imageUrl);
    toast.success('Image URL copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Create Image</h2>
        <p className="text-slate-600 mt-1">Generate stunning AI-powered images for social media</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Image Configuration */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Image Details</CardTitle>
            <CardDescription>Describe the image you want to create</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Image Description */}
            <div className="space-y-2">
              <Label htmlFor="image-prompt">Image Description *</Label>
              <Textarea
                id="image-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the image you want to create... (e.g., 'A professional office setting with modern furniture and natural lighting')"
                className="min-h-[120px] resize-none"
              />
              <p className="text-xs text-slate-500">
                Be specific and detailed for best results. Max 32,000 characters.
              </p>
            </div>

            {/* Style Selection */}
            <div className="space-y-2">
              <Label htmlFor="image-style">Image Style</Label>
              <Select value={style} onValueChange={(value) => setStyle(value as typeof style)}>
                <SelectTrigger id="image-style">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="realistic">Realistic</SelectItem>
                  <SelectItem value="artistic">Artistic</SelectItem>
                  <SelectItem value="minimalist">Minimalist</SelectItem>
                  <SelectItem value="vibrant">Vibrant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Aspect Ratio */}
            <div className="space-y-2">
              <Label htmlFor="aspect-ratio">Aspect Ratio</Label>
              <Select value={aspectRatio} onValueChange={(value) => setAspectRatio(value as typeof aspectRatio)}>
                <SelectTrigger id="aspect-ratio">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1:1">1:1 - Square (Instagram Post)</SelectItem>
                  <SelectItem value="16:9">16:9 - Landscape (YouTube)</SelectItem>
                  <SelectItem value="9:16">9:16 - Portrait (Stories)</SelectItem>
                  <SelectItem value="4:5">4:5 - Social (Instagram Feed)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-2">
              <Label>Quick Prompt Ideas</Label>
              <div className="flex flex-wrap gap-2">
                {[
                  'Product showcase on modern desk',
                  'Minimalist office interior',
                  'Team collaboration meeting',
                  'Creative workspace setup',
                  'Professional headshot background',
                ].map((quickPrompt) => (
                  <Badge
                    key={quickPrompt}
                    variant="outline"
                    className="cursor-pointer hover:bg-slate-100"
                    onClick={() => setPrompt(quickPrompt)}
                  >
                    {quickPrompt}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview & Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>Your generated image</CardDescription>
            </CardHeader>
            <CardContent>
              {generatedImage ? (
                <div className="space-y-4">
                  <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden">
                    <img
                      src={generatedImage.imageUrl}
                      alt="Generated"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full" onClick={handleDownload}>
                      <Download className="size-4 mr-2" />
                      Download Image
                    </Button>
                    <Button variant="outline" className="w-full" onClick={handleCopyUrl}>
                      <Copy className="size-4 mr-2" />
                      Copy URL
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-slate-400">
                    <ImageIcon className="size-16 mx-auto mb-2" />
                    <p className="text-sm">
                      {isPending ? 'Generating image...' : 'Generate an image to preview'}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage</CardTitle>
              <CardDescription>Monthly image quota</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Images Used</span>
                  <span className="font-medium">2 / 10</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '20%' }} />
                </div>
                <p className="text-xs text-slate-500 text-center mt-2">8 images remaining this month</p>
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
                onClick={handleGenerateImage}
                disabled={isPending || !prompt.trim()}
              >
                {isPending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="size-4 mr-2" />
                    Generate Image
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setPrompt('');
                  toast.info('Form cleared');
                }}
              >
                Clear Form
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
