import CardWrapper from "./card-wrapper";
import Image from "next/image";

const MapCard = () => {
  return (
    <CardWrapper>
      <Image
        className="h-full w-full rounded-3xl object-cover"
        src="/map.jpg"
        alt="Map of Noida, India"
        width={600}
        height={450}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white/70 pointer-events-none [text-shadow:0_0_6px_#0f151e,0_0_12px_#0f151e]">
        <span className="font-silka text-3xl font-medium leading-tight">Noida</span>
        <span lang="hi" className="text-xl font-medium leading-snug">नोएडा</span>
      </div>
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2 right-4 z-10 text-[9px] leading-none text-white/40 hover:text-white/70"
      >
        © OpenStreetMap
      </a>
    </CardWrapper>
  );
};

export default MapCard;
