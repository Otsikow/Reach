import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Check, Rocket, Video, Share2, TrendingUp, Users, Zap, Star, Menu } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-amber-950">
      {/* Header/Navigation */}
      <header className="border-b border-amber-900/30 bg-zinc-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="size-6 sm:size-8 text-amber-400" />
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Reach
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <button onClick={() => handleNavClick('#features')} className="text-zinc-400 hover:text-amber-400 transition-colors">
              Features
            </button>
            <button onClick={() => handleNavClick('#pricing')} className="text-zinc-400 hover:text-amber-400 transition-colors">
              Pricing
            </button>
            <button onClick={() => handleNavClick('#testimonials')} className="text-zinc-400 hover:text-amber-400 transition-colors">
              Testimonials
            </button>
            <button onClick={() => handleNavClick('#faq')} className="text-zinc-400 hover:text-amber-400 transition-colors">
              FAQ
            </button>
            <Button variant="ghost" onClick={onLogin} className="text-amber-400 hover:bg-amber-950/50">
              Login
            </Button>
            <Button onClick={onGetStarted} className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-black font-semibold">Get Started</Button>
          </nav>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onLogin} className="hidden sm:flex">
              Login
            </Button>
            <Button size="sm" onClick={onGetStarted} className="hidden sm:flex">
              Sign Up
            </Button>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <button onClick={() => handleNavClick('#features')} className="text-left text-lg font-medium text-slate-600 hover:text-slate-900 transition-colors py-2">
                    Features
                  </button>
                  <button onClick={() => handleNavClick('#pricing')} className="text-left text-lg font-medium text-slate-600 hover:text-slate-900 transition-colors py-2">
                    Pricing
                  </button>
                  <button onClick={() => handleNavClick('#testimonials')} className="text-left text-lg font-medium text-slate-600 hover:text-slate-900 transition-colors py-2">
                    Testimonials
                  </button>
                  <button onClick={() => handleNavClick('#faq')} className="text-left text-lg font-medium text-slate-600 hover:text-slate-900 transition-colors py-2">
                    FAQ
                  </button>
                  <hr className="my-2" />
                  <Button variant="ghost" onClick={() => { setMobileMenuOpen(false); onLogin(); }} className="justify-start">
                    Login
                  </Button>
                  <Button onClick={() => { setMobileMenuOpen(false); onGetStarted(); }}>
                    Get Started
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-20 lg:py-24 text-center">
        <Badge className="mb-6 bg-gradient-to-r from-amber-950 to-yellow-950 text-amber-400 hover:bg-amber-900 text-xs sm:text-sm border-amber-900 px-4 py-1.5">
          🚀 Your All-in-One Business Promotion Platform
        </Badge>
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-zinc-100 mb-6 leading-tight">
          Promote Your Business
          <br />
          <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
            Effortlessly
          </span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-zinc-400 mb-10 max-w-3xl mx-auto px-4 leading-relaxed">
          Create stunning flyers, videos, and banners in minutes. Auto-post to <span className="font-semibold text-amber-400">Facebook, YouTube, Instagram</span>, and more.
          <span className="block mt-2 text-base sm:text-lg text-amber-500 font-medium">Join thousands of businesses growing their reach today.</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 mb-6">
          <Button size="lg" onClick={onGetStarted} className="text-base sm:text-lg px-8 sm:px-10 py-6 shadow-xl shadow-amber-900/50 hover:shadow-2xl transition-all bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-black font-semibold">
            Start Free Trial →
          </Button>
          <Button size="lg" variant="outline" className="text-base sm:text-lg px-8 sm:px-10 py-6 border-2 border-amber-900/30 hover:bg-amber-950/50 text-amber-400">
            <Video className="size-5 mr-2" />
            Watch Demo
          </Button>
        </div>
        <p className="text-sm text-zinc-500 mb-12">✓ No credit card required  ✓ 14-day free trial  ✓ Cancel anytime</p>

        {/* Social Proof */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-16 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="size-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white" />
              <div className="size-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white" />
              <div className="size-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white" />
            </div>
            <span className="font-medium">10,000+ active users</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-2 font-medium">4.9/5 rating</span>
          </div>
        </div>

        {/* Hero Image/Demo */}
        <div className="mt-8 rounded-2xl border-8 border-slate-200 shadow-2xl overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 max-w-5xl mx-auto">
          <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-blue-100/50 to-purple-100/50">
            <div className="text-slate-500 text-center p-8">
              <div className="size-20 sm:size-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Video className="size-12 sm:size-16 text-white" />
              </div>
              <p className="text-lg sm:text-xl font-semibold text-slate-700">See Reach in Action</p>
              <p className="text-sm sm:text-base text-slate-600 mt-2">Create, schedule, and track your campaigns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-700 border-purple-200">
              Powerful Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6">
              Everything You Need to Grow
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto px-4">
              Professional-grade tools designed to help you create stunning promotional content and reach millions across all major platforms
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Feature 1 */}
            <Card className="border-2 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="size-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="size-7 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Easy Content Creation</CardTitle>
                <CardDescription className="text-base">
                  Create flyers, videos, and banners with our intuitive drag-and-drop editor. No design skills required.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 2 */}
            <Card className="border-2 hover:border-purple-200 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="size-14 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Share2 className="size-7 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Auto-Post Everywhere</CardTitle>
                <CardDescription className="text-base">
                  Schedule and auto-post to Facebook, YouTube, Instagram, Twitter, and LinkedIn with one click.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="border-2 hover:border-green-200 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="size-14 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="size-7 text-green-600" />
                </div>
                <CardTitle className="text-xl">Personal Dashboard</CardTitle>
                <CardDescription className="text-base">
                  Track views, engagement, and performance metrics in real-time with beautiful analytics.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 4 */}
            <Card className="border-2 hover:border-orange-200 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="size-14 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Video className="size-7 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Video Templates</CardTitle>
                <CardDescription className="text-base">
                  Professional video templates optimized for every social media platform. Stand out instantly.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 5 */}
            <Card className="border-2 hover:border-pink-200 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="size-14 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="size-7 text-pink-600" />
                </div>
                <CardTitle className="text-xl">Email Campaigns</CardTitle>
                <CardDescription className="text-base">
                  Build email lists, create campaigns, and track performance with our powerful email marketing suite.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 6 */}
            <Card className="border-2 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <div className="size-14 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Rocket className="size-7 text-indigo-600" />
                </div>
                <CardTitle className="text-xl">Custom Branding</CardTitle>
                <CardDescription className="text-base">
                  Remove watermarks and add your own logo to all promotional materials. Make it truly yours.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg sm:text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already growing with Reach. Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-white text-blue-600 hover:bg-blue-50 text-base sm:text-lg px-8 sm:px-10 py-6 shadow-2xl"
            >
              Start Free Trial →
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onLogin}
              className="border-2 border-white text-white hover:bg-white/10 text-base sm:text-lg px-8 sm:px-10 py-6"
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-12 sm:py-20 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
              Flexible Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6">
              Simple, Transparent Pricing
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto px-4">
              Choose the perfect plan for your business. All plans include core features with no hidden fees.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Free</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">£0</span>
                  <span className="text-slate-600">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full" onClick={onGetStarted}>
                  Get Started
                </Button>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">3 flyers per month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">1 video per month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Watermarked assets</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-400">
                    <Check className="size-5 mt-0.5 flex-shrink-0" />
                    <span className="text-sm line-through">Social media auto-post</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-400">
                    <Check className="size-5 mt-0.5 flex-shrink-0" />
                    <span className="text-sm line-through">Custom branding</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="border-4 border-blue-600 shadow-2xl relative transform lg:scale-105">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1">
                ⭐ Most Popular
              </Badge>
              <CardHeader>
                <CardTitle className="text-2xl">Pro</CardTitle>
                <div className="mt-4">
                  <span className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">£9.99</span>
                  <span className="text-slate-600 text-lg">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg" onClick={onGetStarted}>
                  Start Free Trial →
                </Button>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Unlimited flyers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">5 videos per month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Auto-post to 3 platforms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Custom branding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">No watermarks</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Business Plan */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Business</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">£29.99</span>
                  <span className="text-slate-600">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full" onClick={onGetStarted}>
                  Contact Sales
                </Button>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Everything in Pro</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Unlimited videos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Priority support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Referral tracking dashboard</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">Team access (2 extra users)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <Badge className="mb-4 bg-yellow-100 text-yellow-700 border-yellow-200">
              Testimonials
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6">
              Loved by Business Owners
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto px-4">
              Real stories from real businesses who transformed their marketing with Reach
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-blue-600">SJ</span>
                  </div>
                  <div>
                    <CardTitle className="text-base">Sarah Johnson</CardTitle>
                    <p className="text-sm text-slate-600">Boutique Owner</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  "Reach has transformed how I market my boutique. Creating professional flyers takes minutes, not
                  hours!"
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="size-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-purple-600">MT</span>
                  </div>
                  <div>
                    <CardTitle className="text-base">Michael Torres</CardTitle>
                    <p className="text-sm text-slate-600">Fitness Coach</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  "The auto-post feature is a game changer. I schedule my content once and it goes everywhere
                  automatically."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="size-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-green-600">LP</span>
                  </div>
                  <div>
                    <CardTitle className="text-base">Lisa Patel</CardTitle>
                    <p className="text-sm text-slate-600">Restaurant Owner</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  "My social media engagement has tripled since using Reach. Best investment for my restaurant!"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 sm:py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-base sm:text-xl text-slate-600 px-4">Everything you need to know about Reach</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">
                What types of content can I create with Reach?
              </AccordionTrigger>
              <AccordionContent>
                You can create flyers, videos, banners, social media posts, and more. Our platform includes professional
                templates optimized for all major social media platforms including Facebook, Instagram, YouTube, Twitter,
                and LinkedIn.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">How does the auto-posting feature work?</AccordionTrigger>
              <AccordionContent>
                Connect your social media accounts once, then schedule your content to be automatically posted to
                multiple platforms at your chosen time. The Pro plan supports up to 3 platforms, and the Business plan
                supports unlimited platforms.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">Can I cancel my subscription at any time?</AccordionTrigger>
              <AccordionContent>
                Yes! You can cancel your subscription at any time from your account settings. There are no long-term
                contracts or cancellation fees. If you cancel, you'll retain access until the end of your current billing
                period.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">Do you offer a free trial?</AccordionTrigger>
              <AccordionContent>
                Yes! The Free plan is available forever with no credit card required. We also offer a 14-day free trial
                of the Pro plan so you can test all premium features before committing.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">What payment methods do you accept?</AccordionTrigger>
              <AccordionContent>
                We accept all major credit cards (Visa, Mastercard, American Express) through our secure payment partner
                Stripe. All transactions are encrypted and secure.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left">How does the referral system work?</AccordionTrigger>
              <AccordionContent>
                Every user gets a unique referral link. Share it with friends and colleagues, and earn rewards when they
                sign up. The Business plan includes a dedicated referral tracking dashboard to monitor your referral
                performance.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="size-6" />
                <span className="text-xl font-bold">Reach</span>
              </div>
              <p className="text-slate-400 text-sm">
                Your personal back office for business growth and promotion.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-white transition-colors">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <button onClick={onLogin} className="hover:text-white transition-colors text-left">
                    Login
                  </button>
                </li>
                <li>
                  <button onClick={onGetStarted} className="hover:text-white transition-colors text-left">
                    Register
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2025 Reach. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
