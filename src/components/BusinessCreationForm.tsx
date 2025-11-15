import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Upload, Palette } from "lucide-react";
import { toast } from "sonner";
import { BusinessORM } from "@/components/data/orm/orm_business";
import { useFileUpload } from "@/hooks/use-file-upload";

interface BusinessCreationFormProps {
	onBack: () => void;
	onSuccess: (businessId: string) => void;
}

export function BusinessCreationForm({ onBack, onSuccess }: BusinessCreationFormProps) {
	const [formData, setFormData] = useState({
		name: "",
		website_url: "",
		contact_email: "",
		contact_phone: "",
		primary_color: "#3b82f6",
		secondary_color: "#8b5cf6",
	});

	const [logoFile, setLogoFile] = useState<File | null>(null);
	const [logoPreview, setLogoPreview] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const uploadMutation = useFileUpload();

	const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) {
			// Validate file size (5MB max)
			if (file.size > 5 * 1024 * 1024) {
				toast.error("Logo file must be less than 5MB");
				return;
			}

			// Validate file type
			if (!["image/png", "image/jpeg", "image/jpg", "image/svg+xml"].includes(file.type)) {
				toast.error("Logo must be PNG, JPG, or SVG format");
				return;
			}

			setLogoFile(file);

			// Create preview
			const reader = new FileReader();
			reader.onloadend = () => {
				setLogoPreview(reader.result as string);
			};
			reader.readAsDataURL(file);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);

		try {
			let logoUrl = "";

			// Upload logo if provided
			if (logoFile) {
				const uploadResult = await uploadMutation.mutateAsync({ file: logoFile });
				if (uploadResult.fileUrl) {
					logoUrl = uploadResult.fileUrl;
				} else {
					toast.error("Failed to upload logo");
					setIsSubmitting(false);
					return;
				}
			}

			// Create business record
			const businessOrm = BusinessORM.getInstance();
			const newBusinesses = await businessOrm.insertBusiness([
				{
					owner_id: "",
					name: formData.name,
					logo_url: logoUrl || null,
					primary_color: formData.primary_color || null,
					secondary_color: formData.secondary_color || null,
					contact_email: formData.contact_email || null,
					contact_phone: formData.contact_phone || null,
					website_url: formData.website_url || null,
				} as any,
			]);

			toast.success("Business created successfully!");
			onSuccess(newBusinesses[0].id);
		} catch (error) {
			console.error("Error creating business:", error);
			toast.error("Failed to create business. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-3 sm:p-6">
			<div className="max-w-4xl mx-auto">
				<Button variant="ghost" onClick={onBack} className="mb-4">
					<ArrowLeft className="size-4 mr-2" />
					Back
				</Button>

				<Card>
					<CardHeader>
						<CardTitle className="text-2xl sm:text-3xl">Create Your Business</CardTitle>
						<CardDescription>Set up your business profile and branding</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-6">
							{/* Basic Information */}
							<div className="space-y-4">
								<h3 className="text-lg font-semibold">Basic Information</h3>

								<div className="space-y-2">
									<Label htmlFor="name">Business Name *</Label>
									<Input
										id="name"
										value={formData.name}
										onChange={(e) => setFormData({ ...formData, name: e.target.value })}
										placeholder="Acme Corporation"
										required
									/>
								</div>
							</div>

							{/* Logo Upload */}
							<div className="space-y-4">
								<h3 className="text-lg font-semibold flex items-center gap-2">
									<Upload className="size-5" />
									Business Logo
								</h3>

								<div className="space-y-2">
									<Label htmlFor="logo">Upload Logo (PNG, JPG, SVG - Max 5MB)</Label>
									<Input
										id="logo"
										type="file"
										accept="image/png,image/jpeg,image/jpg,image/svg+xml"
										onChange={handleLogoChange}
									/>
								</div>

								{logoPreview && (
									<div className="mt-4">
										<Label>Logo Preview</Label>
										<div className="mt-2 p-4 border rounded-lg bg-white flex justify-center">
											<img src={logoPreview} alt="Logo preview" className="max-h-32 object-contain" />
										</div>
									</div>
								)}
							</div>

							{/* Branding Colors */}
							<div className="space-y-4">
								<h3 className="text-lg font-semibold flex items-center gap-2">
									<Palette className="size-5" />
									Brand Colors
								</h3>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<div className="space-y-2">
										<Label htmlFor="primary_color">Primary Brand Color</Label>
										<div className="flex gap-2">
											<Input
												id="primary_color"
												type="color"
												value={formData.primary_color}
												onChange={(e) => setFormData({ ...formData, primary_color: e.target.value })}
												className="w-20 h-10"
											/>
											<Input type="text" value={formData.primary_color} readOnly className="flex-1" />
										</div>
									</div>

									<div className="space-y-2">
										<Label htmlFor="secondary_color">Accent Color</Label>
										<div className="flex gap-2">
											<Input
												id="secondary_color"
												type="color"
												value={formData.secondary_color}
												onChange={(e) => setFormData({ ...formData, secondary_color: e.target.value })}
												className="w-20 h-10"
											/>
											<Input type="text" value={formData.secondary_color} readOnly className="flex-1" />
										</div>
									</div>
								</div>

								{/* Color Preview */}
								<div className="p-4 border rounded-lg space-y-2">
									<Label>Color Preview</Label>
									<div className="flex gap-2">
										<div
											className="flex-1 h-16 rounded-lg border"
											style={{ backgroundColor: formData.primary_color }}
										/>
										<div
											className="flex-1 h-16 rounded-lg border"
											style={{ backgroundColor: formData.secondary_color }}
										/>
									</div>
								</div>
							</div>

							{/* Contact Information */}
							<div className="space-y-4">
								<h3 className="text-lg font-semibold">Contact Information</h3>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<div className="space-y-2">
										<Label htmlFor="contact_email">Email</Label>
										<Input
											id="contact_email"
											type="email"
											value={formData.contact_email}
											onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
											placeholder="contact@business.com"
										/>
									</div>

									<div className="space-y-2">
										<Label htmlFor="contact_phone">Phone</Label>
										<Input
											id="contact_phone"
											value={formData.contact_phone}
											onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
											placeholder="+1 (555) 123-4567"
										/>
									</div>
								</div>

								<div className="space-y-2">
									<Label htmlFor="website_url">Website URL</Label>
									<Input
										id="website_url"
										value={formData.website_url}
										onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
										placeholder="https://www.business.com"
									/>
								</div>
							</div>

							{/* Submit Button */}
							<div className="flex gap-3 pt-4">
								<Button type="button" variant="outline" onClick={onBack} className="flex-1">
									Cancel
								</Button>
								<Button type="submit" disabled={isSubmitting} className="flex-1" style={{ backgroundColor: formData.primary_color }}>
									{isSubmitting ? "Creating..." : "Create Business"}
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
