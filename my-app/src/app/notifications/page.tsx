"use client"

import React, { useState } from "react"
import { Check, CheckCheck, Trash2, CalendarHeart, Gift, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MOCK_NOTIFICATIONS } from "@/lib/mockData"
import { cn } from "@/lib/utils"

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    }

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
    }

    const getIcon = (type: string) => {
        switch (type) {
            case "booking": return <CalendarHeart className="h-5 w-5 text-primary" />
            case "game": return <Ticket className="h-5 w-5 text-secondary" />
            case "promo": return <Gift className="h-5 w-5 text-accent" />
            default: return <div />
        }
    }

    const getBgClass = (type: string) => {
        switch (type) {
            case "booking": return "bg-primary/10"
            case "game": return "bg-secondary/10"
            case "promo": return "bg-accent/10"
            default: return "bg-muted"
        }
    }

    return (
        <div className="min-h-screen bg-muted/20 py-8 md:py-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>
                            Notifications
                        </h1>
                        <p className="text-muted-foreground">Stay updated on your games and bookings.</p>
                    </div>
                    <Button variant="ghost" className="text-primary hover:text-primary/80" onClick={markAllAsRead}>
                        <CheckCheck className="h-4 w-4 mr-2" /> Mark all read
                    </Button>
                </div>

                <div className="bg-card border border-border/50 rounded-3xl shadow-sm overflow-hidden flex flex-col">
                    {notifications.map((notif, i) => (
                        <div
                            key={notif.id}
                            className={cn(
                                "p-6 flex gap-4 transition-colors hover:bg-muted/30 cursor-pointer",
                                !notif.read ? "bg-primary/5 border-l-4 border-l-primary" : "border-l-4 border-l-transparent",
                                i !== notifications.length - 1 ? "border-b border-border/50" : ""
                            )}
                            onClick={() => markAsRead(notif.id)}
                        >
                            <div className={cn("mt-1 h-12 w-12 shrink-0 rounded-full flex items-center justify-center", getBgClass(notif.type))}>
                                {getIcon(notif.type)}
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className={cn("font-medium", !notif.read ? "text-foreground" : "text-foreground/80")}>
                                        {notif.title}
                                    </h3>
                                    <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">{notif.time}</span>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">{notif.message}</p>

                                {!notif.read && (
                                    <div className="mt-4 flex gap-2">
                                        <Button size="sm" className="h-8 rounded-lg">View Details</Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {notifications.length === 0 && (
                        <div className="p-16 text-center text-muted-foreground">
                            <div className="mx-auto h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
                                <Check className="h-8 w-8 opacity-50" />
                            </div>
                            <p>You're all caught up!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
