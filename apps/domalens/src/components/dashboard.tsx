"use client"

import { useState } from "react"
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
    Crown,
    LogOut,
    HelpCircle,
    ChevronRight,
} from "lucide-react"
import {
    Home,
    Star,
    Sparkles,
    LineChart,
    Cpu,
    Bot,
    Banknote,
    Droplet,
    Gavel,
    ShoppingCart,
    ArrowUp,
    Layers,
    User,
    Sliders,
    Key,
    MessageCircle,
    Send,
    X,
} from "lucide-react"
import { Leva } from "leva"

export function CRMDashboard() {
    // Left sidebar is now always visible and non-collapsible
    const [isChatOpen, setIsChatOpen] = useState(false)
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { messages, sendMessage } = useChat()

    const navSections = [
        {
            title: "Overview",
            items: [
                { icon: Home, label: "Dashboard", route: "/dashboard", active: true },
                { icon: Briefcase, label: "My Portfolio", route: "/portfolio", active: false },
                { icon: Star, label: "Watchlist", route: "/watchlist", active: false },
            ],
        },
        {
            title: "Analytics",
            items: [
                { icon: BarChart3, label: "Trait Scoring", route: "/traits", active: false },
                { icon: Sparkles, label: "Rarity Explorer", route: "/rarity", active: false },
                { icon: LineChart, label: "Trend Capture", route: "/trends", active: false },
                { icon: Cpu, label: "Valuation Models", route: "/valuation", active: false },
                { icon: Bot, label: "AI Recommendations", route: "/recommendations", active: false },
            ],
        },
        {
            title: "DeFi Integrations",
            items: [
                { icon: Banknote, label: "Lending & Collateral", route: "/defi/lending", active: false },
                { icon: Droplet, label: "Liquidity Pools", route: "/defi/liquidity", active: false },
                { icon: TrendingUp, label: "Yield Insights", route: "/defi/yield", active: false },
            ],
        },
        {
            title: "Market",
            items: [
                { icon: Gavel, label: "Live Auctions", route: "/market/auctions", active: false },
                { icon: ShoppingCart, label: "Recent Sales", route: "/market/sales", active: false },
                { icon: ArrowUp, label: "Top Movers", route: "/market/movers", active: false },
            ],
        },
        {
            title: "Tools",
            items: [
                { icon: Search, label: "Domain Scanner", route: "/tools/scanner", active: false },
                { icon: Layers, label: "Compare Domains", route: "/tools/compare", active: false },
                { icon: Search, label: "Alerts & Signals", route: "/tools/alerts", active: false },
            ],
        },
        {
            title: "Settings",
            items: [
                { icon: User, label: "Profile", route: "/settings/profile", active: false },
                { icon: Sliders, label: "Preferences", route: "/settings/preferences", active: false },
                { icon: Key, label: "API Keys", route: "/settings/api", active: false },
            ],
        },
    ]

    return (
        <div className="h-screen relative overflow-hidden">
            <GL hovering={true} />
            <Leva hidden />


            <div className="relative z-10 p-6 grid grid-cols-12 gap-6 h-screen">
                <Card className="col-span-2 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6 pb-6 h-screen flex flex-col relative overflow-y-auto scrollbar-hide">
                        <div className="space-y-8">
                            <div className="text-center">
                                <h1 className="text-2xl font-bold text-foreground font-sentient">DomaLens</h1>
                                <p className="text-muted-foreground text-sm">Domain Intelligence Suite</p>
                            </div>

                            {navSections.map((section, sIdx) => (
                                <div key={sIdx}>
                                    <h4 className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-4">{section.title}</h4>
                                    <nav className="space-y-1">
                                        {section.items.map((item, index) => (
                                            <Button
                                                key={index}
                                                variant="ghost"
                                                className={`w-full justify-start text-sm text-muted-foreground hover:bg-white/10 hover:text-foreground transition-all duration-300 ease-out hover:scale-[1.02] h-10 px-3 ${item.active ? "bg-primary/20 text-primary border border-primary/30" : ""
                                                    }`}
                                                aria-label={item.label}
                                            >
                                                <item.icon className="mr-3 h-4 w-4" />
                                                {item.label}
                                            </Button>
                                        ))}
                                    </nav>
                                </div>
                            ))}
                        </div>

                        <div className="flex-shrink-0 space-y-4 pt-6 border-t border-border/30">
                            <Card className="backdrop-blur-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-2xl p-4">
                                <div className="text-center space-y-3">
                                    <div className="flex justify-center">
                                        <Crown className="h-8 w-8 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-foreground font-semibold text-lg">Go Premium</h4>
                                        <p className="text-muted-foreground text-sm">Unlock advanced features</p>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-primary-foreground border-0 transition-all duration-300 ease-out hover:scale-[1.02] text-sm font-medium"
                                    >
                                        Upgrade Now
                                        <ChevronRight className="ml-2 h-3 w-3" />
                                    </Button>
                                </div>
                            </Card>

                            <div className="space-y-1">
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start text-sm text-muted-foreground hover:bg-white/10 hover:text-foreground transition-all duration-300 ease-out hover:scale-[1.02] h-10 px-3"
                                >
                                    <HelpCircle className="mr-3 h-4 w-4" />
                                    Contact Support
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start text-sm text-muted-foreground hover:bg-white/10 hover:text-foreground transition-all duration-300 ease-out hover:scale-[1.02] h-10 px-3"
                                >
                                    <LogOut className="mr-3 h-4 w-4" />
                                    Logout
                                </Button>
                            </div>
                        </div>
                    </Card>

                <div
                    className="col-span-10 space-y-6 h-screen overflow-y-auto scrollbar-hide"
                >
                    <Card className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/20 border border-primary/30">
                                    <Cpu className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold text-foreground font-sentient">DomaLens</h2>
                                    <p className="text-muted-foreground">Dashboard Overview</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                    <Input
                                        placeholder="Search domains..."
                                        className="pl-10 bg-white/10 border border-white/20 rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-white/20"
                                    />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="grid grid-cols-12 gap-6 mb-6">
                        <Card className="col-span-12 lg:col-span-3 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 mx-auto mb-4">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-1">$1,284,530</h3>
                                <p className="text-muted-foreground text-sm mb-2">Total Portfolio Value</p>
                                <p className="text-green-400 text-sm font-medium">+3.7% today</p>
                            </div>
                        </Card>

                        <Card className="col-span-12 lg:col-span-3 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/20 border border-accent/30 mx-auto mb-4">
                                    <TrendingUp className="h-6 w-6 text-accent" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-1">24</h3>
                                <p className="text-muted-foreground text-sm mb-2">Active Domains</p>
                                <p className="text-blue-400 text-sm font-medium">+2 this week</p>
                            </div>
                        </Card>

                        <Card className="col-span-12 lg:col-span-3 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-500/20 border border-green-500/30 mx-auto mb-4">
                                    <ArrowUp className="h-6 w-6 text-green-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-1">+12.4%</h3>
                                <p className="text-muted-foreground text-sm mb-2">Best Performer</p>
                                <p className="text-green-400 text-sm font-medium">alpha.io</p>
                            </div>
                        </Card>

                        <Card className="col-span-12 lg:col-span-3 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 mx-auto mb-4">
                                    <BarChart3 className="h-6 w-6 text-purple-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-1">$1.2M</h3>
                                <p className="text-muted-foreground text-sm mb-2">7d Volume</p>
                                <p className="text-purple-400 text-sm font-medium">+8.3% vs last week</p>
                            </div>
                        </Card>
                    </div>

                    <div className="grid grid-cols-12 gap-6">
                        <Card className="col-span-12 lg:col-span-8 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Top Performing Domains</h3>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="ghost" className="text-muted-foreground hover:bg-white/10">
                                        <Filter className="mr-2 h-4 w-4" />
                                        Filter
                                    </Button>
                                    <Button size="sm" variant="ghost" className="text-muted-foreground hover:bg-white/10">
                                        <Download className="mr-2 h-4 w-4" />
                                        Export
                                    </Button>
                                </div>
                            </div>
                            <div className="rounded-xl border border-border/30 overflow-hidden">
                                <div className="grid grid-cols-4 gap-0 bg-white/5 px-4 py-2 text-muted-foreground text-sm">
                                    <div>Domain</div>
                                    <div>Floor</div>
                                    <div>7d ROI</div>
                                    <div>Volume</div>
                                </div>
                                <div className="divide-y divide-border/30">
                                    {[
                                        { domain: "alpha.io", floor: "$42,000", roi: "+12.4%", vol: "$320K" },
                                        { domain: "quantum.dev", floor: "$88,000", roi: "+9.8%", vol: "$590K" },
                                        { domain: "brand.xyz", floor: "$36,000", roi: "+7.1%", vol: "$210K" },
                                        { domain: "meta.app", floor: "$22,500", roi: "+5.6%", vol: "$130K" },
                                    ].map((d, idx) => (
                                        <div key={idx} className="grid grid-cols-4 gap-0 px-4 py-3 text-foreground">
                                            <div className="font-medium">{d.domain}</div>
                                            <div className="text-muted-foreground">{d.floor}</div>
                                            <div className="text-green-400">{d.roi}</div>
                                            <div className="text-muted-foreground">{d.vol}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>



                        <Card className="col-span-12 lg:col-span-4 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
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
