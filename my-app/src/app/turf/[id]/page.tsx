"use client"

import React, { useState } from "react"
import { Star, MapPin, Share2, Heart, Award, Ruler, Lightbulb, Users, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import BookingWidget from "@/components/turf/BookingWidget"

const GALLERY_IMAGES = [
    "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=1200&q=80",
    "https://images.unsplash.com/photo-1518605368461-1ee7e53f06fa?w=800&q=80",
    "https://images.unsplash.com/photo-1459865264687-595d652de77e?w=800&q=80"
]

export default function TurfDetail() {
    const [activeImage, setActiveImage] = useState(0)

    return (
        <div className="min-h-screen pb-32 lg:pb-0">
            <div className="container mx-auto max-w-7xl pt-4 md:pt-6 px-4">
                {/* Gallery Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[300px] md:h-[400px] lg:h-[500px] rounded-[2rem] overflow-hidden mb-8">
                    <div className="md:col-span-3 h-full relative group cursor-pointer">
                        <img
                            src={GALLERY_IMAGES[0]}
                            alt="Turf main view"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="hidden md:flex flex-col gap-2 h-full">
                        <div className="flex-1 relative overflow-hidden group cursor-pointer">
                            <img
                                src={GALLERY_IMAGES[1]}
                                alt="Turf side view"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                        <div className="flex-1 relative overflow-hidden group cursor-pointer relative">
                            <img
                                src={GALLERY_IMAGES[2]}
                                alt="Turf facilities"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px] transition-all group-hover:bg-black/20 group-hover:backdrop-blur-0">
                                <Button variant="outline" className="text-white border-white bg-white/20 backdrop-blur-md hover:bg-white hover:text-black">
                                    View All Photos
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-10">
                        {/* Header Info */}
                        <div>
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'var(--font-outfit)' }}>
                                        Greenfield Sports Arena
                                    </h1>
                                    <div className="flex flex-wrap items-center gap-4 text-sm">
                                        <div className="flex items-center gap-1.5 font-medium px-3 py-1 bg-accent/10 text-accent rounded-lg">
                                            <Star className="h-4 w-4 fill-accent" />
                                            4.8 (124 reviews)
                                        </div>
                                        <div className="flex items-center gap-1.5 text-muted-foreground">
                                            <MapPin className="h-4 w-4" />
                                            Andheri West, Mumbai
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="icon" className="rounded-full shadow-sm"><Share2 className="h-4 w-4" /></Button>
                                    <Button variant="outline" size="icon" className="rounded-full shadow-sm"><Heart className="h-4 w-4" /></Button>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-6">
                                <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-lg">Football (5v5 to 7v7)</Badge>
                                <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-lg">Box Cricket</Badge>
                            </div>
                        </div>

                        <hr className="border-border/50" />

                        {/* Description */}
                        <div>
                            <h3 className="text-xl font-bold mb-4">About this turf</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Greenfield Sports Arena provides one of the best FIFA-approved artificial turf playing surfaces in the city. Equipped with high-mast LED floodlights, you can enjoy a bright, professional playing experience at any time of the night. We offer complimentary bibs, balls, and drinking water.
                            </p>
                        </div>

                        <hr className="border-border/50" />

                        {/* Facilities */}
                        <div>
                            <h3 className="text-xl font-bold mb-6">Facilities & Specs</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-muted p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
                                    <div className="h-10 w-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm"><Award className="h-5 w-5" /></div>
                                    <div>
                                        <div className="font-semibold text-sm">Surface</div>
                                        <div className="text-xs text-muted-foreground">FIFA Pro 50mm</div>
                                    </div>
                                </div>
                                <div className="bg-muted p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
                                    <div className="h-10 w-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm"><Ruler className="h-5 w-5" /></div>
                                    <div>
                                        <div className="font-semibold text-sm">Dimensions</div>
                                        <div className="text-xs text-muted-foreground">120ft x 80ft</div>
                                    </div>
                                </div>
                                <div className="bg-muted p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
                                    <div className="h-10 w-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm"><Lightbulb className="h-5 w-5" /></div>
                                    <div>
                                        <div className="font-semibold text-sm">Lighting</div>
                                        <div className="text-xs text-muted-foreground">200W LED</div>
                                    </div>
                                </div>
                                <div className="bg-muted p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
                                    <div className="h-10 w-10 bg-background rounded-full flex items-center justify-center text-primary shadow-sm"><Users className="h-5 w-5" /></div>
                                    <div>
                                        <div className="font-semibold text-sm">Capacity</div>
                                        <div className="text-xs text-muted-foreground">Up to 14 players</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <hr className="border-border/50" />

                        {/* Amenities Grid */}
                        <div>
                            <h3 className="text-xl font-bold mb-6">Amenities included</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {["Free Parking", "Changing Rooms", "Clean Washrooms", "Drinking Water", "First Aid Kit", "Cafeteria"].map(item => (
                                    <div key={item} className="flex items-center gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-primary" />
                                        <span className="font-medium text-foreground">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <hr className="border-border/50" />

                        {/* Reviews Mock */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold">Reviews</h3>
                                <Button variant="link" className="text-primary hover:text-primary/80">Read all 124 reviews</Button>
                            </div>
                            <div className="flex items-start gap-4 p-6 bg-card border border-border/50 rounded-3xl">
                                <img src="https://ui-avatars.com/api/?name=Samir+K&background=random" alt="Avatar" className="w-12 h-12 rounded-full" />
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="font-semibold">Samir K.</h4>
                                        <span className="text-xs text-muted-foreground">3 days ago</span>
                                    </div>
                                    <div className="flex gap-1 mb-2">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-3 w-3 fill-accent text-accent" />)}
                                    </div>
                                    <p className="text-sm text-foreground/80">
                                        Amazing turf! The grass quality is exceptional and the floodlights are bright. Definitely my go-to place for weekend matches. The staff is polite too.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="lg:col-span-1">
                        <BookingWidget />
                    </div>
                </div>
            </div>
        </div>
    )
}
