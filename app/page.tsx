import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { barbers } from "@/data/barbers";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
  <main className="p-8">
    <h1 className="text-3xl font-bold">Hair Force One</h1>

    <Carousel className="mx-14 mt-8 max-w-xl">
      <CarouselContent>
      {
        barbers.map((barber) => (
         <CarouselItem key={barber.name} className="basis-1/2">
            <Link href={`/barbers/${barber.name}`} className="block border p-6">{barber.name}</Link>
          
            <span className="ml-2 text-gray-600">{barber.specialty}</span>
          </CarouselItem>
        ))
      }
      </CarouselContent>
      <CarouselPrevious/>
      <CarouselNext/>
    </Carousel>
  </main>
  );
}
