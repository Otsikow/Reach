import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	Share2,
	Calendar,
	Image as ImageIcon,
	Video,
	BarChart3,
	ArrowLeft,
	Plus,
	Facebook,
	Instagram,
	Linkedin,
	Twitter,
} from "lucide-react";
import { SchedulePost } from "./SchedulePost";
import { VideoCreator } from "./VideoCreator";
import { ImageCreator } from "./ImageCreator";
import type { BusinessModel } from "@/components/data/orm/orm_business";

interface SocialMediaAppProps {
	business: BusinessModel;
	onBack: () => void;
}

export function SocialMediaApp({ business, onBack }: SocialMediaAppProps) {
	const [activeTab, setActiveTab] = useState("dashboard");

	return (
		<div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-amber-950 p-3 sm:p-6">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
					<div className="flex items-center gap-3">
						<Button
							variant="ghost"
							size="icon"
							onClick={onBack}
							className="text-amber-400 hover:text-amber-300 hover:bg-amber-950/50"
						>
							<ArrowLeft className="size-5" />
						</Button>
						<Share2 className="size-8 text-amber-400" />
						<div>
							<h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
								Social Media Hub
							</h1>
							<p className="text-sm text-zinc-400">{business.name}</p>
						</div>
					</div>

					{/* Platform Icons - Responsive Navbar */}
					<div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
						<div className="flex items-center gap-2 bg-zinc-900/50 rounded-lg p-2 border border-amber-900/30">
							<div className="flex items-center gap-1 px-2 py-1 rounded hover:bg-amber-950/30 transition-colors cursor-pointer">
								<Facebook className="size-5 text-blue-400" />
								<span className="text-xs text-zinc-300 hidden lg:inline">Facebook</span>
							</div>
							<div className="flex items-center gap-1 px-2 py-1 rounded hover:bg-amber-950/30 transition-colors cursor-pointer">
								<Instagram className="size-5 text-pink-400" />
								<span className="text-xs text-zinc-300 hidden lg:inline">Instagram</span>
							</div>
							<div className="flex items-center gap-1 px-2 py-1 rounded hover:bg-amber-950/30 transition-colors cursor-pointer">
								<Twitter className="size-5 text-sky-400" />
								<span className="text-xs text-zinc-300 hidden lg:inline">Twitter</span>
							</div>
							<div className="flex items-center gap-1 px-2 py-1 rounded hover:bg-amber-950/30 transition-colors cursor-pointer">
								<Linkedin className="size-5 text-blue-500" />
								<span className="text-xs text-zinc-300 hidden lg:inline">LinkedIn</span>
							</div>
						</div>
					</div>
				</div>

				{/* Navigation Tabs */}
				<Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
					<TabsList className="grid grid-cols-2 sm:grid-cols-5 gap-1 sm:gap-2 bg-zinc-900/50 border border-amber-900/30">
						<TabsTrigger
							value="dashboard"
							className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black"
						>
							<BarChart3 className="size-4" />
							<span className="hidden sm:inline">Dashboard</span>
						</TabsTrigger>
						<TabsTrigger
							value="schedule"
							className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black"
						>
							<Calendar className="size-4" />
							<span className="hidden sm:inline">Schedule</span>
						</TabsTrigger>
						<TabsTrigger
							value="content"
							className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black"
						>
							<ImageIcon className="size-4" />
							<span className="hidden sm:inline">Content</span>
						</TabsTrigger>
						<TabsTrigger
							value="video"
							className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black"
						>
							<Video className="size-4" />
							<span className="hidden sm:inline">Video</span>
						</TabsTrigger>
						<TabsTrigger
							value="analytics"
							className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black"
						>
							<Share2 className="size-4" />
							<span className="hidden sm:inline">Analytics</span>
						</TabsTrigger>
					</TabsList>

					{/* Dashboard Tab */}
					<TabsContent value="dashboard" className="space-y-6">
						{/* Stats Grid */}
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-amber-400">0</div>
											<p className="text-sm text-zinc-400">Total Posts</p>
										</div>
										<Share2 className="size-8 text-amber-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-yellow-400">0</div>
											<p className="text-sm text-zinc-400">Scheduled</p>
										</div>
										<Calendar className="size-8 text-yellow-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-orange-400">5</div>
											<p className="text-sm text-zinc-400">Platforms</p>
										</div>
										<Share2 className="size-8 text-orange-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-amber-300">0</div>
											<p className="text-sm text-zinc-400">Engagements</p>
										</div>
										<BarChart3 className="size-8 text-amber-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
						</div>

						{/* Connected Platforms */}
						<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
							<CardHeader>
								<CardTitle className="text-amber-100">Connected Platforms</CardTitle>
								<CardDescription className="text-zinc-400">
									Manage your social media connections
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
									<Button
										variant="outline"
										className="h-auto py-4 flex-col border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 hover:border-amber-600/50 text-zinc-200"
									>
										<Facebook className="size-6 mb-2 text-blue-400" />
										<span className="font-semibold">Facebook</span>
										<span className="text-xs text-zinc-400">Connect account</span>
									</Button>
									<Button
										variant="outline"
										className="h-auto py-4 flex-col border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 hover:border-amber-600/50 text-zinc-200"
									>
										<Instagram className="size-6 mb-2 text-pink-400" />
										<span className="font-semibold">Instagram</span>
										<span className="text-xs text-zinc-400">Connect account</span>
									</Button>
									<Button
										variant="outline"
										className="h-auto py-4 flex-col border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 hover:border-amber-600/50 text-zinc-200"
									>
										<Twitter className="size-6 mb-2 text-sky-400" />
										<span className="font-semibold">X (Twitter)</span>
										<span className="text-xs text-zinc-400">Connect account</span>
									</Button>
									<Button
										variant="outline"
										className="h-auto py-4 flex-col border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 hover:border-amber-600/50 text-zinc-200"
									>
										<Linkedin className="size-6 mb-2 text-blue-500" />
										<span className="font-semibold">LinkedIn</span>
										<span className="text-xs text-zinc-400">Connect account</span>
									</Button>
									<Button
										variant="outline"
										className="h-auto py-4 flex-col border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 hover:border-amber-600/50 text-zinc-200"
									>
										<Share2 className="size-6 mb-2 text-orange-400" />
										<span className="font-semibold">Reddit</span>
										<span className="text-xs text-zinc-400">Connect account</span>
									</Button>
									<Button
										variant="outline"
										className="h-auto py-4 flex-col border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 hover:border-amber-600/50 text-zinc-200"
									>
										<Plus className="size-6 mb-2 text-zinc-400" />
										<span className="font-semibold">Add More</span>
										<span className="text-xs text-zinc-400">Other platforms</span>
									</Button>
								</div>
							</CardContent>
						</Card>

						{/* Quick Actions */}
						<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
							<CardHeader>
								<CardTitle className="text-amber-100">Quick Actions</CardTitle>
								<CardDescription className="text-zinc-400">
									Create and manage your social content
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
									<Button
										onClick={() => setActiveTab("schedule")}
										className="h-auto py-4 flex-col gap-2 bg-gradient-to-br from-amber-600 via-yellow-600 to-amber-700 hover:from-amber-700 hover:to-yellow-700 shadow-lg text-black font-semibold"
									>
										<Calendar className="size-6" />
										<span>Schedule Post</span>
										<span className="text-xs opacity-90">Plan your content</span>
									</Button>
									<Button
										onClick={() => setActiveTab("content")}
										variant="outline"
										className="h-auto py-4 flex-col gap-2 border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200"
									>
										<ImageIcon className="size-6 text-amber-400" />
										<span>Create Images</span>
										<span className="text-xs text-zinc-400">Design graphics</span>
									</Button>
									<Button
										onClick={() => setActiveTab("video")}
										variant="outline"
										className="h-auto py-4 flex-col gap-2 border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200"
									>
										<Video className="size-6 text-amber-400" />
										<span>Create Video</span>
										<span className="text-xs text-zinc-400">Make videos</span>
									</Button>
									<Button
										onClick={() => setActiveTab("analytics")}
										variant="outline"
										className="h-auto py-4 flex-col gap-2 border-2 border-amber-900/30 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200"
									>
										<BarChart3 className="size-6 text-amber-400" />
										<span>Analytics</span>
										<span className="text-xs text-zinc-400">Track results</span>
									</Button>
								</div>
							</CardContent>
						</Card>
					</TabsContent>

					{/* Schedule Tab */}
					<TabsContent value="schedule">
						<div className="bg-white rounded-lg p-6">
							<SchedulePost />
						</div>
					</TabsContent>

					{/* Content Creation Tab */}
					<TabsContent value="content">
						<div className="bg-white rounded-lg p-6">
							<ImageCreator />
						</div>
					</TabsContent>

					{/* Video Tab */}
					<TabsContent value="video">
						<div className="bg-white rounded-lg p-6">
							<VideoCreator />
						</div>
					</TabsContent>

					{/* Analytics Tab */}
					<TabsContent value="analytics">
						<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
							<CardHeader>
								<CardTitle className="text-amber-100">Social Media Analytics</CardTitle>
								<CardDescription className="text-zinc-400">
									Track your performance across platforms
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="space-y-6">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<Card className="bg-zinc-800/50 border-amber-900/20">
											<CardHeader>
												<CardTitle className="text-sm text-zinc-300">Engagement Rate</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="text-3xl font-bold text-amber-400">0%</div>
												<p className="text-xs text-zinc-500 mt-1">Average across all platforms</p>
											</CardContent>
										</Card>
										<Card className="bg-zinc-800/50 border-amber-900/20">
											<CardHeader>
												<CardTitle className="text-sm text-zinc-300">Total Reach</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="text-3xl font-bold text-amber-400">0</div>
												<p className="text-xs text-zinc-500 mt-1">People reached this month</p>
											</CardContent>
										</Card>
										<Card className="bg-zinc-800/50 border-amber-900/20">
											<CardHeader>
												<CardTitle className="text-sm text-zinc-300">Best Performing</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="text-3xl font-bold text-amber-400">-</div>
												<p className="text-xs text-zinc-500 mt-1">Top platform</p>
											</CardContent>
										</Card>
										<Card className="bg-zinc-800/50 border-amber-900/20">
											<CardHeader>
												<CardTitle className="text-sm text-zinc-300">Total Followers</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="text-3xl font-bold text-amber-400">0</div>
												<p className="text-xs text-zinc-500 mt-1">Combined across platforms</p>
											</CardContent>
										</Card>
									</div>
								</div>
							</CardContent>
						</Card>
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);
}
