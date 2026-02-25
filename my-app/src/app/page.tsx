import Hero from "@/components/home/Hero"
import CityModal from "@/components/home/CityModal"
import FeaturedTurfs from "@/components/home/FeaturedTurfs"
import NearbyGames from "@/components/home/NearbyGames"

export default function Home() {
  return (
    <>
      <CityModal />
      <Hero />
      <FeaturedTurfs />
      <NearbyGames />
    </>
  )
}