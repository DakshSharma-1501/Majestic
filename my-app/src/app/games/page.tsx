"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Calendar, MapPin, Search, SlidersHorizontal, Users, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { MOCK_GAMES } from "@/lib/mockData"

export default function GamesListingPage() {
    const [activeSport, setActiveSport] = useState("All")

    return (
        <div className="min-h-screen bg-background py-8">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>
                            Community Games
                        </h1>
                        <p className="text-muted-foreground">Find and join open games in your city.</p>
                    </div>
                    <Link href="/games/create">
                        <Button size="lg" className="rounded-xl w-full md:w-auto shadow-lg shadow-primary/20">
                            <Plus className="h-5 w-5 mr-2" />
                            Host a Game
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <div className="bg-card border border-border/50 rounded-3xl p-4 md:p-6 shadow-sm mb-10 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative w-full md:flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input className="pl-12 rounded-2xl h-12 bg-muted/50 border-transparent focus-visible:ring-primary" placeholder="Search by turf name or location..." />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                        {["All", "Football", "Cricket", "Basketball", "Tennis"].map(sport => (
                            <Button
                                key={sport}
                                variant={activeSport === sport ? "default" : "outline"}
                                className="rounded-xl whitespace-nowrap"
                                onClick={() => setActiveSport(sport)}
                            >
                                {sport}
                            </Button>
                        ))}
                        <Button variant="outline" size="icon" className="rounded-xl flex-shrink-0 ml-auto md:ml-2">
                            <SlidersHorizontal className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Filters Badges */}
                <div className="flex gap-2 overflow-x-auto pb-6 hide-scrollbar">
                    <Badge variant="secondary" className="px-3 py-1.5 rounded-lg whitespace-nowrap text-sm cursor-pointer hover:bg-secondary/80">Skill: Any Level</Badge>
                    <Badge variant="secondary" className="px-3 py-1.5 rounded-lg whitespace-nowrap text-sm cursor-pointer hover:bg-secondary/80">Price: Free & Paid</Badge>
                    <Badge variant="secondary" className="px-3 py-1.5 rounded-lg whitespace-nowrap text-sm cursor-pointer hover:bg-secondary/80">Date: This Weekend</Badge>
                </div>

                {/* Games Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_GAMES.map(game => (
                        <Link key={game.id} href={`/games/${game.id}`}>
                            <Card className="overflow-hidden group cursor-pointer border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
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
                                        <h3 className="font-semibold text-xl line-clamp-1 mb-1 group-hover:text-primary transition-colors">{game.title}</h3>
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
                                            <span>{game.date} • {game.time}</span>
                                        </div>
                                    </div>

                                    <div className="bg-muted rounded-xl p-4 mb-6">
                                        <div className="flex justify-between text-sm mb-2 font-medium">
                                            <div className="flex items-center gap-1.5 text-foreground">
                                                <Users className="h-4 w-4" />
                                                {game.playersJoined} / {game.totalSpots} Joined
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
                                        View Details
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}
