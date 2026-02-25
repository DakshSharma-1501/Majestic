'use client';

import { useEffect, useState } from 'react';
import type { City } from '@/types/database';

interface CityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCity: (city: City) => void;
}

const CITY_STORAGE_KEY = 'selected_city';

export function getStoredCity(): City | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(CITY_STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function setStoredCity(city: City): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CITY_STORAGE_KEY, JSON.stringify(city));
}

export default function CityModal({ isOpen, onClose, onSelectCity }: CityModalProps) {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchCities();
    }
  }, [isOpen]);

  const fetchCities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/cities');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch cities');
      }

      setCities(data.cities || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load cities');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCity = (city: City) => {
    setStoredCity(city);
    onSelectCity(city);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-md w-full mx-4 overflow-hidden border border-gray-200 dark:border-gray-800">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Select Your City</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="max-h-96 overflow-y-auto p-2">
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">Loading cities...</p>
            </div>
          )}

          {error && (
            <div className="mx-4 my-4 p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <p className="font-semibold text-red-900 dark:text-red-200 mb-1">Error</p>
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              {error.includes('schema cache') && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                  Please run setup-database.sql in Supabase SQL Editor
                </p>
              )}
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-1 p-2">
              {cities.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  No cities available
                </div>
              ) : (
                cities.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => handleSelectCity(city)}
                    className="w-full text-left px-4 py-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {city.name}
                      </span>
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}