"use client"

import React from "react"
import Link from "next/link"
import { Calendar, Clock, MapPin, Users, Activity } from "lucide-react"
import { MOCK_GAMES } from "@/lib/mockData"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function NearbyGames() {
    return (
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                            <Activity className="h-4 w-4" /> Live Now
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-outfit)' }}>
                            Nearby Open Games
                        </h2>
                        <p className="text-muted-foreground mt-2">
                            Join existing players, make friends, and play your favorite sport.
                        </p>
                    </div>
                    <Link href="/games" className="text-primary font-medium hover:underline inline-flex items-center gap-1">
                        Browse All Games &rarr;
                    </Link>
                </div>

                {/* Horizontal Scroll Container */}
                <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 gap-6 snap-x snap-mandatory hide-scrollbar">
                    {MOCK_GAMES.map((game) => (
                        <Card key={game.id} className="min-w-[320px] max-w-[360px] flex-shrink-0 snap-center border-border/50 hover:border-primary/30 transition-colors">
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <Badge variant={game.isFree ? "default" : "secondary"} className="mb-2">
                                        {game.isFree ? "Free to Play" : `₹${game.costPerPlayer}/person`}
                                    </Badge>
                                    <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-background shadow-sm">
                                        <img src={game.organizer.avatar} alt={game.organizer.name} className="w-full h-full object-cover" />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h3 className="font-semibold text-lg line-clamp-1 mb-1">{game.title}</h3>
                                    <div className="text-sm font-medium text-primary bg-primary/10 inline-block px-2 py-0.5 rounded">
                                        {game.sport} • {game.skillLevel}
                                    </div>
                                </div>

                                <div className="space-y-2 text-sm text-muted-foreground mb-6">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4" />
                                        <span className="line-clamp-1">{game.turfName}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        <span>{game.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4" />
                                        <span>{game.time}</span>
                                    </div>
                                </div>

                                <div className="bg-muted rounded-xl p-4 mb-6">
                                    <div className="flex justify-between text-sm mb-2 font-medium">
                                        <div className="flex items-center gap-1.5 text-foreground">
                                            <Users className="h-4 w-4" />
                                            {game.playersJoined} Joined
                                        </div>
                                        <span className="text-primary">{game.totalSpots - game.playersJoined} Spots Left</span>
                                    </div>
                                    <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary rounded-full transition-all"
                                            style={{ width: `${(game.playersJoined / game.totalSpots) * 100}%` }}
                                        />
                                    </div>
                                </div>

                                <Button className="w-full rounded-xl">
                                    Join Game
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
