import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, LogOut, Plus, Mail, Share2, Zap, TrendingUp, Video, Users } from "lucide-react";
import { BusinessORM } from "@/components/data/orm/orm_business";
import { BusinessCreationForm } from "@/components/BusinessCreationForm";
import { EmailCampaignApp } from "@/components/EmailCampaignApp";
import { SocialMediaApp } from "@/components/SocialMediaApp";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "@/contexts/ThemeContext";
import { getThemeClasses } from "@/lib/theme-config";
import { clearAuth } from "@/sdk/core/auth";
import { toast } from "sonner";

export function ReachApp() {
	const { theme } = useTheme();
	const themeClasses = getThemeClasses(theme);

	const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null);
	const [showCreateBusiness, setShowCreateBusiness] = useState(false);
	const [showEmailCampaigns, setShowEmailCampaigns] = useState(false);
	const [showSocialMedia, setShowSocialMedia] = useState(false);

	const { data: businesses = [], refetch: refetchBusinesses } = useQuery({
		queryKey: ["businesses"],
		queryFn: async () => {
			const businessOrm = BusinessORM.getInstance();
			return await businessOrm.getAllBusiness();
		},
	});

	const handleLogout = async () => {
		await clearAuth();
		toast.success("Logged out successfully");
		window.location.reload();
	};

	const selectedBusiness = businesses.find((b) => b.id === selectedBusinessId);

	// Auto-select first business if none selected
	if (!selectedBusinessId && businesses.length > 0) {
		setSelectedBusinessId(businesses[0].id);
	}

	// Show email campaigns
	if (showEmailCampaigns && selectedBusiness) {
		return (
			<EmailCampaignApp
				business={selectedBusiness}
				onBack={() => setShowEmailCampaigns(false)}
			/>
		);
	}

	// Show social media
	if (showSocialMedia && selectedBusiness) {
		return (
			<SocialMediaApp
				business={selectedBusiness}
				onBack={() => setShowSocialMedia(false)}
			/>
		);
	}

	// Show business creation form
	if (showCreateBusiness) {
		return (
			<BusinessCreationForm
				onBack={() => setShowCreateBusiness(false)}
				onSuccess={(businessId) => {
					setSelectedBusinessId(businessId);
					setShowCreateBusiness(false);
					refetchBusinesses();
				}}
			/>
		);
	}

	return (
		<div className={`min-h-screen ${themeClasses.page} p-3 sm:p-6`}>
			<div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
				{/* Header */}
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
					<div className="flex items-center gap-2 sm:gap-3">
						<div className={`size-10 sm:size-12 ${themeClasses.gradient} rounded-xl flex items-center justify-center ${themeClasses.glow}`}>
							<Building2 className="size-6 sm:size-7 text-white" />
						</div>
						<div>
							<h1 className={themeClasses.h1}>
								Reach
							</h1>
							<p className={themeClasses.small}>
								Promote Your Business Effortlessly
							</p>
						</div>
					</div>
					<div className="flex items-center gap-2 w-full sm:w-auto">
						<ThemeToggle />
						<Button variant="outline" onClick={handleLogout} className="flex-1 sm:flex-none">
							<LogOut className="size-4 mr-2" />
							Logout
						</Button>
					</div>
				</div>

				{/* Business Selector */}
				{businesses.length > 0 && (
					<Card className="border-2 border-amber-900/30 shadow-lg bg-zinc-900/50 backdrop-blur">
						<CardContent className="p-4 sm:pt-6">
							<div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
								<div className="flex-1">
									<label className="text-sm font-semibold mb-2 block text-amber-100">Select Business</label>
									<Select value={selectedBusinessId || undefined} onValueChange={setSelectedBusinessId}>
										<SelectTrigger className="h-11">
											<SelectValue placeholder="Choose a business" />
										</SelectTrigger>
										<SelectContent>
											{businesses.map((business) => (
												<SelectItem key={business.id} value={business.id}>
													{business.name}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
								<Button
									onClick={() => setShowCreateBusiness(true)}
									className="sm:mt-6 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 shadow-lg text-black font-semibold"
								>
									<Plus className="size-4 mr-2" />
									<span className="hidden sm:inline">New Business</span>
									<span className="sm:hidden">New</span>
								</Button>
							</div>
						</CardContent>
					</Card>
				)}

				{/* No Businesses State */}
				{businesses.length === 0 && (
					<Card className="border-2 border-amber-900/30 shadow-xl text-center bg-zinc-900/50 backdrop-blur">
						<CardHeader className="pb-4">
							<div className="size-16 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-900/50">
								<Building2 className="size-8 text-black" />
							</div>
							<CardTitle className="text-2xl sm:text-3xl text-amber-100">Welcome to Reach</CardTitle>
							<CardDescription className="text-base text-zinc-400">
								Get started by creating your first business profile
							</CardDescription>
						</CardHeader>
						<CardContent>
							<Button
								onClick={() => setShowCreateBusiness(true)}
								size="lg"
								className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 shadow-lg px-8 text-black font-semibold"
							>
								<Plus className="size-5 mr-2" />
								Create Your First Business
							</Button>
						</CardContent>
					</Card>
				)}

				{/* Business Dashboard */}
				{selectedBusiness && (
					<>
						<Card className="border-2 border-amber-900/30 shadow-lg bg-zinc-900/50 backdrop-blur">
							<CardHeader className="pb-4">
								<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
									{selectedBusiness.logo_url ? (
										<img
											src={selectedBusiness.logo_url}
											alt={selectedBusiness.name}
											className="size-16 sm:size-20 rounded-xl object-contain border-2 border-amber-900/30 p-2 bg-zinc-800/50"
										/>
									) : (
										<div className="size-16 sm:size-20 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-xl flex items-center justify-center border-2 border-amber-900/30 shadow-lg shadow-amber-900/50">
											<Building2 className="size-8 sm:size-10 text-black" />
										</div>
									)}
									<div className="flex-1">
										<CardTitle className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
											{selectedBusiness.name}
										</CardTitle>
										<CardDescription className="text-base mt-1 text-zinc-400">Business Dashboard</CardDescription>
									</div>
								</div>
							</CardHeader>
							<CardContent className="space-y-6">
								{/* Stats Grid */}
								<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
									<Card className="border-2 border-amber-900/30 hover:shadow-md transition-shadow bg-zinc-800/50 backdrop-blur">
										<CardContent className="pt-4 sm:pt-6">
											<div className="text-2xl sm:text-3xl font-bold text-amber-400">0</div>
											<p className="text-xs sm:text-sm text-zinc-400 mt-1">Total Posts</p>
										</CardContent>
									</Card>
									<Card className="border-2 border-amber-900/30 hover:shadow-md transition-shadow bg-zinc-800/50 backdrop-blur">
										<CardContent className="pt-4 sm:pt-6">
											<div className="text-2xl sm:text-3xl font-bold text-yellow-400">0</div>
											<p className="text-xs sm:text-sm text-zinc-400 mt-1">Scheduled Posts</p>
										</CardContent>
									</Card>
									<Card className="border-2 border-amber-900/30 hover:shadow-md transition-shadow bg-zinc-800/50 backdrop-blur">
										<CardContent className="pt-4 sm:pt-6">
											<div className="text-2xl sm:text-3xl font-bold text-orange-400">0</div>
											<p className="text-xs sm:text-sm text-zinc-400 mt-1">Connected</p>
										</CardContent>
									</Card>
									<Card className="border-2 border-amber-900/30 hover:shadow-md transition-shadow bg-zinc-800/50 backdrop-blur">
										<CardContent className="pt-4 sm:pt-6">
											<div className="text-2xl sm:text-3xl font-bold text-amber-300">0</div>
											<p className="text-xs sm:text-sm text-zinc-400 mt-1">Website Clicks</p>
										</CardContent>
									</Card>
								</div>

								{/* Quick Actions */}
								<div>
									<h3 className="text-lg font-semibold mb-3 text-amber-100">Quick Actions</h3>
									<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
										<Button
											onClick={() => setShowEmailCampaigns(true)}
											className="h-auto py-4 flex-col gap-2 bg-gradient-to-br from-amber-600 via-yellow-600 to-amber-700 hover:from-amber-700 hover:to-yellow-700 shadow-lg text-black font-semibold"
										>
											<Mail className="size-6" />
											<span>Email Campaigns</span>
											<span className="text-xs opacity-90">Create & track emails</span>
										</Button>
										<Button
											onClick={() => setShowSocialMedia(true)}
											className="h-auto py-4 flex-col gap-2 bg-gradient-to-br from-amber-600 via-yellow-600 to-amber-700 hover:from-amber-700 hover:to-yellow-700 shadow-lg text-black font-semibold"
										>
											<Share2 className="size-6" />
											<span>Social Media</span>
											<span className="text-xs opacity-90">Schedule & post content</span>
										</Button>
										<Button variant="outline" className="h-auto py-4 flex-col gap-2 border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200">
											<Zap className="size-6 text-amber-400" />
											<span className="font-semibold">Create Content</span>
											<span className="text-xs text-zinc-400">Flyers, videos & more</span>
										</Button>
										<Button variant="outline" className="h-auto py-4 flex-col gap-2 border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200">
											<TrendingUp className="size-6 text-amber-400" />
											<span className="font-semibold">Analytics</span>
											<span className="text-xs text-zinc-400">Track performance</span>
										</Button>
										<Button variant="outline" className="h-auto py-4 flex-col gap-2 border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200">
											<Video className="size-6 text-amber-400" />
											<span className="font-semibold">Branding</span>
											<span className="text-xs text-zinc-400">Manage colors & logo</span>
										</Button>
										<Button variant="outline" className="h-auto py-4 flex-col gap-2 border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200">
											<Users className="size-6 text-amber-400" />
											<span className="font-semibold">Team Access</span>
											<span className="text-xs text-zinc-400">Invite team members</span>
										</Button>
									</div>
								</div>
							</CardContent>
						</Card>
					</>
				)}
			</div>
		</div>
	);
}
