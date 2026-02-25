"use client"

import React from "react"
import { TrendingUp, Users, CalendarCheck, TrendingDown, Clock, CreditCard, ChevronRight, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import RevenueChart from "@/components/owner/RevenueChart"
import OccupancyChart from "@/components/owner/OccupancyChart"
import { Badge } from "@/components/ui/badge"

export default function OwnerDashboard() {
    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>
                        Welcome back, Rahul
                    </h1>
                    <p className="text-muted-foreground">Here is what's happening at your turfs today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="rounded-xl bg-background">Download Report</Button>
                    <Button className="rounded-xl shadow-lg shadow-primary/20">Manage Slots</Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <Card className="rounded-3xl border-border/50 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                                <CreditCard className="h-6 w-6" />
                            </div>
                            <Badge variant="glass" className="bg-emerald-500/10 text-emerald-500 border-none px-2 py-0.5"><TrendingUp className="h-3 w-3 mr-1" />+14%</Badge>
                        </div>
                        <div className="text-muted-foreground text-sm font-medium mb-1">Today's Revenue</div>
                        <div className="text-3xl font-bold tracking-tight text-foreground">₹24,500</div>
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-border/50 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                                <CalendarCheck className="h-6 w-6" />
                            </div>
                            <Badge variant="glass" className="bg-emerald-500/10 text-emerald-500 border-none px-2 py-0.5"><TrendingUp className="h-3 w-3 mr-1" />+5%</Badge>
                        </div>
                        <div className="text-muted-foreground text-sm font-medium mb-1">Total Bookings</div>
                        <div className="text-3xl font-bold tracking-tight text-foreground">32</div>
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-border/50 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                                <Users className="h-6 w-6" />
                            </div>
                            <Badge variant="glass" className="bg-emerald-500/10 text-emerald-500 border-none px-2 py-0.5"><TrendingUp className="h-3 w-3 mr-1" />+12%</Badge>
                        </div>
                        <div className="text-muted-foreground text-sm font-medium mb-1">Unique Players</div>
                        <div className="text-3xl font-bold tracking-tight text-foreground">148</div>
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-border/50 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                                <Clock className="h-6 w-6" />
                            </div>
                            <Badge variant="glass" className="bg-destructive/10 text-destructive border-none px-2 py-0.5"><TrendingDown className="h-3 w-3 mr-1" />-2%</Badge>
                        </div>
                        <div className="text-muted-foreground text-sm font-medium mb-1">Current Occupancy</div>
                        <div className="text-3xl font-bold tracking-tight text-foreground">85%</div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Array */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="rounded-3xl border-border/50 shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-bold">Revenue Overview</h3>
                                <p className="text-sm text-muted-foreground">Last 7 days performance</p>
                            </div>
                            <select className="bg-muted px-3 py-1.5 rounded-lg text-sm border-none focus:ring-0">
                                <option>This Week</option>
                                <option>Last Week</option>
                            </select>
                        </div>
                        <RevenueChart />
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-border/50 shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-bold">Occupancy Rate</h3>
                                <p className="text-sm text-muted-foreground">Peak vs off-peak hours</p>
                            </div>
                            <div className="flex gap-2 text-xs font-medium">
                                <span className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-secondary" /> Normal</span>
                                <span className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-orange-500" /> Peak</span>
                            </div>
                        </div>
                        <OccupancyChart />
                    </CardContent>
                </Card>
            </div>

            {/* Turfs List and Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Your Turfs</h3>
                        <Button variant="link" className="text-primary hover:text-primary/80">View All</Button>
                    </div>

                    <Card className="rounded-3xl border-border/50 shadow-sm hover:border-primary/30 transition-colors">
                        <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                            <img src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&q=80" alt="Turf" className="w-full sm:w-32 sm:h-24 object-cover rounded-xl shadow-sm" />
                            <div className="flex-1">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h4 className="font-semibold text-lg mb-1">Greenfield Sports Arena</h4>
                                        <p className="text-sm text-muted-foreground flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Andheri West • ₹1,500/hr</p>
                                    </div>
                                    <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20">Active</Badge>
                                </div>
                                <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                                    <div>
                                        <div className="text-muted-foreground mr-2 font-medium">Today's Slots</div>
                                        <div className="font-semibold"><span className="text-green-500">12 Booked</span> • 2 Open</div>
                                    </div>
                                    <div>
                                        <div className="text-muted-foreground mr-2 font-medium">Next Booking</div>
                                        <div className="font-semibold">06:00 PM (1h away)</div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-1">
                    <h3 className="text-xl font-bold mb-6">Upcoming Schedule</h3>
                    <Card className="rounded-3xl border-border/50 shadow-sm bg-primary/5 border-primary/20">
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                {[
                                    { time: "06:00 PM", name: "Rahul Singh", type: "Full Payment", status: "confirmed" },
                                    { time: "07:00 PM", name: "Amit Kumar", type: "Advance Only", status: "confirmed" },
                                    { time: "08:00 PM", name: "Varun D.", type: "Maintenance", status: "maintenance" },
                                ].map((slot, i) => (
                                    <div key={i} className="flex gap-4 items-center bg-card p-4 rounded-2xl shadow-sm border border-border/50">
                                        <div className="text-sm font-bold w-16 text-center">{slot.time}</div>
                                        <div className="w-px h-10 bg-border" />
                                        <div className="flex-1 min-w-0">
                                            <div className="font-semibold truncate">{slot.name}</div>
                                            <div className="text-xs text-muted-foreground flex items-center justify-between mt-1">
                                                {slot.type}
                                                {slot.status === "maintenance" ? (
                                                    <span className="text-orange-500 font-medium pb-px border-b border-orange-500/30">Blocked</span>
                                                ) : (
                                                    <span className="text-primary font-medium">Booked</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="w-full mt-6 rounded-xl bg-background border-primary/20 hover:bg-primary/5 text-primary">
                                View Full Calendar
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
