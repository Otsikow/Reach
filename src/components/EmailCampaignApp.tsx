import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	Mail,
	Users,
	FileText,
	Send,
	BarChart3,
	Settings,
	Plus,
	ArrowLeft,
} from "lucide-react";
import { ContactManagement } from "./email/ContactManagement";
import { TemplateManager } from "./email/TemplateManager";
import { CampaignBuilder } from "./email/CampaignBuilder";
import { EmailAnalytics } from "./email/EmailAnalytics";
import type { BusinessModel } from "@/components/data/orm/orm_business";

interface EmailCampaignAppProps {
	business: BusinessModel;
	onBack: () => void;
}

export function EmailCampaignApp({ business, onBack }: EmailCampaignAppProps) {
	const [activeTab, setActiveTab] = useState("dashboard");

	return (
		<div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-amber-950 p-3 sm:p-6">
			<div className="max-w-7xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						<Button variant="ghost" size="icon" onClick={onBack} className="text-amber-400 hover:text-amber-300 hover:bg-amber-950/50">
							<ArrowLeft className="size-5" />
						</Button>
						<Mail className="size-8 text-amber-400" />
						<div>
							<h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent">Email Campaigns</h1>
							<p className="text-sm text-zinc-400">{business.name}</p>
						</div>
					</div>
				</div>

				{/* Navigation Tabs */}
				<Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
					<TabsList className="grid grid-cols-2 sm:grid-cols-5 gap-1 sm:gap-2 bg-zinc-900/50 border border-amber-900/30">
						<TabsTrigger value="dashboard" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black">
							<BarChart3 className="size-4" />
							<span className="hidden sm:inline">Dashboard</span>
						</TabsTrigger>
						<TabsTrigger value="contacts" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black">
							<Users className="size-4" />
							<span className="hidden sm:inline">Contacts</span>
						</TabsTrigger>
						<TabsTrigger value="templates" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black">
							<FileText className="size-4" />
							<span className="hidden sm:inline">Templates</span>
						</TabsTrigger>
						<TabsTrigger value="campaigns" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black">
							<Send className="size-4" />
							<span className="hidden sm:inline">Campaigns</span>
						</TabsTrigger>
						<TabsTrigger value="analytics" className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-yellow-600 data-[state=active]:text-black">
							<Settings className="size-4" />
							<span className="hidden sm:inline">Analytics</span>
						</TabsTrigger>
					</TabsList>

					{/* Dashboard Tab */}
					<TabsContent value="dashboard" className="space-y-6">
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-amber-400">0</div>
											<p className="text-sm text-zinc-400">Total Contacts</p>
										</div>
										<Users className="size-8 text-amber-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-yellow-400">0</div>
											<p className="text-sm text-zinc-400">Active Campaigns</p>
										</div>
										<Send className="size-8 text-yellow-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-orange-400">0%</div>
											<p className="text-sm text-zinc-400">Open Rate</p>
										</div>
										<Mail className="size-8 text-orange-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
							<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
								<CardContent className="pt-6">
									<div className="flex items-center justify-between">
										<div>
											<div className="text-2xl font-bold text-amber-300">0</div>
											<p className="text-sm text-zinc-400">Emails Sent</p>
										</div>
										<BarChart3 className="size-8 text-amber-500 opacity-50" />
									</div>
								</CardContent>
							</Card>
						</div>

						{/* Quick Actions */}
						<Card className="bg-zinc-900/50 border-amber-900/30 backdrop-blur">
							<CardHeader>
								<CardTitle className="text-amber-100">Quick Actions</CardTitle>
								<CardDescription className="text-zinc-400">Get started with your email marketing</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
									<Button onClick={() => setActiveTab("contacts")} className="h-auto py-4 flex-col bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-black font-semibold">
										<Users className="size-6 mb-2" />
										<span>Add Contacts</span>
										<span className="text-xs opacity-90">Import or create new</span>
									</Button>
									<Button onClick={() => setActiveTab("templates")} className="h-auto py-4 flex-col bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-black font-semibold">
										<FileText className="size-6 mb-2" />
										<span>Create Template</span>
										<span className="text-xs opacity-90">Design email templates</span>
									</Button>
									<Button onClick={() => setActiveTab("campaigns")} className="h-auto py-4 flex-col bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-black font-semibold">
										<Send className="size-6 mb-2" />
										<span>New Campaign</span>
										<span className="text-xs opacity-90">Start email campaign</span>
									</Button>
								</div>
							</CardContent>
						</Card>
					</TabsContent>

					{/* Contacts Tab */}
					<TabsContent value="contacts">
						<ContactManagement businessId={business.id} />
					</TabsContent>

					{/* Templates Tab */}
					<TabsContent value="templates">
						<TemplateManager businessId={business.id} />
					</TabsContent>

					{/* Campaigns Tab */}
					<TabsContent value="campaigns">
						<CampaignBuilder businessId={business.id} />
					</TabsContent>

					{/* Analytics Tab */}
					<TabsContent value="analytics">
						<EmailAnalytics businessId={business.id} />
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);
}
