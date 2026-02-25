export const MOCK_TURFS = [
    {
        id: "1",
        name: "Greenfield Sports Arena",
        city: "Mumbai",
        rating: 4.8,
        reviews: 124,
        pricePerHour: 1500,
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&q=80",
        amenities: ["parking", "washroom", "floodlights", "cafeteria"],
        sports: ["football", "cricket"],
        address: "Andheri West, Mumbai",
        distance: "2.5 km",
    },
    {
        id: "2",
        name: "The Kickoff Turf",
        city: "Mumbai",
        rating: 4.6,
        reviews: 89,
        pricePerHour: 1200,
        image: "https://images.unsplash.com/photo-1518605368461-1ee7e53f06fa?w=800&q=80",
        amenities: ["parking", "changing-room", "floodlights"],
        sports: ["football"],
        address: "Bandra, Mumbai",
        distance: "4.1 km",
    },
    {
        id: "3",
        name: "Skyline Turf & Cafe",
        city: "Delhi",
        rating: 4.9,
        reviews: 210,
        pricePerHour: 1800,
        image: "https://images.unsplash.com/photo-1459865264687-595d652de77e?w=800&q=80",
        amenities: ["parking", "cafeteria", "floodlights", "equipment"],
        sports: ["football", "tennis"],
        address: "Vasant Kunj, Delhi",
        distance: "1.2 km",
    },
    {
        id: "4",
        name: "Apex Arena",
        city: "Bangalore",
        rating: 4.7,
        reviews: 156,
        pricePerHour: 1400,
        image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80",
        amenities: ["parking", "washroom", "floodlights"],
        sports: ["cricket", "basketball", "football"],
        address: "Koramangala, Bangalore",
        distance: "3.8 km",
    },
];

export const MOCK_GAMES = [
    {
        id: "g1",
        title: "Weekend 5v5 Friendly",
        turfName: "Greenfield Sports Arena",
        date: "Sat, 28 Oct",
        time: "19:00 - 20:00",
        sport: "Football",
        skillLevel: "Intermediate",
        isFree: false,
        costPerPlayer: 300,
        playersJoined: 7,
        totalSpots: 10,
        organizer: {
            name: "Rahul M.",
            avatar: "https://ui-avatars.com/api/?name=Rahul+M&background=10B981&color=fff"
        }
    },
    {
        id: "g2",
        title: "Morning Box Cricket",
        turfName: "Apex Arena",
        date: "Sun, 29 Oct",
        time: "07:00 - 09:00",
        sport: "Cricket",
        skillLevel: "Beginner",
        isFree: false,
        costPerPlayer: 250,
        playersJoined: 10,
        totalSpots: 14,
        organizer: {
            name: "Amit S.",
            avatar: "https://ui-avatars.com/api/?name=Amit+S&background=3B82F6&color=fff"
        }
    },
    {
        id: "g3",
        title: "Casual Pickup Game",
        turfName: "The Kickoff Turf",
        date: "Tonight",
        time: "21:00 - 22:00",
        sport: "Football",
        skillLevel: "All Levels",
        isFree: true,
        costPerPlayer: 0,
        playersJoined: 11,
        totalSpots: 14,
        organizer: {
            name: "Vikram K.",
            avatar: "https://ui-avatars.com/api/?name=Vikram+K&background=F59E0B&color=fff"
        }
    }
];

export const MOCK_CITIES = [
    "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune", "Chennai", "Kolkata", "Ahmedabad"
];

export const MOCK_NOTIFICATIONS = [
    {
        id: "n1",
        title: "Booking Confirmed! 🎉",
        message: "Your booking for Greenfield Sports Arena on 28th Oct is confirmed.",
        time: "2 hours ago",
        read: false,
        type: "booking"
    },
    {
        id: "n2",
        title: "Game filling up fast",
        message: "2 spots left in 'Weekend 5v5 Friendly'. Hurry up!",
        time: "5 hours ago",
        read: false,
        type: "game"
    },
    {
        id: "n3",
        title: "Welcome to Majestic Turf",
        message: "Get 20% off your first booking using code WELCOME20.",
        time: "1 day ago",
        read: true,
        type: "promo"
    }
];
