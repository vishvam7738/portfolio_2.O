import CardWrapper from "@/components/cards/card-wrapper";
import classNames from "classnames";

interface Job {
  role: string;
  company: string;
  date: string;
  location: string;
  points: string[];
}

const jobsData: Job[] = [
  {
    role: "Software Engineer",
    company: "Fyscal Tech",
    date: "Jan 2026 – Present",
    location: "Noida, India",
    points: [
      "Improved reliability and efficiency across microservices.",
      "Added gRPC alongside HTTP to cut latency in payment services.",
      "Worked on AML alerts, case management and STR filing.",
      "Created AI agent workflows to automate dev and ops tasks.",
    ],
  },
  {
    role: "SWE Intern",
    company: "Fyscal Tech",
    date: "Oct 2025 – Dec 2025",
    location: "Noida, India",
    points: [
      "Worked across multiple services in a microservices setup.",
      "Built KYC configuration workflows for secure verification.",
      "Integrated AppsFlyer, MoEngage and Google Analytics.",
    ],
  },
  {
    role: "SDE Intern",
    company: "Kayno World Education",
    date: "May 2025 – Sept. 2025",
    location: "Remote",
    points: [
      "Built a student-parent learning platform with Next.js and Payload CMS.",
      "Designed a scalable PostgreSQL backend for dynamic content.",
      "Built reusable components for live editing and role-based access.",
    ],
  },
];

const JobItem = ({ job, active }: { job: Job; active?: boolean }) => {
  const { role, company, date, location, points } = job;

  return (
    <div className="flex flex-col gap-3 dark:text-white text-black">
      <div className="flex justify-between items-start gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg md:text-xl font-medium leading-tight">
            {company}
          </h2>
          <h3 className="text-sm font-medium opacity-65">{role}</h3>
        </div>
        <div className="flex flex-col gap-1 items-end text-right shrink-0 text-xs font-medium">
          <span className={classNames("leading-6", active ? "opacity-80" : "opacity-60")}>
            {date}
          </span>
          <span className="opacity-60">{location}</span>
        </div>
      </div>
      <ul className="list-disc pl-4 flex flex-col gap-2 text-sm leading-relaxed opacity-75">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
};

const JobsCard = () => {
  return (
    <CardWrapper>
      <div className="static h-full flex flex-col gap-6 p-8 justify-start">
        <div className="flex flex-col items-start gap-1">
          <h4 className="text-xs font-medium opacity-60 uppercase">
            1.5 Years
          </h4>
          <h1 className="text-2xl font-medium dark:text-white text-black uppercase opacity-90 text-center">
            Experience
          </h1>
        </div>
        {/* The grid card has a fixed height, so the list scrolls inside it */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Work experience"
          className="relative z-10 flex-1 min-h-0 overflow-y-auto flex flex-col gap-8 pr-3 pb-8 cursor-auto [scrollbar-width:thin] [scrollbar-color:rgba(128,128,128,0.4)_transparent] [mask-image:linear-gradient(to_bottom,black_88%,transparent)]"
        >
          {jobsData.map((job, index) => (
            <JobItem key={`${job.company}-${job.role}`} job={job} active={index === 0} />
          ))}
        </div>
      </div>
    </CardWrapper>
  );
};

export default JobsCard;
