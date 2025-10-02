"use client"

import { useState } from "react"
import { Card } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Badge } from "@/src/components/ui/badge"
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar"
import { GL } from "./gl"
import {
    TrendingUp,
    Calendar,
    Search,
    Bell,
    Settings,
    Plus,
    Phone,
    Mail,
    Filter,
    Download,
    BarChart3,
    Briefcase,
    Crown,
    LogOut,
    HelpCircle,
    ChevronRight,
    X,
    ChevronLeft,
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
} from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/src/components/ui/dropdown-menu"
import { Leva } from "leva"

export function CRMDashboard() {
    const [showLeft, setShowLeft] = useState(true)
    const [showRight, setShowRight] = useState(true)

    const navSections = [
        {
            title: "Overview",
            items: [
                { icon: Home, label: "Dashboard", route: "/dashboard", active: true },
                { icon: Briefcase, label: "My Portfolio", route: "/portfolio" },
                { icon: Star, label: "Watchlist", route: "/watchlist" },
            ],
        },
        {
            title: "Analytics",
            items: [
                { icon: BarChart3, label: "Trait Scoring", route: "/traits" },
                { icon: Sparkles, label: "Rarity Explorer", route: "/rarity" },
                { icon: LineChart, label: "Trend Capture", route: "/trends" },
                { icon: Cpu, label: "Valuation Models", route: "/valuation" },
                { icon: Bot, label: "AI Recommendations", route: "/recommendations" },
            ],
        },
        {
            title: "DeFi Integrations",
            items: [
                { icon: Banknote, label: "Lending & Collateral", route: "/defi/lending" },
                { icon: Droplet, label: "Liquidity Pools", route: "/defi/liquidity" },
                { icon: TrendingUp, label: "Yield Insights", route: "/defi/yield" },
            ],
        },
        {
            title: "Market",
            items: [
                { icon: Gavel, label: "Live Auctions", route: "/market/auctions" },
                { icon: ShoppingCart, label: "Recent Sales", route: "/market/sales" },
                { icon: ArrowUp, label: "Top Movers", route: "/market/movers" },
            ],
        },
        {
            title: "Tools",
            items: [
                { icon: Search, label: "Domain Scanner", route: "/tools/scanner" },
                { icon: Layers, label: "Compare Domains", route: "/tools/compare" },
                { icon: Bell, label: "Alerts & Signals", route: "/tools/alerts" },
            ],
        },
        {
            title: "Settings",
            items: [
                { icon: User, label: "Profile", route: "/settings/profile" },
                { icon: Sliders, label: "Preferences", route: "/settings/preferences" },
                { icon: Key, label: "API Keys", route: "/settings/api" },
            ],
        },
    ]

    return (
        <div className="h-screen relative overflow-hidden">
            <GL hovering={true} />
            <Leva hidden />

            {!showLeft && (
                <Button
                    size="icon"
                    variant="ghost"
                    aria-label="Open left sidebar"
                    onClick={() => setShowLeft(true)}
                    className="fixed top-6 left-6 z-20 text-muted-foreground hover:text-foreground hover:bg-white/10 backdrop-blur-xl border border-border/50 rounded-full"
                >
                    <ChevronRight className="h-5 w-5" />
                </Button>
            )}
            {!showRight && (
                <Button
                    size="icon"
                    variant="ghost"
                    aria-label="Open right sidebar"
                    onClick={() => setShowRight(true)}
                    className="fixed top-6 right-6 z-20 text-muted-foreground hover:text-foreground hover:bg-white/10 backdrop-blur-xl border border-border/50 rounded-full"
                >
                    <ChevronLeft className="h-5 w-5" />
                </Button>
            )}

            <div className="relative z-10 p-6 grid grid-cols-12 gap-6 h-screen">
                {showLeft && (
                    <Card className="col-span-2 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6 pb-6 h-fit flex flex-col relative">
                        <Button
                            size="icon"
                            variant="ghost"
                            aria-label="Close left sidebar"
                            onClick={() => setShowLeft(false)}
                            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground hover:bg-white/10"
                        >
                            <X className="h-4 w-4" />
                        </Button>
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
                )}

                <div
                    className={`${showLeft && showRight ? "col-span-8" : showLeft || showRight ? "col-span-10" : "col-span-12"
                        } space-y-6 h-screen overflow-y-auto scrollbar-hide`}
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
                                <Button size="icon" variant="ghost" className="text-muted-foreground hover:bg-white/10 hover:text-foreground">
                                    <Bell className="h-5 w-5" />
                                </Button>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="px-2">
                                            <Avatar className="h-8 w-8">
                                                <AvatarFallback className="bg-white/20 text-white text-xs">DA</AvatarFallback>
                                            </Avatar>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="bg-card/90 backdrop-blur-xl border border-border/50 text-foreground">
                                        <DropdownMenuItem className="cursor-pointer">Profile</DropdownMenuItem>
                                        <DropdownMenuItem className="cursor-pointer">Preferences</DropdownMenuItem>
                                        <DropdownMenuItem className="cursor-pointer">API Keys</DropdownMenuItem>
                                        <DropdownMenuItem className="cursor-pointer">Logout</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </Card>

                    <div className="grid grid-cols-12 gap-6">
                        <Card className="col-span-12 md:col-span-4 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-muted-foreground text-sm">Portfolio Value</p>
                                    <p className="text-3xl font-bold text-foreground">$1,284,530</p>
                                    <p className="text-green-400 text-sm mt-1">+3.7% today</p>
                                </div>
                                <Briefcase className="h-8 w-8 text-primary" />
                            </div>
                        </Card>

                        <Card className="col-span-12 md:col-span-8 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">AI Valuation vs Market Price</h3>
                                <Button size="sm" variant="ghost" className="text-muted-foreground hover:bg-white/10">
                                    <Settings className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { name: "alpha.io", ai: 92000, market: 87000 },
                                    { name: "brand.xyz", ai: 76000, market: 81500 },
                                    { name: "quantum.dev", ai: 135000, market: 128000 },
                                    { name: "meta.app", ai: 54000, market: 49000 },
                                ].map((row, i) => {
                                    const max = Math.max(row.ai, row.market)
                                    const aiPct = (row.ai / max) * 100
                                    const marketPct = (row.market / max) * 100
                                    return (
                                        <div key={i} className="space-y-2">
                                            <div className="flex justify-between text-sm text-muted-foreground">
                                                <span className="truncate">{row.name}</span>
                                                <span className="text-muted-foreground/70">
                                                    AI ${row.ai.toLocaleString()} • MKT ${row.market.toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="w-full bg-white/5 rounded-full h-3">
                                                    <div
                                                        className="bg-gradient-to-r from-primary to-accent h-3 rounded-full"
                                                        style={{ width: `${aiPct}%` }}
                                                    />
                                                </div>
                                                <div className="w-full bg-white/5 rounded-full h-3">
                                                    <div
                                                        className="bg-gradient-to-r from-chart-2 to-chart-3 h-3 rounded-full"
                                                        style={{ width: `${marketPct}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </Card>

                        <Card className="col-span-12 md:col-span-7 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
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

                        <Card className="col-span-12 md:col-span-5 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Trait Rarity Heatmap</h3>
                                <Sparkles className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div className="grid grid-cols-8 gap-1">
                                {Array.from({ length: 8 * 6 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="aspect-square rounded-sm"
                                        style={{
                                            backgroundColor: `rgba(99, 102, 241, ${0.25 + ((i % 8) / 8) * 0.6})`,
                                        }}
                                    />
                                ))}
                            </div>
                            <p className="text-muted-foreground text-xs mt-3">Darker squares indicate rarer trait intersections.</p>
                        </Card>

                        <Card className="col-span-12 md:col-span-5 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">DeFi Collateral Opportunities</h3>
                                <Banknote className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div className="space-y-3">
                                {[
                                    { name: "Aave Domains Vault", apr: "4.8%", ltv: "65%", status: "Open" },
                                    { name: "Compound Collateral Pool", apr: "3.2%", ltv: "60%", status: "Open" },
                                    { name: "Maker DAO Vault", apr: "5.5%", ltv: "70%", status: "Limited" },
                                ].map((op, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-border/30"
                                    >
                                        <div>
                                            <p className="text-foreground font-medium text-sm">{op.name}</p>
                                            <p className="text-muted-foreground text-xs">
                                                APR {op.apr} • LTV {op.ltv}
                                            </p>
                                        </div>
                                        <Badge
                                            className={`text-xs ${op.status === "Open"
                                                    ? "bg-green-500/20 text-green-400 border-green-400/30"
                                                    : "bg-yellow-500/20 text-yellow-400 border-yellow-400/30"
                                                }`}
                                        >
                                            {op.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card className="col-span-12 md:col-span-7 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-semibold text-foreground">Recent Sales & Trends</h3>
                                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div className="space-y-4">
                                {[
                                    { domain: "alpha.io", price: "$48,000", time: "2h ago", type: "sale" },
                                    { domain: "brand.xyz", price: "$32,500", time: "6h ago", type: "sale" },
                                    { domain: "quantum.dev", price: "$120,000", time: "1d ago", type: "sale" },
                                ].map((ev, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="mt-1 w-2 h-2 rounded-full bg-green-400" />
                                        <div className="flex-1">
                                            <p className="text-foreground text-sm">
                                                <span className="font-semibold">{ev.domain}</span> sold for{" "}
                                                <span className="font-semibold">{ev.price}</span>
                                            </p>
                                            <p className="text-muted-foreground text-xs">{ev.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>


                </div>

                {showRight && (
                    <Card className="col-span-2 backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-6 pb-6 h-fit relative">
                        <Button
                            size="icon"
                            variant="ghost"
                            aria-label="Close right sidebar"
                            onClick={() => setShowRight(false)}
                            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground hover:bg-white/10"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions ⚡</h3>
                                <div className="space-y-1">
                                    {[
                                        { icon: Phone, label: "Schedule Call" },
                                        { icon: Mail, label: "Send Email" },
                                        { icon: Calendar, label: "Book Meeting" },
                                        { icon: Plus, label: "Add Note" },
                                    ].map((action, index) => (
                                        <Button
                                            key={index}
                                            variant="ghost"
                                            size="sm"
                                            className="w-full justify-start text-muted-foreground hover:bg-white/10 hover:text-foreground transition-all duration-300 ease-out hover:scale-[1.02] h-9 px-3"
                                        >
                                            <action.icon className="mr-3 h-4 w-4" />
                                            {action.label}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            <Card className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4">
                                <div className="text-center space-y-3">
                                    <div className="text-2xl">🤖</div>
                                    <div>
                                        <h4 className="text-foreground font-semibold">Talk to our new AI</h4>
                                        <p className="text-muted-foreground text-sm">Xperia</p>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="w-full bg-primary/20 hover:bg-primary/30 border border-primary/30 hover:border-primary/40 text-primary transition-all duration-300 ease-out hover:scale-[1.02]"
                                    >
                                        Start Chat
                                    </Button>
                                </div>
                            </Card>

                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity 📈</h3>
                                <div className="space-y-3">
                                    {[
                                        { action: "New contact added", time: "2 min ago", type: "success" },
                                        { action: "Deal closed", time: "1 hour ago", type: "success" },
                                        { action: "Meeting scheduled", time: "3 hours ago", type: "info" },
                                        { action: "Email sent", time: "5 hours ago", type: "default" },
                                    ].map((activity, index) => (
                                        <div key={index} className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                                            <div
                                                className={`w-2 h-2 rounded-full ${activity.type === "success"
                                                        ? "bg-green-400"
                                                        : activity.type === "info"
                                                            ? "bg-blue-400"
                                                            : "bg-muted-foreground"
                                                    }`}
                                            />
                                            <div className="flex-1">
                                                <p className="text-sm text-foreground">{activity.action}</p>
                                                <p className="text-xs text-muted-foreground">{activity.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-foreground mb-4">Top Performers 🏆</h3>
                                <div className="space-y-3">
                                    {[
                                        { name: "Alex Smith", deals: 12, avatar: "AS" },
                                        { name: "Maria Garcia", deals: 9, avatar: "MG" },
                                        { name: "John Doe", deals: 7, avatar: "JD" },
                                    ].map((performer, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                                            <div className="flex items-center space-x-3">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarFallback className="bg-white/10 text-foreground text-xs">{performer.avatar}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="text-sm font-medium text-foreground">{performer.name}</p>
                                                    <p className="text-xs text-muted-foreground">{performer.deals} deals</p>
                                                </div>
                                            </div>
                                            <Badge className="bg-white/10 text-foreground border-border/50">#{index + 1}</Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    )
}
