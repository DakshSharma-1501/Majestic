'use client';

import Link from 'next/link';
import type { Turf, TurfImage } from '@/types/database';

interface TurfCardProps {
  turf: Turf & { images?: TurfImage[] };
}

export default function TurfCard({ turf }: TurfCardProps) {
  const imageUrl =
    turf.images && turf.images.length > 0
      ? turf.images[0].image_url
      : 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop';

  return (
    <Link href={`/turf/${turf.id}`}>
      <div className="group bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-800">
        {/* Image Container */}
        <div className="relative h-64 w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
          <img
            src={imageUrl}
            alt={turf.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Price Badge */}
          <div className="absolute top-4 right-4 px-4 py-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              ₹{turf.price_per_slot}
            </span>
            <span className="text-xs text-gray-600 dark:text-gray-400 ml-1">/slot</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {turf.name}
          </h3>
          
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm">{turf.location}</span>
          </div>

          {/* Facilities */}
          {turf.facilities && turf.facilities.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {turf.facilities.slice(0, 3).map((facility, index) => (
                <span
                  key={index}
                  className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium"
                >
                  {facility}
                </span>
              ))}
              {turf.facilities.length > 3 && (
                <span className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium">
                  +{turf.facilities.length - 3}
                </span>
              )}
            </div>
          )}

          {/* CTA Button */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
            <span className="text-sm text-gray-500 dark:text-gray-400">View Details</span>
            <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}