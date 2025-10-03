"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GL } from "@/src/components/gl";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Card } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Search, ArrowRight, ExternalLink } from "lucide-react";
import { Leva } from "leva";

export default function DashboardAccess() {
  const [userId, setUserId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hovering, setHovering] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim()) return;

    setIsLoading(true);
    
    // Simulate API call to check if user exists
    // In a real app, you'd call your API here
    try {
      // For demo purposes, we'll redirect to the dashboard
      // In production, you'd validate the user ID first
      router.push(`/${userId}/dashboard`);
    } catch (error) {
      console.error("Error validating user:", error);
      // If user doesn't exist, redirect to external link
      window.open("https://t.me/your_bot_link/api/v1", "_blank");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetAccess = () => {
    window.open("https://t.me/your_bot_link/api/v1", "_blank");
  };

  return (
    <div className="flex flex-col h-svh justify-center items-center relative">
      <GL hovering={hovering} />
      <Leva hidden />

      <div className="text-center relative z-10 max-w-md w-full mx-4">
        <Card className="p-8 bg-background/80 backdrop-blur-sm border-border/50">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl font-sentient font-bold">
                Access Dashboard
              </h1>
              <p className="text-sm text-foreground/60 font-mono">
                Enter your user ID to access your personalized dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="userId" className="text-sm font-medium text-foreground/80">
                  User ID
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground/40 w-4 h-4" />
                  <Input
                    id="userId"
                    type="text"
                    placeholder="Enter your user ID"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="pl-10"
                    onMouseEnter={() => setHovering(true)}
                    onMouseLeave={() => setHovering(false)}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || !userId.trim()}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                {isLoading ? (
                  "Accessing..."
                ) : (
                  <>
                    Access Dashboard
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="pt-4 border-t border-border/30">
              <p className="text-xs text-foreground/50 mb-3">
                Don&apos;t have an account yet?
              </p>
              <Button
                variant="outline"
                onClick={handleGetAccess}
                className="w-full"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                <ExternalLink className="mr-2 w-4 h-4" />
                Get Access via Telegram
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-2 text-xs text-foreground/40">
              <Badge variant="secondary" className="text-xs">
                Beta
              </Badge>
              <span>•</span>
              <span>Secure & Private</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}