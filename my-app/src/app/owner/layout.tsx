"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, CalendarDays, Wallet, Settings, LogOut, Menu, X, Landmark } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const links = [
        { href: "/owner", label: "Dashboard", icon: LayoutDashboard },
        { href: "/owner/bookings", label: "Bookings", icon: CalendarDays },
        { href: "/owner/turfs", label: "My Turfs", icon: Landmark },
        { href: "/owner/staff", label: "Staff", icon: Users },
        { href: "/owner/payouts", label: "Payouts", icon: Wallet },
        { href: "/owner/settings", label: "Settings", icon: Settings },
    ]

    return (
        <div className="flex h-screen bg-muted/20 overflow-hidden">

            {/* Mobile Sidebar Overlay */}
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border/50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 flex flex-col",
                mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="h-16 flex items-center justify-between px-6 border-b border-border/50">
                    <Link href="/owner" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                            <span className="text-lg font-bold">M</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-foreground">
                            Majestic<span className="text-primary">Partner</span>
                        </span>
                    </Link>
                    <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(false)}>
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 hide-scrollbar">
                    {links.map(link => {
                        const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/owner")
                        return (
                            <Link key={link.href} href={link.href}>
                                <span className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all group",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}>
                                    <link.icon className={cn("h-5 w-5", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                                    {link.label}
                                </span>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-border/50">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border/50 mb-2">
                        <div className="h-10 w-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                            RA
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate">Rahul Academy</p>
                            <p className="text-xs text-muted-foreground">Owner</p>
                        </div>
                    </div>
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                        <LogOut className="h-5 w-5 mr-3" />
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
                {/* Mobile Header */}
                <header className="h-16 flex items-center justify-between px-4 border-b border-border/50 bg-card lg:hidden sticky top-0 z-30">
                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(true)}>
                        <Menu className="h-5 w-5" />
                    </Button>
                    <div className="font-semibold" style={{ fontFamily: 'var(--font-outfit)' }}>Partner Dashboard</div>
                    <div className="w-10" /> {/* Spacer */}
                </header>

                <div className="flex-1 overflow-y-auto p-4 md:p-8 hide-scrollbar">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}
