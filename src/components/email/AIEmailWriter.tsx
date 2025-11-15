import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Sparkles, Copy, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useImproveEmailContentMutation } from "@/hooks/useOpenAI";

interface AIEmailWriterProps {
	onUseTemplate?: (subject: string, body: string) => void;
}

export function AIEmailWriter({ onUseTemplate }: AIEmailWriterProps) {
	const improveEmail = useImproveEmailContentMutation();

	const [formData, setFormData] = useState({
		emailType: "cold_outreach",
		tone: "professional",
		targetAudience: "",
		goal: "",
		productDescription: "",
		cta: "",
	});
	const [generatedEmail, setGeneratedEmail] = useState({
		subject: "",
		body: "",
	});

	const handleGenerate = async () => {
		// Validate required fields
		if (!formData.targetAudience || !formData.goal || !formData.productDescription) {
			toast.error("Please fill in target audience, goal, and product description");
			return;
		}

		// Build initial email based on form data
		const initialSubject = `${formData.goal} - Special Opportunity for ${formData.targetAudience}`;
		const initialBody = `Hi {{first_name}},

I hope this email finds you well. I'm reaching out because I believe ${formData.productDescription} could be a great fit for ${formData.targetAudience}.

Our solution helps businesses like yours achieve ${formData.goal} with ease. We've helped hundreds of companies transform their operations and see real results.

${formData.cta || "I'd love to discuss how we can help you achieve your goals."}

Would you be interested in a quick 15-minute call to discuss how we can help?

Best regards,
{{from_name}}
{{business_name}}`;

		// Use OpenAI to improve the email
		improveEmail.mutate(
			{
				subject: initialSubject,
				body: initialBody,
				tone: formData.tone,
				emailType: formData.emailType,
			},
			{
				onSuccess: (data) => {
					setGeneratedEmail({
						subject: data.improvedSubject,
						body: data.improvedBody,
					});
					toast.success("Email generated successfully with AI!");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to generate email");
				},
			}
		);
	};

	const handleCopyToClipboard = () => {
		navigator.clipboard.writeText(`Subject: ${generatedEmail.subject}\n\n${generatedEmail.body}`);
		toast.success("Copied to clipboard!");
	};

	const handleRegenerate = () => {
		handleGenerate();
	};

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Sparkles className="size-5 text-purple-500" />
						AI Email Writer
					</CardTitle>
					<CardDescription>
						Let AI craft professional emails for you in seconds
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					{/* Input Form */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="emailType">Email Type</Label>
							<Select
								value={formData.emailType}
								onValueChange={(value) => setFormData({ ...formData, emailType: value })}
							>
								<SelectTrigger>
									<SelectValue placeholder="Select email type" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="cold_outreach">Cold Outreach</SelectItem>
									<SelectItem value="follow_up">Follow-Up</SelectItem>
									<SelectItem value="promotional">Promotional Email</SelectItem>
									<SelectItem value="partnership">Partnership Pitch</SelectItem>
									<SelectItem value="introduction">Business Introduction</SelectItem>
									<SelectItem value="testimonial_request">Testimonial Request</SelectItem>
									<SelectItem value="offer_announcement">Offer Announcement</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Label htmlFor="tone">Tone</Label>
							<Select
								value={formData.tone}
								onValueChange={(value) => setFormData({ ...formData, tone: value })}
							>
								<SelectTrigger>
									<SelectValue placeholder="Select tone" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="professional">Professional</SelectItem>
									<SelectItem value="friendly">Friendly</SelectItem>
									<SelectItem value="persuasive">Persuasive</SelectItem>
									<SelectItem value="corporate">Corporate</SelectItem>
									<SelectItem value="casual">Casual</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="space-y-2">
						<Label htmlFor="targetAudience">Target Audience</Label>
						<Input
							id="targetAudience"
							value={formData.targetAudience}
							onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
							placeholder="e.g., UK universities, small businesses, church leaders"
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="goal">Desired Goal</Label>
						<Input
							id="goal"
							value={formData.goal}
							onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
							placeholder="e.g., Schedule a demo, Get them to sign up, Partner with us"
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="productDescription">Product/Service Description</Label>
						<Textarea
							id="productDescription"
							value={formData.productDescription}
							onChange={(e) => setFormData({ ...formData, productDescription: e.target.value })}
							placeholder="Briefly describe what you're offering..."
							rows={3}
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="cta">Call-to-Action</Label>
						<Input
							id="cta"
							value={formData.cta}
							onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
							placeholder="e.g., Book a free consultation, Get 20% off"
						/>
					</div>

					<Button onClick={handleGenerate} disabled={improveEmail.isPending} className="w-full">
						{improveEmail.isPending ? (
							<>
								<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
								Generating...
							</>
						) : (
							<>
								<Sparkles className="size-4 mr-2" />
								Generate Email with AI
							</>
						)}
					</Button>
				</CardContent>
			</Card>

			{/* Generated Email Preview */}
			{generatedEmail.subject && (
				<Card>
					<CardHeader>
						<div className="flex items-center justify-between">
							<CardTitle>Generated Email</CardTitle>
							<div className="flex gap-2">
								<Button variant="outline" size="sm" onClick={handleRegenerate}>
									<RefreshCw className="size-4 mr-2" />
									Regenerate
								</Button>
								<Button variant="outline" size="sm" onClick={handleCopyToClipboard}>
									<Copy className="size-4 mr-2" />
									Copy
								</Button>
								{onUseTemplate && (
									<Button size="sm" onClick={() => onUseTemplate(generatedEmail.subject, generatedEmail.body)}>
										Use This Template
									</Button>
								)}
							</div>
						</div>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="space-y-2">
							<Label>Subject Line</Label>
							<div className="p-3 bg-slate-50 rounded-lg border">
								<p className="font-medium">{generatedEmail.subject}</p>
							</div>
						</div>

						<div className="space-y-2">
							<Label>Email Body</Label>
							<div className="p-4 bg-slate-50 rounded-lg border whitespace-pre-wrap">
								{generatedEmail.body}
							</div>
						</div>

						<div className="text-xs text-slate-500 p-3 bg-blue-50 rounded border border-blue-200">
							<strong>Note:</strong> Dynamic fields like {`{{first_name}}`}, {`{{business_name}}`}, and{" "}
							{`{{from_name}}`} will be automatically replaced when sending.
						</div>
					</CardContent>
				</Card>
			)}
		</div>
	);
}
