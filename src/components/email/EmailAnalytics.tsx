import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Mail, MousePointerClick, TrendingUp } from "lucide-react";

interface EmailAnalyticsProps {
	businessId: string;
}

export function EmailAnalytics({ businessId }: EmailAnalyticsProps) {
	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>Email Analytics</CardTitle>
					<CardDescription>Track your email campaign performance</CardDescription>
				</CardHeader>
				<CardContent>
					{/* Overview Stats */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
						<Card>
							<CardContent className="pt-6">
								<div className="flex items-center justify-between">
									<div>
										<div className="text-2xl font-bold">0</div>
										<p className="text-sm text-slate-600">Total Sent</p>
									</div>
									<Mail className="size-8 text-blue-500 opacity-50" />
								</div>
							</CardContent>
						</Card>
						<Card>
							<CardContent className="pt-6">
								<div className="flex items-center justify-between">
									<div>
										<div className="text-2xl font-bold">0%</div>
										<p className="text-sm text-slate-600">Open Rate</p>
									</div>
									<TrendingUp className="size-8 text-green-500 opacity-50" />
								</div>
							</CardContent>
						</Card>
						<Card>
							<CardContent className="pt-6">
								<div className="flex items-center justify-between">
									<div>
										<div className="text-2xl font-bold">0%</div>
										<p className="text-sm text-slate-600">Click Rate</p>
									</div>
									<MousePointerClick className="size-8 text-purple-500 opacity-50" />
								</div>
							</CardContent>
						</Card>
						<Card>
							<CardContent className="pt-6">
								<div className="flex items-center justify-between">
									<div>
										<div className="text-2xl font-bold">0</div>
										<p className="text-sm text-slate-600">Bounced</p>
									</div>
									<BarChart3 className="size-8 text-red-500 opacity-50" />
								</div>
							</CardContent>
						</Card>
					</div>

					{/* Empty State */}
					<div className="text-center py-12 border-t">
						<BarChart3 className="size-12 mx-auto text-slate-300 mb-4" />
						<h3 className="text-lg font-semibold mb-2">No analytics data yet</h3>
						<p className="text-slate-600">
							Send your first campaign to start seeing performance metrics
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
