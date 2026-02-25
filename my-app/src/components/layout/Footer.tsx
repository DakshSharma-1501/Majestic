import React from "react"
import Link from "next/link"

export default function Footer() {
    return (
        <footer className="w-full border-t bg-background pt-12 pb-24 md:pb-12 text-muted-foreground">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <span className="text-lg font-bold">M</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-foreground">
                                Majestic<span className="text-primary">Turf</span>
                            </span>
                        </Link>
                        <p className="text-sm">
                            Book your game. Find your squad. The best sports venues in your city.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Cities</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">Mumbai</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Delhi</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Bangalore</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Partner with us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Support</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-border/40 text-sm text-center">
                    <p>&copy; {new Date().getFullYear()} Majestic Turf. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
