"use client"

import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { ArrowLeft, CheckCircle2, Trophy, Clock, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

type GameFormFields = {
    title: string
    description: string
    sport: string
    skillLevel: string
    totalSlots: number
    costPerPlayer: number
    isFree: boolean
}

export default function CreateGamePage() {
    const [step, setStep] = useState(1)
    const router = useRouter()

    const { register, handleSubmit, watch, formState: { errors } } = useForm<GameFormFields>({
        defaultValues: {
            sport: "football",
            skillLevel: "all",
            isFree: false,
            totalSlots: 10,
            costPerPlayer: 300
        }
    })

    const isFree = watch("isFree")

    const onSubmit = (data: GameFormFields) => {
        console.log(data)
        setStep(3) // Success step
        setTimeout(() => {
            router.push("/games")
        }, 3000)
    }

    return (
        <div className="min-h-screen bg-muted/20 py-8">
            <div className="container mx-auto px-4 max-w-3xl">
                <Button variant="ghost" className="mb-6 -ml-4" onClick={() => router.back()}>
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back
                </Button>

                <div className="bg-card border border-border/50 rounded-[2rem] p-6 md:p-10 shadow-sm relative overflow-hidden">
                    {/* Progress Bar */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-muted">
                        <div
                            className="h-full bg-primary transition-all duration-500 ease-in-out"
                            style={{ width: step === 1 ? "50%" : step === 2 ? "100%" : "100%" }}
                        />
                    </div>

                    <h1 className="text-3xl font-bold mb-2">Host a Game</h1>
                    <p className="text-muted-foreground mb-10">Organize a match and invite players in your city.</p>

                    {step === 1 && (
                        <div className="space-y-8 animate-in slide-in-from-right-10 fade-in duration-500">
                            <div className="space-y-4">
                                <label className="block text-sm font-semibold">Game Title <span className="text-destructive">*</span></label>
                                <Input
                                    {...register("title", { required: true })}
                                    placeholder="e.g. Weekend 5v5 Friendly Match"
                                    className="h-14 rounded-2xl text-lg"
                                />
                                {errors.title && <span className="text-xs text-destructive">Title is required</span>}
                            </div>

                            <div className="space-y-4">
                                <label className="block text-sm font-semibold">Description</label>
                                <textarea
                                    {...register("description")}
                                    placeholder="Tell players about the game, rules, requests..."
                                    className="w-full flex min-h-[120px] rounded-2xl border border-input bg-card px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-shadow"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <label className="block text-sm font-semibold">Select Sport</label>
                                    <select
                                        {...register("sport")}
                                        className="w-full flex h-14 rounded-2xl border border-input bg-card px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                        <option value="football">Football</option>
                                        <option value="cricket">Cricket</option>
                                        <option value="basketball">Basketball</option>
                                    </select>
                                </div>

                                <div className="space-y-4">
                                    <label className="block text-sm font-semibold">Skill Level</label>
                                    <select
                                        {...register("skillLevel")}
                                        className="w-full flex h-14 rounded-2xl border border-input bg-card px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                        <option value="all">All Levels Welcome</option>
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced / Pro</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-6">
                                <Button size="lg" className="w-full h-14 rounded-2xl md:w-auto md:px-12 ml-auto block" onClick={() => setStep(2)}>
                                    Next Step
                                </Button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in slide-in-from-right-10 fade-in duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4 border rounded-2xl p-6">
                                    <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                                        <Users className="h-5 w-5" /> Total Players
                                    </div>
                                    <p className="text-xs text-muted-foreground mb-4">Including yourself, how many players do you need?</p>
                                    <Input
                                        type="number"
                                        {...register("totalSlots", { min: 2, max: 22 })}
                                        className="h-14 rounded-xl text-lg font-bold"
                                    />
                                </div>

                                <div className="space-y-4 border rounded-2xl p-6">
                                    <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                                        <Trophy className="h-5 w-5" /> Cost Per Player
                                    </div>
                                    <p className="text-xs text-muted-foreground mb-4">How much should each player contribute?</p>

                                    <div className="flex items-center gap-4 mb-4">
                                        <input
                                            type="checkbox"
                                            id="isFree"
                                            {...register("isFree")}
                                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                        />
                                        <label htmlFor="isFree" className="text-sm font-medium">This game is free / paid offline</label>
                                    </div>

                                    {!isFree && (
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-muted-foreground">₹</span>
                                            <Input
                                                type="number"
                                                {...register("costPerPlayer")}
                                                className="pl-8 h-12 rounded-xl text-lg font-bold"
                                                disabled={isFree}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="bg-muted p-4 md:p-6 rounded-2xl border border-border flex gap-4">
                                <Clock className="h-6 w-6 text-muted-foreground shrink-0" />
                                <div>
                                    <h4 className="font-semibold text-sm mb-1">Select Time & Turf Next</h4>
                                    <p className="text-xs text-muted-foreground">After creating the game details, you'll select a turf and book the slot. We've simplified this step for the UI demo.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-6">
                                <Button variant="outline" size="lg" className="flex-1 h-14 rounded-2xl" onClick={() => setStep(1)} type="button">
                                    Back
                                </Button>
                                <Button size="lg" className="flex-[2] h-14 rounded-2xl shadow-lg shadow-primary/20" type="submit">
                                    Create & Select Turf
                                </Button>
                            </div>
                        </form>
                    )}

                    {step === 3 && (
                        <div className="py-16 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500">
                            <div className="h-24 w-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                                <CheckCircle2 className="h-12 w-12" />
                            </div>
                            <h2 className="text-3xl font-bold mb-3">Game Created!</h2>
                            <p className="text-muted-foreground">Your game is now live. Redirecting you to the games board...</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    )
}
