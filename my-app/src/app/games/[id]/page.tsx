"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Calendar, Clock, MapPin, Users, Share2, AlertCircle, ShieldCheck, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MOCK_GAMES } from "@/lib/mockData"
import PaymentModal from "@/components/booking/PaymentModal"

export default function GameDetailPage() {
    const game = MOCK_GAMES[0]
    const [showPayment, setShowPayment] = useState(false)

    // Generate fake player avatars
    const players = Array.from({ length: game.playersJoined }).map((_, i) => (
        `https://ui-avatars.com/api/?name=Player+${i}&background=random&color=fff`
    ))

    return (
        <div className="min-h-screen pb-32 lg:pb-12 pt-8">
            <div className="container mx-auto px-4 max-w-5xl">

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                    <Link href="/games" className="hover:text-foreground transition-colors">Games</Link>
                    <span>/</span>
                    <span className="text-foreground font-medium">{game.title}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                        <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8 shadow-sm">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <Badge className="mb-4">{game.sport}</Badge>
                                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'var(--font-outfit)' }}>
                                        {game.title}
                                    </h1>
                                </div>
                                <Button variant="outline" size="icon" className="rounded-full shadow-sm">
                                    <Share2 className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                                <div className="bg-muted p-4 rounded-2xl flex flex-col gap-1">
                                    <Calendar className="h-5 w-5 text-muted-foreground mb-1" />
                                    <span className="text-xs text-muted-foreground font-medium">Date</span>
                                    <span className="text-sm font-semibold">{game.date}</span>
                                </div>
                                <div className="bg-muted p-4 rounded-2xl flex flex-col gap-1">
                                    <Clock className="h-5 w-5 text-muted-foreground mb-1" />
                                    <span className="text-xs text-muted-foreground font-medium">Time</span>
                                    <span className="text-sm font-semibold">{game.time}</span>
                                </div>
                                <div className="bg-muted p-4 rounded-2xl flex flex-col gap-1">
                                    <ShieldCheck className="h-5 w-5 text-muted-foreground mb-1" />
                                    <span className="text-xs text-muted-foreground font-medium">Skill Level</span>
                                    <span className="text-sm font-semibold">{game.skillLevel}</span>
                                </div>
                                <div className="bg-muted p-4 rounded-2xl flex flex-col gap-1 border border-primary/20 bg-primary/5">
                                    <Users className="h-5 w-5 text-primary mb-1" />
                                    <span className="text-xs text-primary font-medium">Spots Left</span>
                                    <span className="text-sm font-bold text-primary">{game.totalSpots - game.playersJoined} of {game.totalSpots}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-2xl border border-border/50">
                                <MapPin className="h-8 w-8 text-primary shrink-0" />
                                <div>
                                    <h4 className="font-semibold text-lg">{game.turfName}</h4>
                                    <p className="text-sm text-muted-foreground line-clamp-1">Andheri West, Mumbai</p>
                                </div>
                                <Button variant="outline" className="ml-auto rounded-xl">View Turf</Button>
                            </div>
                        </div>

                        <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8 shadow-sm">
                            <h2 className="text-2xl font-bold mb-6">About this Game</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Looking for players for our regular weekend 5v5 game. We are a friendly group, mostly intermediate level. We play for fitness and fun, so please avoid heavy tackling. We've booked the 1-hour slot at Greenfield Sports Arena. Cost will be split evenly among all players. Please arrive 10 minutes early so we can start exactly on time.
                            </p>

                            <div className="mt-8 pt-8 border-t border-border/50">
                                <h3 className="text-xl font-bold mb-6">Organizer</h3>
                                <div className="flex items-center gap-4">
                                    <img src={game.organizer.avatar} alt={game.organizer.name} className="h-16 w-16 rounded-full border-2 border-background shadow-md" />
                                    <div>
                                        <div className="font-semibold text-lg">{game.organizer.name}</div>
                                        <div className="text-sm text-muted-foreground">Joined Aug 2025 • Hosted 12 games</div>
                                    </div>
                                    <Button variant="outline" className="ml-auto rounded-xl">Contact</Button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold">Players ({game.playersJoined})</h2>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {players.map((avatar, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2">
                                        <img src={avatar} alt={`Player ${i}`} className="h-14 w-14 rounded-full border-2 border-muted" />
                                        <span className="text-xs font-medium text-muted-foreground">Player</span>
                                    </div>
                                ))}
                                {Array.from({ length: game.totalSpots - game.playersJoined }).map((_, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2">
                                        <div className="h-14 w-14 rounded-full border-2 border-dashed border-border bg-muted flex items-center justify-center text-muted-foreground">
                                            <Plus className="h-5 w-5" />
                                        </div>
                                        <span className="text-xs text-muted-foreground">Open</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-1">
                        <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-xl sticky top-24">
                            <h3 className="text-lg font-bold mb-2">Join Game</h3>
                            <p className="text-muted-foreground text-sm mb-6">Secure your spot by paying your share.</p>

                            <div className="flex justify-between items-baseline mb-6">
                                <span className="text-3xl font-bold" style={{ fontFamily: 'var(--font-outfit)' }}>
                                    {game.isFree ? "Free" : `₹${game.costPerPlayer}`}
                                </span>
                                <span className="text-muted-foreground font-medium">/ person</span>
                            </div>

                            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-500 p-4 rounded-xl flex items-start gap-3 mb-6">
                                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                                <div className="text-sm">
                                    <span className="font-bold">Cancellation Policy:</span> Withdrawals allowed up to 12 hours before the game. No refunds for no-shows.
                                </div>
                            </div>

                            <Button
                                size="lg"
                                className="w-full rounded-2xl h-14 text-lg shadow-lg shadow-primary/20"
                                onClick={() => setShowPayment(true)}
                            >
                                Join Now
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sticky CTA */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border/50 p-4 pb-safe flex items-center justify-between">
                <div>
                    <div className="text-xs text-muted-foreground font-medium mb-0.5">Price / person</div>
                    <div className="text-xl font-bold">{game.isFree ? "Free" : `₹${game.costPerPlayer}`}</div>
                </div>
                <Button size="lg" className="rounded-xl px-8" onClick={() => setShowPayment(true)}>
                    Join Now
                </Button>
            </div>

            <PaymentModal
                isOpen={showPayment}
                onClose={() => setShowPayment(false)}
                amount={game.costPerPlayer}
            />
        </div>
    )
}
