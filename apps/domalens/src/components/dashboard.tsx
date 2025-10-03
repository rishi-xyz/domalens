"use client"

import { useState, useEffect } from "react"
import { useChat } from '@ai-sdk/react'
import { Card } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Badge } from "@/src/components/ui/badge"
import { useToast } from "./ui/toast-provider"
import { GL } from "./gl"
import {
    TrendingUp,
    Search,
    Settings,
    Filter,
    Download,
    BarChart3,
    Briefcase,
    Cpu,
    Bot,
    ArrowUp,
    MessageCircle,
    Send,
    X,
    User,
    ChevronRight,
    RefreshCw,
    Calendar,
    Clock,
} from "lucide-react"
import { Leva } from "leva"
import { useTokenizedDomains } from "../hooks/useTokenizedDomains"

interface CRMDashboardProps {
  userId?: string;
}

export function CRMDashboard({ userId }: CRMDashboardProps) {
    // Left sidebar is now always visible and non-collapsible
    const [isChatOpen, setIsChatOpen] = useState(false)
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { messages, sendMessage } = useChat()
    const { showToast } = useToast()
    
    // Domain subscription state
    const [subscribedDomains, setSubscribedDomains] = useState<Array<{
        id: string;
        domain: string;
        status: string;
        subscribedAt: string;
    }>>([])
    const [newDomain, setNewDomain] = useState('')
    const [isSubscribing, setIsSubscribing] = useState(false)
    
    // Domain search state
    const [searchTerm, setSearchTerm] = useState('')
    const [searchResults, setSearchResults] = useState<Array<{
        name: string;
        expiresAt: string;
        tokenizedAt: string;
    }>>([])
    const [isSearching, setIsSearching] = useState(false)
    const [showSearchDropdown, setShowSearchDropdown] = useState(false)
    const [selectedDomain, setSelectedDomain] = useState<{
        name: string;
        expiresAt: string;
        tokenizedAt: string;
    } | null>(null)
    
    // Use the custom hook for tokenized domains
    const { tokenizedNames, isLoading: isLoadingNames, fetchTokenizedNames } = useTokenizedDomains()

    // Fetch tokenized names on component mount
    useEffect(() => {
        fetchTokenizedNames();
    }, [fetchTokenizedNames]);

    // Fetch existing subscriptions on component mount
    const fetchSubscriptions = async () => {
        try {
            const response = await fetch(`/api/subscriptions?userId=${userId || 'default'}`);
            if (response.ok) {
                const data = await response.json();
                const formattedSubscriptions = data.subscriptions.map((sub: any) => ({
                    id: sub.subscriptionId,
                    domain: sub.domain,
                    status: 'active',
                    subscribedAt: new Date(sub.createdAt).toISOString().split('T')[0]
                }));
                setSubscribedDomains(formattedSubscriptions);
            } else {
                const errorData = await response.json();
                showToast({
                    title: "Failed to Load Subscriptions",
                    description: errorData.error || 'Could not load your subscriptions',
                    variant: "destructive"
                });
            }
        } catch (error) {
            console.error('Error fetching subscriptions:', error);
            showToast({
                title: "Connection Error",
                description: "Database connection failed. Please try again later.",
                variant: "destructive"
            });
        }
    };

    useEffect(() => {
        fetchSubscriptions();
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (showSearchDropdown) {
                const target = event.target as Element;
                if (!target.closest('.search-dropdown-container')) {
                    setShowSearchDropdown(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showSearchDropdown]);

    // Handle domain subscription
    const handleSubscribeDomain = async (domain: string) => {
        if (subscribedDomains.length >= 5) {
            showToast({
                title: "Subscription Limit Reached",
                description: "Maximum 5 domain subscriptions allowed",
                variant: "destructive"
            })
            return
        }
        
        if (subscribedDomains.some(d => d.domain === domain)) {
            showToast({
                title: "Already Subscribed",
                description: "You are already subscribed to this domain",
                variant: "destructive"
            })
            return
        }

        setIsSubscribing(true)
        try {
            // Call the new subscriptions API
            const response = await fetch('/api/subscriptions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ domain }),
            })
            
            if (response.ok) {
                const result = await response.json()
                
                setSubscribedDomains(prev => [...prev, {
                    id: result.subscription.subscriptionId,
                    domain,
                    status: 'active',
                    subscribedAt: new Date().toISOString().split('T')[0]
                }])
                setNewDomain('')
                setSelectedDomain(null)
                // Show success message
                showToast({
                    title: "Subscription Successful",
                    description: `Successfully subscribed to ${domain}!`,
                    variant: "success"
                })
            } else {
                const errorData = await response.json()
                showToast({
                    title: "Subscription Failed",
                    description: errorData.error || 'Failed to subscribe domain',
                    variant: "destructive"
                })
            }
        } catch (error) {
            console.error('Subscription error:', error)
            showToast({
                title: "Connection Error",
                description: "Database connection failed. Please try again later.",
                variant: "destructive"
            })
        } finally {
            setIsSubscribing(false)
        }
    }

    // Handle domain search
    const handleSearchDomains = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!searchTerm.trim()) return

        setIsSearching(true)
        setShowSearchDropdown(true)
        
        try {
            const response = await fetch(`/api/search-domains?name=${encodeURIComponent(searchTerm)}&take=10`)
            const data = await response.json()
            
            if (response.ok) {
                setSearchResults(data.domains || [])
            } else {
                console.error('Error searching domains:', data.error)
                setSearchResults([])
            }
        } catch (error) {
            console.error('Error searching domains:', error)
            setSearchResults([])
        } finally {
            setIsSearching(false)
        }
    }



    return (
        <div className="h-screen relative overflow-hidden">
            <GL hovering={true} />
            <Leva hidden />


            <div className="relative z-10 p-6 h-screen overflow-y-auto scrollbar-hide">
                <div className="space-y-6">
                    <Card className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/20 border border-primary/30">
                                    <Cpu className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-foreground font-sentient">Domain Management Dashboard</h2>
                                </div>
                            </div>
                            {userId && (
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs">
                                        <User className="w-3 h-3 mr-1" />
                                        {userId}
                                    </Badge>
                                </div>
                            )}
                        </div>
                    </Card>

                    <div className="grid grid-cols-12 gap-6 mb-6">
                        {/* Domain Management Forms */}
                        <Card className="col-span-12 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6 relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Domain Management</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Search className="w-4 h-4" />
                                    <span>Search & Subscribe</span>
                                </div>
                            </div>
                            
                            {/* Search Form */}
                            <div className="mb-6">
                                <h4 className="text-sm font-medium text-foreground/80 mb-2">Search Domains</h4>
                                <form onSubmit={handleSearchDomains} className="relative search-dropdown-container z-10">
                                <div className="flex gap-3">
                                        <div className="flex-1 relative">
                                    <Input
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                placeholder="Enter domain name to search (e.g., example.com)"
                                                className="w-full bg-white/10 border border-white/20 rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-white/20"
                                                disabled={isSearching}
                                            />
                                            {/* Search Results Dropdown */}
                                            {showSearchDropdown && (
                                                <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl z-[9999] max-h-60 overflow-y-auto search-dropdown-container">
                                                    {isSearching ? (
                                                        <div className="p-4 text-center text-muted-foreground">
                                                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
                                                            Searching domains...
                                                        </div>
                                                    ) : searchResults.length > 0 ? (
                                                        <div className="py-2">
                                                            {searchResults.map((domain, index) => {
                                                                const tokenizedDate = new Date(domain.tokenizedAt);
                                                                const expiresDate = new Date(domain.expiresAt);
                                                                const isExpired = expiresDate < new Date();
                                                                const daysUntilExpiry = Math.ceil((expiresDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                                                                
                                                                return (
                                                                    <div
                                                                        key={index}
                                                                        className="flex items-center justify-between p-3 hover:bg-white/20 transition-colors cursor-pointer"
                                                                        onClick={() => {
                                                                            setSelectedDomain(domain);
                                                                            setSearchTerm('');
                                                                            setShowSearchDropdown(false);
                                                                        }}
                                                                    >
                                                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                                                            <div className={`w-2 h-2 rounded-full ${isExpired ? 'bg-red-400' : daysUntilExpiry < 30 ? 'bg-yellow-400' : 'bg-green-400'}`} />
                                                                            <div className="flex-1 min-w-0">
                                                                                <p className="text-foreground font-medium text-sm truncate">{domain.name}</p>
                                                                                <p className="text-muted-foreground text-xs">
                                                                                    Tokenized: {tokenizedDate.toLocaleDateString()}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                        <div className="text-right">
                                                                            <Badge 
                                                                                variant={isExpired ? "destructive" : daysUntilExpiry < 30 ? "secondary" : "default"}
                                                                                className="text-xs"
                                                                            >
                                                                                {isExpired ? 'Expired' : daysUntilExpiry < 30 ? 'Expiring Soon' : 'Active'}
                                                                            </Badge>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : (
                                                        <div className="p-4 text-center text-muted-foreground">
                                                            <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                                            No domains found
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    <Button
                                            type="submit"
                                            disabled={!searchTerm.trim() || isSearching}
                                        className="bg-primary hover:bg-primary/80 text-primary-foreground border-0 px-6"
                                    >
                                            {isSearching ? 'Searching...' : 'Search'}
                                    </Button>
                                </div>
                                </form>
                            </div>

                            {/* Domain Information Display - Only show when domain is selected */}
                            {selectedDomain && (
                                <div className="animate-in slide-in-from-top-2 duration-300">
                                    <h4 className="text-sm font-medium text-foreground/80 mb-2">Domain Information</h4>
                                    <div className="bg-white/5 border border-white/20 rounded-xl p-4">
                                        <div className="flex items-start gap-4">
                                            {/* Subscribe Button */}
                                            <Button
                                                onClick={() => handleSubscribeDomain(selectedDomain.name)}
                                                disabled={isSubscribing || subscribedDomains.length >= 5 || subscribedDomains.some(d => d.domain === selectedDomain.name)}
                                                className="bg-primary hover:bg-primary/80 text-primary-foreground border-0 px-4 py-2 h-auto"
                                            >
                                                {isSubscribing ? 'Subscribing...' : 
                                                 subscribedDomains.some(d => d.domain === selectedDomain.name) ? 'Already Subscribed' : 'Subscribe'}
                                            </Button>
                                            
                                            {/* Domain Details */}
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-3 h-3 rounded-full ${
                                                            new Date(selectedDomain.expiresAt) < new Date() ? 'bg-red-400' : 
                                                            Math.ceil((new Date(selectedDomain.expiresAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) < 30 ? 'bg-yellow-400' : 'bg-green-400'
                                                        }`} />
                                                        <h5 className="text-lg font-semibold text-foreground">{selectedDomain.name}</h5>
                                                        <Badge 
                                                            variant={
                                                                new Date(selectedDomain.expiresAt) < new Date() ? "destructive" : 
                                                                Math.ceil((new Date(selectedDomain.expiresAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) < 30 ? "secondary" : "default"
                                                            }
                                                            className="text-xs"
                                                        >
                                                            {new Date(selectedDomain.expiresAt) < new Date() ? 'Expired' : 
                                                             Math.ceil((new Date(selectedDomain.expiresAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) < 30 ? 'Expiring Soon' : 'Active'}
                                                        </Badge>
                                                    </div>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => setSelectedDomain(null)}
                                                        className="text-muted-foreground hover:text-foreground hover:bg-white/10"
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                                
                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                        <div>
                                                            <p className="text-muted-foreground mb-1">Tokenized Date</p>
                                                            <p className="text-foreground font-medium">
                                                                {new Date(selectedDomain.tokenizedAt).toLocaleDateString()}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                        <div>
                                                            <p className="text-muted-foreground mb-1">Expiration Date</p>
                                                            <p className="text-foreground font-medium">
                                                                {new Date(selectedDomain.expiresAt).toLocaleDateString()}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Clock className="h-4 w-4 text-muted-foreground" />
                                                        <div>
                                                            <p className="text-muted-foreground mb-1">Days Remaining</p>
                                                            <p className={`font-medium ${
                                                                new Date(selectedDomain.expiresAt) < new Date() ? 'text-red-400' : 
                                                                Math.ceil((new Date(selectedDomain.expiresAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) < 30 ? 'text-yellow-400' : 'text-foreground'
                                                            }`}>
                                                                {new Date(selectedDomain.expiresAt) < new Date() ? 'Expired' : 
                                                                 `${Math.ceil((new Date(selectedDomain.expiresAt).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left`}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                                                        <div>
                                                            <p className="text-muted-foreground mb-1">Status</p>
                                                            <p className="text-foreground font-medium">
                                                                {subscribedDomains.some(d => d.domain === selectedDomain.name) ? 'Subscribed' : 'Available'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </Card>


                    </div>

                    <div className="grid grid-cols-12 gap-6">
                        {/* Subscribed Domains */}
                        <Card className="col-span-12 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Subscribed Domains</h3>
                                <Badge className="bg-primary/20 text-primary border-primary/30">
                                    {subscribedDomains.length} active
                                </Badge>
                            </div>
                            <div className="space-y-3">
                                {subscribedDomains.length === 0 ? (
                                    <div className="text-center text-muted-foreground py-8">
                                        <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                        <p>No domains subscribed yet</p>
                                        <p className="text-sm">Add your first domain above</p>
                                            </div>
                                ) : (
                                    subscribedDomains.map((domain) => (
                                        <div
                                            key={domain.id}
                                            className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-border/20 hover:bg-white/10 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-green-400" />
                                                <div>
                                                    <p className="text-foreground font-medium text-sm">{domain.domain}</p>
                                                    <p className="text-muted-foreground text-xs">Subscribed {domain.subscribedAt}</p>
                                                </div>
                                            </div>
                                            <Badge className="bg-green-500/20 text-green-400 border-green-400/30 text-xs">
                                                {domain.status}
                                            </Badge>
                                        </div>
                                    ))
                                )}
                            </div>
                        </Card>

                        <Card className="col-span-12 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Tokenized Domains</h3>
                                <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    className="text-muted-foreground hover:bg-white/10"
                                    onClick={fetchTokenizedNames}
                                    disabled={isLoadingNames}
                                >
                                    <RefreshCw className={`mr-2 h-4 w-4 ${isLoadingNames ? 'animate-spin' : ''}`} />
                                    Refresh
                                </Button>
                            </div>
                            <div className="rounded-xl border border-border/30 overflow-hidden">
                                <div className="grid grid-cols-5 gap-0 bg-white/5 px-4 py-2 text-muted-foreground text-sm">
                                    <div>Domain</div>
                                    <div>Tokenized</div>
                                    <div>Expires</div>
                                    <div>Status</div>
                                    <div>Action</div>
                                </div>
                                <div className="divide-y divide-border/30">
                                    {isLoadingNames ? (
                                        <div className="px-4 py-8 text-center text-muted-foreground">
                                            Loading tokenized domains...
                                        </div>
                                    ) : tokenizedNames.length > 0 ? (
                                        tokenizedNames.slice(0, 10).map((domain, idx) => {
                                            const tokenizedDate = new Date(domain.tokenizedAt);
                                            const expiresDate = new Date(domain.expiresAt);
                                            const isExpired = expiresDate < new Date();
                                            const daysUntilExpiry = Math.ceil((expiresDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                                            
                                            return (
                                                <div key={idx} className="grid grid-cols-5 gap-0 px-4 py-3 text-foreground">
                                                    <div className="font-medium">{domain.name}</div>
                                                    <div className="text-muted-foreground">
                                                        {tokenizedDate.toLocaleDateString()}
                                                    </div>
                                                    <div className={`${isExpired ? 'text-red-400' : daysUntilExpiry < 30 ? 'text-yellow-400' : 'text-muted-foreground'}`}>
                                                        {isExpired ? 'Expired' : `${daysUntilExpiry}d left`}
                                                    </div>
                                                    <div>
                                                        <Badge 
                                                            variant={isExpired ? "destructive" : daysUntilExpiry < 30 ? "secondary" : "default"}
                                                            className="text-xs"
                                                        >
                                                            {isExpired ? 'Expired' : daysUntilExpiry < 30 ? 'Expiring Soon' : 'Active'}
                                                        </Badge>
                                                    </div>
                                                    <div>
                                                        <Button
                                                            onClick={() => {
                                                                // Check if domain is already subscribed
                                                                const isAlreadySubscribed = subscribedDomains.some(sub => sub.domain === domain.name);
                                                                if (!isAlreadySubscribed) {
                                                                    // Add to subscribed domains
                                                                    const newSubscription = {
                                                                        id: Date.now().toString(),
                                                                        domain: domain.name,
                                                                        status: "active" as const,
                                                                        subscribedAt: new Date().toISOString().split('T')[0]
                                                                    };
                                                                    setSubscribedDomains(prev => [...prev, newSubscription]);
                                                                }
                                                            }}
                                                            disabled={subscribedDomains.some(sub => sub.domain === domain.name)}
                                                            className="bg-primary hover:bg-primary/80 text-primary-foreground border-0 px-4 py-2 h-auto text-sm"
                                                        >
                                                            {subscribedDomains.some(sub => sub.domain === domain.name) ? 'Already Subscribed' : 'Subscribe'}
                                                        </Button>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    ) : (
                                        <div className="px-4 py-8 text-center text-muted-foreground">
                                            No tokenized domains found
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>



                    </div>
                </div>
            </div>

            {/* AI Chat Button - Bottom Right */}
            <Button
                onClick={() => setIsChatOpen(true)}
                className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-primary-foreground border-0 rounded-2xl px-6 py-4 h-auto shadow-2xl hover:shadow-primary/25 transition-all duration-300 ease-out hover:scale-105"
            >
                <Bot className="h-6 w-6 mr-2" />
                <span className="font-semibold text-lg">AI</span>
            </Button>

            {/* AI Chat Modal */}
            {isChatOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsChatOpen(false)} />
                    <Card className="relative w-full max-w-2xl h-[600px] backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl flex flex-col">
                        {/* Chat Header */}
                        <div className="flex items-center justify-between p-6 border-b border-border/20">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/20 border border-primary/30">
                                    <Bot className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-foreground">AI Assistant</h3>
                                    <p className="text-muted-foreground text-sm">Ask me anything about domains</p>
                                </div>
                            </div>
                            <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => setIsChatOpen(false)}
                                className="text-muted-foreground hover:bg-white/10 hover:text-foreground"
                            >
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Chat Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.length === 0 ? (
                                <div className="text-center text-muted-foreground">
                                    <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Start a conversation with the AI assistant</p>
                                    <p className="text-sm mt-2">Ask about domain valuations, market trends, or portfolio insights</p>
                                </div>
                            ) : (
                                messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        {message.role === 'assistant' && (
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                                                <Bot className="h-4 w-4 text-primary" />
                                            </div>
                                        )}
                                        <div
                                            className={`max-w-[80%] p-4 rounded-2xl ${
                                                message.role === 'user'
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-white/10 border border-white/20 text-foreground'
                                            }`}
                                        >
                                            <div className="whitespace-pre-wrap text-sm">
                                                {message.parts.map((part, i) => {
                                                    switch (part.type) {
                                                        case 'text':
                                                            return <div key={`${message.id}-${i}`}>{part.text}</div>;
                                                        default:
                                                            return null;
                                                    }
                                                })}
                                            </div>
                                        </div>
                                        {message.role === 'user' && (
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
                                                <User className="h-4 w-4 text-accent" />
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                            {isLoading && (
                                <div className="flex gap-3 justify-start">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                                        <Bot className="h-4 w-4 text-primary" />
                                    </div>
                                    <div className="bg-white/10 border border-white/20 text-foreground p-4 rounded-2xl">
                                        <div className="flex space-x-1">
                                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Chat Input */}
                        <div className="p-6 border-t border-border/20">
                            <form
                                onSubmit={async (e) => {
                                    e.preventDefault();
                                    if (input.trim() && !isLoading) {
                                        setIsLoading(true);
                                        try {
                                            await sendMessage({ text: input });
                                            setInput('');
                                        } finally {
                                            setIsLoading(false);
                                        }
                                    }
                                }}
                                className="flex gap-3"
                            >
                                <Input
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask about domains, valuations, or market trends..."
                                    className="flex-1 bg-white/10 border border-white/20 rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-white/20"
                                    disabled={isLoading}
                                />
                                <Button
                                    type="submit"
                                    size="icon"
                                    disabled={!input.trim() || isLoading}
                                    className="bg-primary hover:bg-primary/80 text-primary-foreground border-0"
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    )
}
