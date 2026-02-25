"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Bell, MapPin, Search, Menu, X, ChevronDown, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MOCK_NOTIFICATIONS } from "@/lib/mockData"
import { cn } from "@/lib/utils"

export default function Navbar() {
    const [showDocs, setShowDocs] = useState(false)
    const unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.read).length

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                            <span className="text-lg font-bold">M</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-foreground">
                            Majestic<span className="text-primary">Turf</span>
                        </span>
                    </Link>

                    <div className="hidden lg:flex items-center gap-1 text-sm font-medium text-muted-foreground">
                        <p className="flex items-center gap-1 px-3 py-2 hover:text-foreground cursor-pointer transition-colors">
                            <MapPin className="h-4 w-4" /> Mumbai
                            <ChevronDown className="h-4 w-4" />
                        </p>
                    </div>
                </div>

                <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
                    <div className="hidden lg:flex items-center gap-4">
                        <Link href="/games" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                            Play
                        </Link>
                        <Link href="/owner" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                            Partner with us
                        </Link>
                    </div>

                    <div className="relative">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative rounded-full"
                            onClick={() => setShowDocs(!showDocs)}
                        >
                            <Bell className="h-5 w-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75"></span>
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-destructive"></span>
                                </span>
                            )}
                        </Button>

                        {showDocs && (
                            <div className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-border/50 bg-background/95 p-4 shadow-xl backdrop-blur-xl">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-semibold text-sm">Notifications</h4>
                                    <Link href="/notifications" className="text-xs text-primary hover:underline">View All</Link>
                                </div>
                                <div className="space-y-3">
                                    {MOCK_NOTIFICATIONS.slice(0, 5).map((notif) => (
                                        <div key={notif.id} className="flex gap-3 text-sm">
                                            <div className="mt-0.5">
                                                <div className={cn("h-2 w-2 rounded-full", notif.read ? "bg-muted" : "bg-primary")} />
                                            </div>
                                            <div>
                                                <p className="font-medium">{notif.title}</p>
                                                <p className="text-muted-foreground text-xs mt-0.5">{notif.message}</p>
                                                <p className="text-[10px] text-muted-foreground mt-1">{notif.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <Button variant="outline" className="hidden sm:flex rounded-full">Log In</Button>
                    <Button className="hidden sm:flex rounded-full">Sign Up</Button>

                    <Button variant="ghost" size="icon" className="lg:hidden">
                        <Menu className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </nav>
    )
}
