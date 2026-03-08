import Hero from "@/components/Hero";
import Logos from "@/components/Logos";
import Navbar from "@/components/Navbar";
import Stats from "@/components/Stats";


export default function Home() {
  return (
    <div className="bg-white max-w-480 mx-auto">
<Navbar />
<Hero />
<Logos />
<Stats />
    </div>
  );
}
