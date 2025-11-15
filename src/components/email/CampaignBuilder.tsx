import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Plus, Send, Clock, Pause, CheckCircle } from "lucide-react";
import {
	EmailCampaignORM,
	EmailCampaignStatus,
	EmailCampaignType,
	type EmailCampaignModel,
} from "@/components/data/orm/orm_email_campaign";
import { toast } from "sonner";

interface CampaignBuilderProps {
	businessId: string;
}

export function CampaignBuilder({ businessId }: CampaignBuilderProps) {
	const [showCreateCampaign, setShowCreateCampaign] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		type: EmailCampaignType.OneTime,
		from_name: "",
		from_email: "",
		reply_to: "",
	});

	const { data: campaigns = [], refetch } = useQuery({
		queryKey: ["email-campaigns", businessId],
		queryFn: async () => {
			const orm = EmailCampaignORM.getInstance();
			return await orm.getEmailCampaignByBusinessId(businessId);
		},
	});

	const handleCreateCampaign = async () => {
		try {
			const orm = EmailCampaignORM.getInstance();
			await orm.insertEmailCampaign([
				{
					business_id: businessId,
					name: formData.name,
					type: formData.type,
					status: EmailCampaignStatus.Draft,
					from_name: formData.from_name,
					from_email: formData.from_email,
					reply_to: formData.reply_to || null,
				} as any,
			]);

			toast.success("Campaign created successfully!");
			setShowCreateCampaign(false);
			setFormData({
				name: "",
				type: EmailCampaignType.OneTime,
				from_name: "",
				from_email: "",
				reply_to: "",
			});
			refetch();
		} catch (error) {
			console.error("Error creating campaign:", error);
			toast.error("Failed to create campaign");
		}
	};

	const getStatusBadge = (status: EmailCampaignStatus) => {
		switch (status) {
			case EmailCampaignStatus.Draft:
				return <Badge variant="secondary">Draft</Badge>;
			case EmailCampaignStatus.Scheduled:
				return <Badge className="bg-blue-500">Scheduled</Badge>;
			case EmailCampaignStatus.Active:
				return <Badge className="bg-green-500">Active</Badge>;
			case EmailCampaignStatus.Paused:
				return <Badge variant="outline">Paused</Badge>;
			case EmailCampaignStatus.Completed:
				return <Badge>Completed</Badge>;
			default:
				return <Badge variant="outline">Unknown</Badge>;
		}
	};

	const getTypeBadge = (type: EmailCampaignType) => {
		switch (type) {
			case EmailCampaignType.OneTime:
				return <Badge variant="outline">One-Time Broadcast</Badge>;
			case EmailCampaignType.DripSequence:
				return <Badge variant="outline">Drip Sequence</Badge>;
			default:
				return <Badge variant="outline">Unknown</Badge>;
		}
	};

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<div className="flex items-center justify-between">
						<div>
							<CardTitle>Email Campaigns</CardTitle>
							<CardDescription>Create and manage your email campaigns</CardDescription>
						</div>
						<Dialog open={showCreateCampaign} onOpenChange={setShowCreateCampaign}>
							<DialogTrigger asChild>
								<Button>
									<Plus className="size-4 mr-2" />
									New Campaign
								</Button>
							</DialogTrigger>
							<DialogContent className="max-w-2xl">
								<DialogHeader>
									<DialogTitle>Create Email Campaign</DialogTitle>
									<DialogDescription>
										Set up a new email campaign for your business
									</DialogDescription>
								</DialogHeader>
								<div className="space-y-4">
									<div className="space-y-2">
										<Label htmlFor="campaign_name">Campaign Name *</Label>
										<Input
											id="campaign_name"
											value={formData.name}
											onChange={(e) => setFormData({ ...formData, name: e.target.value })}
											placeholder="Summer Product Launch"
											required
										/>
									</div>

									<div className="space-y-2">
										<Label htmlFor="campaign_type">Campaign Type *</Label>
										<Select
											value={formData.type.toString()}
											onValueChange={(value) =>
												setFormData({ ...formData, type: parseInt(value) as EmailCampaignType })
											}
										>
											<SelectTrigger>
												<SelectValue placeholder="Select campaign type" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value={EmailCampaignType.OneTime.toString()}>
													One-Time Broadcast
												</SelectItem>
												<SelectItem value={EmailCampaignType.DripSequence.toString()}>
													Drip Sequence
												</SelectItem>
											</SelectContent>
										</Select>
										<p className="text-xs text-slate-500">
											One-time sends immediately, drip sends over multiple days
										</p>
									</div>

									<div className="grid grid-cols-2 gap-4">
										<div className="space-y-2">
											<Label htmlFor="from_name">From Name *</Label>
											<Input
												id="from_name"
												value={formData.from_name}
												onChange={(e) => setFormData({ ...formData, from_name: e.target.value })}
												placeholder="Your Company"
												required
											/>
										</div>
										<div className="space-y-2">
											<Label htmlFor="from_email">From Email *</Label>
											<Input
												id="from_email"
												type="email"
												value={formData.from_email}
												onChange={(e) => setFormData({ ...formData, from_email: e.target.value })}
												placeholder="hello@company.com"
												required
											/>
										</div>
									</div>

									<div className="space-y-2">
										<Label htmlFor="reply_to">Reply-To Email (optional)</Label>
										<Input
											id="reply_to"
											type="email"
											value={formData.reply_to}
											onChange={(e) => setFormData({ ...formData, reply_to: e.target.value })}
											placeholder="support@company.com"
										/>
									</div>

									<div className="flex justify-end gap-2">
										<Button variant="outline" onClick={() => setShowCreateCampaign(false)}>
											Cancel
										</Button>
										<Button
											onClick={handleCreateCampaign}
											disabled={!formData.name || !formData.from_name || !formData.from_email}
										>
											Create Campaign
										</Button>
									</div>
								</div>
							</DialogContent>
						</Dialog>
					</div>
				</CardHeader>
				<CardContent>
					{campaigns.length === 0 ? (
						<div className="text-center py-12">
							<Send className="size-12 mx-auto text-slate-300 mb-4" />
							<h3 className="text-lg font-semibold mb-2">No campaigns yet</h3>
							<p className="text-slate-600 mb-4">
								Create your first campaign to start sending emails
							</p>
							<Button onClick={() => setShowCreateCampaign(true)}>
								<Plus className="size-4 mr-2" />
								Create Your First Campaign
							</Button>
						</div>
					) : (
						<div className="space-y-4">
							{campaigns.map((campaign) => (
								<Card key={campaign.id}>
									<CardHeader>
										<div className="flex items-start justify-between">
											<div className="flex-1">
												<div className="flex items-center gap-2 mb-2">
													<CardTitle className="text-lg">{campaign.name}</CardTitle>
													{getStatusBadge(campaign.status)}
													{getTypeBadge(campaign.type)}
												</div>
												<CardDescription>
													From: {campaign.from_name} ({campaign.from_email})
												</CardDescription>
											</div>
										</div>
									</CardHeader>
									<CardContent>
										<div className="flex items-center gap-2">
											<Button variant="outline" size="sm">
												<Clock className="size-4 mr-2" />
												Schedule
											</Button>
											<Button variant="outline" size="sm">
												<Pause className="size-4 mr-2" />
												Pause
											</Button>
											<Button variant="outline" size="sm">
												<CheckCircle className="size-4 mr-2" />
												View Results
											</Button>
										</div>
									</CardContent>
								</Card>
							))}
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
