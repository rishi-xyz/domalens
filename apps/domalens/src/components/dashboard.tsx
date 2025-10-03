"use client"

import { useState, useEffect } from "react"
import { useChat } from '@ai-sdk/react'
import { Card } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Badge } from "@/src/components/ui/badge"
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
    
    // Domain subscription state
    const [subscribedDomains, setSubscribedDomains] = useState([
        { id: 1, domain: "alpha.io", status: "active", subscribedAt: "2024-01-15" },
        { id: 2, domain: "quantum.dev", status: "active", subscribedAt: "2024-01-20" },
        { id: 3, domain: "brand.xyz", status: "active", subscribedAt: "2024-01-25" },
    ])
    const [newDomain, setNewDomain] = useState('')
    const [isSubscribing, setIsSubscribing] = useState(false)
    
    // Use the custom hook for tokenized domains
    const { tokenizedNames, isLoading: isLoadingNames, fetchTokenizedNames } = useTokenizedDomains()

    // Fetch tokenized names on component mount
    useEffect(() => {
        fetchTokenizedNames();
    }, [fetchTokenizedNames]);

    // Handle domain subscription
    const handleSubscribeDomain = async (domain: string) => {
        if (subscribedDomains.length >= 5) {
            alert('Maximum 5 domain subscriptions allowed')
            return
        }
        
        if (subscribedDomains.some(d => d.domain === domain)) {
            alert('Domain already subscribed')
            return
        }

        setIsSubscribing(true)
        try {
            // Call backend API
            const response = await fetch('message-send/api/v1', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ domain }),
            })
            
            if (response.ok) {
                const result = await response.json()
                const newId = result.id || Date.now() // Use returned ID or fallback
                
                setSubscribedDomains(prev => [...prev, {
                    id: newId,
                    domain,
                    status: 'active',
                    subscribedAt: new Date().toISOString().split('T')[0]
                }])
                setNewDomain('')
            } else {
                alert('Failed to subscribe domain')
            }
        } catch (error) {
            console.error('Subscription error:', error)
            alert('Error subscribing domain')
        } finally {
            setIsSubscribing(false)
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
                                    <h2 className="text-xl font-bold text-foreground font-sentient">Domains Subscription Dashboard</h2>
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
                        {/* Domain Subscription Form */}
                        <Card className="col-span-12 lg:col-span-8 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Subscribe to Domain</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <span>{subscribedDomains.length}/5</span>
                                    <span>domains</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <Input
                                        value={newDomain}
                                        onChange={(e) => setNewDomain(e.target.value)}
                                        placeholder="Enter domain name (e.g., example.com)"
                                        className="flex-1 bg-white/10 border border-white/20 rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-white/20"
                                        disabled={isSubscribing || subscribedDomains.length >= 5}
                                    />
                                    <Button
                                        onClick={() => handleSubscribeDomain(newDomain)}
                                        disabled={!newDomain.trim() || isSubscribing || subscribedDomains.length >= 5}
                                        className="bg-primary hover:bg-primary/80 text-primary-foreground border-0 px-6"
                                    >
                                        {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                                    </Button>
                                </div>
                                {subscribedDomains.length >= 5 && (
                                    <p className="text-yellow-400 text-sm">Maximum 5 domain subscriptions reached</p>
                                )}
                            </div>
                        </Card>

                        {/* Subscription Stats */}
                        <Card className="col-span-12 lg:col-span-4 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 mx-auto mb-4">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-1">{subscribedDomains.length}</h3>
                                <p className="text-muted-foreground text-sm mb-2">Subscribed Domains</p>
                                <p className="text-primary text-sm font-medium">Active monitoring</p>
                            </div>
                        </Card>

                    </div>

                    <div className="grid grid-cols-12 gap-6">
                        {/* Subscribed Domains */}
                        <Card className="col-span-12 lg:col-span-4 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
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

                        <Card className="col-span-12 lg:col-span-8 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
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
                                <div className="grid grid-cols-4 gap-0 bg-white/5 px-4 py-2 text-muted-foreground text-sm">
                                    <div>Domain</div>
                                    <div>Tokenized</div>
                                    <div>Expires</div>
                                    <div>Status</div>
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
                                                <div key={idx} className="grid grid-cols-4 gap-0 px-4 py-3 text-foreground">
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



                        <Card className="col-span-12 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Recent Activity</h3>
                                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div className="space-y-4">
                                {[
                                    { domain: "alpha.io", price: "$48,000", time: "2h ago", type: "sale", change: "+12.4%" },
                                    { domain: "brand.xyz", price: "$32,500", time: "6h ago", type: "sale", change: "+7.1%" },
                                    { domain: "quantum.dev", price: "$120,000", time: "1d ago", type: "sale", change: "+9.8%" },
                                    { domain: "meta.app", price: "$22,500", time: "2d ago", type: "sale", change: "+5.6%" },
                                    { domain: "crypto.eth", price: "$85,000", time: "3d ago", type: "sale", change: "+15.2%" },
                                ].map((ev, i) => (
                                    <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-border/20 hover:bg-white/10 transition-colors">
                                        <div className="mt-1 w-2 h-2 rounded-full bg-green-400" />
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="text-foreground text-sm font-semibold">{ev.domain}</p>
                                                <span className="text-green-400 text-xs font-medium">{ev.change}</span>
                                            </div>
                                            <p className="text-foreground text-sm">
                                                Sold for <span className="font-semibold">{ev.price}</span>
                                            </p>
                                            <p className="text-muted-foreground text-xs">{ev.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-border/20">
                                <Button variant="ghost" className="w-full text-muted-foreground hover:text-foreground hover:bg-white/10">
                                    View All Activity
                                    <ChevronRight className="ml-2 h-4 w-4" />
                                </Button>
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
