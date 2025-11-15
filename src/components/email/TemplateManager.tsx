import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, FileText, Sparkles } from "lucide-react";
import { EmailTemplateORM, type EmailTemplateModel } from "@/components/data/orm/orm_email_template";
import { AIEmailWriter } from "./AIEmailWriter";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

interface TemplateManagerProps {
	businessId: string;
}

export function TemplateManager({ businessId }: TemplateManagerProps) {
	const [showCreateTemplate, setShowCreateTemplate] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		subject: "",
		html_body: "",
	});

	const { data: templates = [], refetch } = useQuery({
		queryKey: ["email-templates", businessId],
		queryFn: async () => {
			const orm = EmailTemplateORM.getInstance();
			return await orm.getEmailTemplateByBusinessId(businessId);
		},
	});

	const handleCreateTemplate = async () => {
		try {
			const orm = EmailTemplateORM.getInstance();
			await orm.insertEmailTemplate([
				{
					business_id: businessId,
					name: formData.name,
					subject: formData.subject,
					html_body: formData.html_body,
				} as EmailTemplateModel,
			]);

			toast.success("Template created successfully!");
			setShowCreateTemplate(false);
			setFormData({ name: "", subject: "", html_body: "" });
			refetch();
		} catch (error) {
			console.error("Error creating template:", error);
			toast.error("Failed to create template");
		}
	};

	const handleUseAITemplate = (subject: string, body: string) => {
		setFormData({ ...formData, subject, html_body: body });
		setShowCreateTemplate(true);
	};

	return (
		<div className="space-y-6">
			<Tabs defaultValue="templates" className="space-y-6">
				<TabsList>
					<TabsTrigger value="templates">My Templates</TabsTrigger>
					<TabsTrigger value="ai-writer">
						<Sparkles className="size-4 mr-2" />
						AI Writer
					</TabsTrigger>
				</TabsList>

				<TabsContent value="templates">
					<Card>
						<CardHeader>
							<div className="flex items-center justify-between">
								<div>
									<CardTitle>Email Templates</CardTitle>
									<CardDescription>Create and manage reusable email templates</CardDescription>
								</div>
								<Dialog open={showCreateTemplate} onOpenChange={setShowCreateTemplate}>
									<DialogTrigger asChild>
										<Button>
											<Plus className="size-4 mr-2" />
											New Template
										</Button>
									</DialogTrigger>
									<DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
										<DialogHeader>
											<DialogTitle>Create Email Template</DialogTitle>
											<DialogDescription>
												Design a reusable email template with dynamic fields
											</DialogDescription>
										</DialogHeader>
										<div className="space-y-4">
											<div className="space-y-2">
												<Label htmlFor="template_name">Template Name *</Label>
												<Input
													id="template_name"
													value={formData.name}
													onChange={(e) => setFormData({ ...formData, name: e.target.value })}
													placeholder="Welcome Email"
													required
												/>
											</div>

											<div className="space-y-2">
												<Label htmlFor="subject">Subject Line *</Label>
												<Input
													id="subject"
													value={formData.subject}
													onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
													placeholder="Welcome to {{business_name}}!"
													required
												/>
												<p className="text-xs text-slate-500">
													Use dynamic fields: {`{{first_name}}, {{business_name}}, {{website}}`}
												</p>
											</div>

											<div className="space-y-2">
												<div className="flex items-center justify-between">
													<Label htmlFor="html_body">Email Body (HTML) *</Label>
													<Button variant="outline" size="sm">
														<Sparkles className="size-4 mr-2" />
														AI Improve
													</Button>
												</div>
												<Textarea
													id="html_body"
													value={formData.html_body}
													onChange={(e) => setFormData({ ...formData, html_body: e.target.value })}
													placeholder="<p>Hi {{first_name}},</p><p>Welcome to our platform...</p>"
													rows={12}
													className="font-mono text-sm"
													required
												/>
												<p className="text-xs text-slate-500">
													Write HTML or use simple text. Dynamic fields available.
												</p>
											</div>

											<div className="flex justify-end gap-2">
												<Button variant="outline" onClick={() => setShowCreateTemplate(false)}>
													Cancel
												</Button>
												<Button
													onClick={handleCreateTemplate}
													disabled={!formData.name || !formData.subject || !formData.html_body}
												>
													Create Template
												</Button>
											</div>
										</div>
									</DialogContent>
								</Dialog>
							</div>
						</CardHeader>
						<CardContent>
							{templates.length === 0 ? (
								<div className="text-center py-12">
									<FileText className="size-12 mx-auto text-slate-300 mb-4" />
									<h3 className="text-lg font-semibold mb-2">No templates yet</h3>
									<p className="text-slate-600 mb-4">
										Create your first email template to get started
									</p>
									<Button onClick={() => setShowCreateTemplate(true)}>
										<Plus className="size-4 mr-2" />
										Create Your First Template
									</Button>
								</div>
							) : (
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
									{templates.map((template: EmailTemplateModel) => (
										<Card key={template.id} className="hover:shadow-md transition-shadow">
											<CardHeader>
												<div className="flex items-start justify-between">
													<div className="flex-1">
														<CardTitle className="text-base">{template.name}</CardTitle>
														<CardDescription className="text-sm mt-1">
															{template.subject}
														</CardDescription>
													</div>
												</div>
											</CardHeader>
											<CardContent>
												<div className="flex gap-2">
													<Button variant="outline" size="sm" className="flex-1">
														Edit
													</Button>
													<Button variant="outline" size="sm" className="flex-1">
														Preview
													</Button>
													<Button variant="outline" size="sm">
														Duplicate
													</Button>
												</div>
											</CardContent>
										</Card>
									))}
								</div>
							)}
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="ai-writer">
					<AIEmailWriter onUseTemplate={handleUseAITemplate} />
				</TabsContent>
			</Tabs>
		</div>
	);
}
