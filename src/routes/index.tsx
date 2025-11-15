import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ReachApp } from "@/components/ReachApp";
import { AuthForm } from "@/components/AuthForm";
import { LandingPage } from "@/components/LandingPage";
import { useCreaoAuth } from "@/sdk/core/auth";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	const { isAuthenticated, isLoading } = useCreaoAuth();
	const [showAuth, setShowAuth] = useState(false);

	useEffect(() => {
		if (!isLoading && !isAuthenticated) {
			setShowAuth(false); // Show landing page by default
		} else if (isAuthenticated) {
			setShowAuth(false);
		}
	}, [isLoading, isAuthenticated]);

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
					<p className="mt-4 text-slate-600">Loading...</p>
				</div>
			</div>
		);
	}

	// If authenticated, show the Reach dashboard
	if (isAuthenticated) {
		return <ReachApp />;
	}

	// If showing auth form
	if (showAuth) {
		return <AuthForm onSuccess={() => setShowAuth(false)} />;
	}

	// Default: show landing page
	return <LandingPage onGetStarted={() => setShowAuth(true)} onLogin={() => setShowAuth(true)} />;
}
