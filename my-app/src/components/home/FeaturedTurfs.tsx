"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Star, MapPin, CarFront, Coffee, Droplets } from "lucide-react"
import { MOCK_TURFS } from "@/lib/mockData"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const AmenityIcon = ({ name }: { name: string }) => {
    switch (name) {
        case "parking": return <CarFront className="h-4 w-4" />
        case "cafeteria": return <Coffee className="h-4 w-4" />
        case "washroom": return <Droplets className="h-4 w-4" />
        default: return <div />
    }
}

export default function FeaturedTurfs() {
    return (
        <section className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-outfit)' }}>
                            Featured Turfs
                        </h2>
                        <p className="text-muted-foreground mt-2">
                            Top-rated sports venues in your city.
                        </p>
                    </div>
                    <Link href="/search" className="text-primary font-medium hover:underline inline-flex items-center gap-1">
                        View All Venues &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {MOCK_TURFS.map((turf) => (
                        <Link key={turf.id} href={`/turf/${turf.id}`}>
                            <Card className="overflow-hidden group cursor-pointer border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 h-full flex flex-col">
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <img
                                        src={turf.image}
                                        alt={turf.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-3 left-3 flex gap-2">
                                        {turf.sports.map(sport => (
                                            <Badge key={sport} variant="glass" className="capitalize backdrop-blur-md">
                                                {sport}
                                            </Badge>
                                        ))}
                                    </div>
                                    <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-md px-2 py-1 rounded-lg text-sm font-semibold shadow-sm flex items-center gap-1">
                                        <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                                        {turf.rating} <span className="text-muted-foreground font-normal text-xs">({turf.reviews})</span>
                                    </div>
                                </div>

                                <CardContent className="p-5 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                                            {turf.name}
                                        </h3>
                                    </div>

                                    <div className="flex items-center text-muted-foreground text-sm mb-4">
                                        <MapPin className="h-3.5 w-3.5 mr-1" />
                                        <span className="line-clamp-1">{turf.address}</span>
                                        <span className="mx-2">•</span>
                                        <span>{turf.distance}</span>
                                    </div>

                                    <div className="flex items-center gap-3 mb-6">
                                        {turf.amenities.slice(0, 3).map(amenity => (
                                            <div key={amenity} className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground" title={amenity}>
                                                <AmenityIcon name={amenity} />
                                            </div>
                                        ))}
                                        {turf.amenities.length > 3 && (
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground text-xs font-medium">
                                                +{turf.amenities.length - 3}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                                        <div>
                                            <span className="text-xs text-muted-foreground">Starting from</span>
                                            <div className="font-bold text-foreground">
                                                ₹{turf.pricePerHour} <span className="text-xs font-normal text-muted-foreground">/ hr</span>
                                            </div>
                                        </div>
                                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/-2000/svg"><path d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.6498 10.6151 7.84212L6.86514 11.8421C6.67627 12.0436 6.35985 12.0538 6.1584 11.8649C5.95694 11.676 5.94673 11.3596 6.1356 11.1581L9.50232 7.5L6.1356 3.84188C5.94673 3.64043 5.95694 3.32401 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
