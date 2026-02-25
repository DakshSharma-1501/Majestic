"use client"

import React from "react"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts"

const data = [
    { time: "06:00", active: 20 },
    { time: "09:00", active: 40 },
    { time: "12:00", active: 15 },
    { time: "15:00", active: 35 },
    { time: "18:00", active: 95 },
    { time: "21:00", active: 100 },
    { time: "00:00", active: 60 },
]

export default function OccupancyChart() {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <XAxis
                        dataKey="time"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#888888' }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#888888' }}
                        tickFormatter={(v) => `${v}%`}
                    />
                    <CartesianGrid vertical={false} stroke="#333333" strokeDasharray="3 3" opacity={0.2} />
                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                        formatter={(value: any) => [`${value}%`, "Occupancy"]}
                    />
                    <Bar dataKey="active" radius={[4, 4, 0, 0]} animationDuration={1500}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.active > 80 ? '#F97316' : '#3B82F6'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
