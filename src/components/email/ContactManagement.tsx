import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Upload, Search, Mail, Tag } from "lucide-react";
import { EmailContactORM, EmailContactSubscriptionStatus, type EmailContactModel } from "@/components/data/orm/orm_email_contact";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";

interface ContactManagementProps {
	businessId: string;
}

export function ContactManagement({ businessId }: ContactManagementProps) {
	const [showAddContact, setShowAddContact] = useState(false);
	const [searchQuery, setSearchQuery] = useState("");
	const [formData, setFormData] = useState({
		first_name: "",
		last_name: "",
		email: "",
		company_name: "",
		phone: "",
		tags: "",
		notes: "",
	});

	const { data: contacts = [], refetch } = useQuery({
		queryKey: ["email-contacts", businessId],
		queryFn: async () => {
			const orm = EmailContactORM.getInstance();
			return await orm.getEmailContactByBusinessId(businessId);
		},
	});

	const handleAddContact = async () => {
		try {
			const orm = EmailContactORM.getInstance();
			const tagsArray = formData.tags
				.split(",")
				.map((tag) => tag.trim())
				.filter((tag) => tag.length > 0);

			await orm.insertEmailContact([
				{
					business_id: businessId,
					first_name: formData.first_name,
					last_name: formData.last_name || null,
					email: formData.email,
					company_name: formData.company_name || null,
					phone: formData.phone || null,
					tags: tagsArray.length > 0 ? tagsArray : null,
					notes: formData.notes || null,
					subscription_status: EmailContactSubscriptionStatus.Subscribed,
					unsubscribe_token: crypto.randomUUID(),
				} as any,
			]);

			toast.success("Contact added successfully!");
			setShowAddContact(false);
			setFormData({
				first_name: "",
				last_name: "",
				email: "",
				company_name: "",
				phone: "",
				tags: "",
				notes: "",
			});
			refetch();
		} catch (error) {
			console.error("Error adding contact:", error);
			toast.error("Failed to add contact");
		}
	};

	const filteredContacts = contacts.filter(
		(contact) =>
			contact.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			contact.last_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
			contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
			contact.company_name?.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const getStatusBadge = (status: EmailContactSubscriptionStatus) => {
		switch (status) {
			case EmailContactSubscriptionStatus.Subscribed:
				return <Badge className="bg-green-500">Subscribed</Badge>;
			case EmailContactSubscriptionStatus.Unsubscribed:
				return <Badge variant="secondary">Unsubscribed</Badge>;
			case EmailContactSubscriptionStatus.Bounced:
				return <Badge variant="destructive">Bounced</Badge>;
			case EmailContactSubscriptionStatus.Complained:
				return <Badge variant="destructive">Complained</Badge>;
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
							<CardTitle>Contact Management</CardTitle>
							<CardDescription>Manage your email contacts and subscribers</CardDescription>
						</div>
						<div className="flex gap-2">
							<Button variant="outline">
								<Upload className="size-4 mr-2" />
								Import CSV
							</Button>
							<Dialog open={showAddContact} onOpenChange={setShowAddContact}>
								<DialogTrigger asChild>
									<Button>
										<Plus className="size-4 mr-2" />
										Add Contact
									</Button>
								</DialogTrigger>
								<DialogContent className="max-w-2xl">
									<DialogHeader>
										<DialogTitle>Add New Contact</DialogTitle>
										<DialogDescription>Enter contact details to add them to your list</DialogDescription>
									</DialogHeader>
									<div className="space-y-4">
										<div className="grid grid-cols-2 gap-4">
											<div className="space-y-2">
												<Label htmlFor="first_name">First Name *</Label>
												<Input
													id="first_name"
													value={formData.first_name}
													onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
													placeholder="John"
													required
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor="last_name">Last Name</Label>
												<Input
													id="last_name"
													value={formData.last_name}
													onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
													placeholder="Doe"
												/>
											</div>
										</div>

										<div className="space-y-2">
											<Label htmlFor="email">Email *</Label>
											<Input
												id="email"
												type="email"
												value={formData.email}
												onChange={(e) => setFormData({ ...formData, email: e.target.value })}
												placeholder="john@example.com"
												required
											/>
										</div>

										<div className="grid grid-cols-2 gap-4">
											<div className="space-y-2">
												<Label htmlFor="company_name">Company</Label>
												<Input
													id="company_name"
													value={formData.company_name}
													onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
													placeholder="Acme Inc"
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor="phone">Phone</Label>
												<Input
													id="phone"
													value={formData.phone}
													onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
													placeholder="+1 (555) 123-4567"
												/>
											</div>
										</div>

										<div className="space-y-2">
											<Label htmlFor="tags">Tags (comma-separated)</Label>
											<Input
												id="tags"
												value={formData.tags}
												onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
												placeholder="customer, vip, uk"
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="notes">Notes</Label>
											<Textarea
												id="notes"
												value={formData.notes}
												onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
												placeholder="Additional notes about this contact..."
												rows={3}
											/>
										</div>

										<div className="flex justify-end gap-2">
											<Button variant="outline" onClick={() => setShowAddContact(false)}>
												Cancel
											</Button>
											<Button onClick={handleAddContact} disabled={!formData.first_name || !formData.email}>
												Add Contact
											</Button>
										</div>
									</div>
								</DialogContent>
							</Dialog>
						</div>
					</div>
				</CardHeader>
				<CardContent>
					{/* Search */}
					<div className="mb-4">
						<div className="relative">
							<Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
							<Input
								placeholder="Search contacts..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="pl-10"
							/>
						</div>
					</div>

					{/* Contacts Table */}
					{filteredContacts.length === 0 ? (
						<div className="text-center py-12">
							<Mail className="size-12 mx-auto text-slate-300 mb-4" />
							<h3 className="text-lg font-semibold mb-2">No contacts yet</h3>
							<p className="text-slate-600 mb-4">Get started by adding your first contact or importing a CSV</p>
							<Button onClick={() => setShowAddContact(true)}>
								<Plus className="size-4 mr-2" />
								Add Your First Contact
							</Button>
						</div>
					) : (
						<div className="border rounded-lg overflow-hidden">
							<Table>
								<TableHeader>
									<TableRow>
										<TableHead>Name</TableHead>
										<TableHead>Email</TableHead>
										<TableHead>Company</TableHead>
										<TableHead>Tags</TableHead>
										<TableHead>Status</TableHead>
										<TableHead className="text-right">Actions</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{filteredContacts.map((contact) => (
										<TableRow key={contact.id}>
											<TableCell className="font-medium">
												{contact.first_name} {contact.last_name}
											</TableCell>
											<TableCell>{contact.email}</TableCell>
											<TableCell>{contact.company_name || "-"}</TableCell>
											<TableCell>
												<div className="flex gap-1 flex-wrap">
													{contact.tags?.slice(0, 2).map((tag) => (
														<Badge key={tag} variant="outline" className="text-xs">
															<Tag className="size-3 mr-1" />
															{tag}
														</Badge>
													))}
													{contact.tags && contact.tags.length > 2 && (
														<Badge variant="outline" className="text-xs">
															+{contact.tags.length - 2}
														</Badge>
													)}
												</div>
											</TableCell>
											<TableCell>{getStatusBadge(contact.subscription_status)}</TableCell>
											<TableCell className="text-right">
												<Button variant="ghost" size="sm">
													Edit
												</Button>
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
