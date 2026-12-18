import Booking from "@/components/Booking";
import { barbers } from "@/data/barbers";

interface BarberPageProps {
    params: Promise<{name: string}>
}



const BarberPage = async ({params}: BarberPageProps) => {

    const {name} = await params;

    const barber = barbers.find((b) => b.name === name);

    if (!barber){
        return <main className="p-8">No barber by that name</main>
    }

  return (
    <main className="p-8">
          <h1 className="text-3xl font-bold">{barber.name}</h1>
          <p className="mt-2 text-gray-600">{barber.specialty}</p>
          <Booking barber={barber} />
    </main>
  )
}

export default BarberPage