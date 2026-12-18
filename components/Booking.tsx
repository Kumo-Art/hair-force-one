"use client";

import { Barber } from "@/types/barber";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";

interface BookingProps {
    barber: Barber
}


const Booking = ({barber}: BookingProps) => {

  const [slot, setSlot] = useState("");
  const [counter, setCounter] = useState(0);

  console.log("component is rendering.......")

  useEffect(() => {
    console.log("   useEffect running......");
  }, [slot]);

  return (
    <div className="mt-6">
        <p className="font-bold">Pick a time</p>
        <div className="mt-2 flex gap-2">
            {
                barber.slots.map((time) => (
                    <Button key={time}
                      onClick={() => {setSlot(time)
                        setCounter(counter + 1);
                      }}
                      variant={slot === time ? "secondary" : "default"}
                    >
                        {time}
                    </Button>
                ))
            }
        </div>
    </div>
  )
}

export default Booking