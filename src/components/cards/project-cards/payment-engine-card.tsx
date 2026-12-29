import Image from "next/image";
import { Badge } from "../../shadcn/Badge";
import SendmessageIcon from "../../lottie-ui/send-message";
import CardWrapper from "../card-wrapper";

const stack = ["Go", "PostgreSQL", "Temporal", "gRPC", "Docker"];

const PaymentEngineCard = () => {
  return (
    <CardWrapper>
      <div className="relative h-full flex flex-col justify-center gap-6 py-4 sm:py-6 px-4 sm:px-8 overflow-hidden">
        <div className="relative flex justify-between w-full h-full items-stretch flex-col">
          <div className="absolute h-full w-full aspect-[578/433] shadow-2xl">
            <Image
              src="/projects/payment-engine.jpg"
              alt="Payment engine crash test: the worker is killed, a new one starts, and the books still match the bank"
              fill
              sizes="(max-width: 799px) 100vw, 600px"
              style={{
                objectFit: "cover",
                objectPosition: "left top",
                borderRadius: "8px"
              }}
            />
          </div>
        </div>
        <div className="flex flex-col items-start gap-1">
          <div className="w-full flex gap-2 items-center">
            <h1 className="text-2xl font-medium dark:text-white text-black uppercase opacity-90">
              Payment Engine
            </h1>
            <SendmessageIcon link="https://github.com/vishvam7738/payment-engine" lottieName="PaymentEngineIcon" />
          </div>
          <p className="text-sm dark:text-white text-black opacity-70">
            Never loses money or charges twice, even if a server crashes.
          </p>
          <div className="flex gap-2 flex-wrap mt-2">
            {stack.map((name) => (
              <Badge key={name} variant="default" className="text-xs">
                {name}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </CardWrapper>
  );
};

export default PaymentEngineCard;
