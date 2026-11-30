import GetStart from "@/components/clients-page/home/GetStart";
import HeroSection from "@/components/clients-page/home/HeroSection";
import Howworks from "@/components/clients-page/home/HowWorks";
import PlacementPratners from "@/components/clients-page/home/PlacementPartners";
import VacencySection from "@/components/clients-page/home/VacencySection";
import { getJobsSafe } from "@/lib/data/jobs";

export default async function HomePage() {
    const jobs = await getJobsSafe();
  return (
    <>
      <HeroSection />
      <VacencySection jobs={jobs} />
      <PlacementPratners/>
      <Howworks/>
      <GetStart/>
    </>
  );
}

