import Image from "next/image";
import CardWrapper from "@/components/cards/card-wrapper";
import CopyPhone from "@/components/copy-phone";

const AboutCard = () => {
  return (
    <CardWrapper>
      <div className="static flex flex-col items-center sm:items-start px-6 py-5 sm:px-8 sm:py-6 gap-6">
        <div className="flex gap-2 sm:gap-6 flex-col items-center sm:justify-start sm:flex-row">
          <div className="relative w-16 h-16 min-w-16 sm:w-24 sm:min-w-24 sm:h-24 p-[2px] z-0 overflow-hidden rounded-full shadow-memoji">
            <Image
              src="/memoji.png"
              alt="Memoji"
              fill
              priority
            />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="font-silka text-2xl sm:text-3xl leading-tight font-medium text-slate-900 dark:text-white">
              Vishvam Agarwal
            </h1>

            <div className="flex flex-col items-start mt-2 text-slate-900 dark:text-white">
              <CopyPhone phone="+91 90458 80678" />
            </div>
          </div>



        </div>

        <p className="dark:text-white text-slate-900 tracking-wide leading-6 text-sm sm:text-base">
          Software Engineer at Fyscal Tech, building <span className="font-semibold text-blue-500">microservices</span> for payments and <span className="font-semibold text-blue-500">anti-money laundering</span>, plus <span className="font-semibold text-blue-500">AI agent workflows</span>.
        </p>


      </div>
    </CardWrapper>
  );
};

export default AboutCard;
