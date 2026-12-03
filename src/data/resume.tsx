import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

const EMAIL = "Muhammad.SabihUlHussnain@usm.edu";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Hello from the Infalytics showcase"
)}&body=${encodeURIComponent(
  "Hi Sabih,\r\n\r\nI saw Infalytics at the showcase.\r\n\r\nName:\r\nCompany:\r\nRole or team:\r\n\r\nI would like to talk about:\r\n\r\nThanks,\r\n"
)}`;

const GITHUB = "https://github.com/MuhammadSabihUlHussnain";
const SITE = "https://muhammadsabihulhussnain.github.io";

export const DATA = {
  name: "Muhammad Sabih Ul Hussnain",
  initials: "MS",
  url: SITE,
  tagline: "CS student at Southern Miss · Founder of Infalytics",
  availability:
    "Open to summer internships, and to full-time roles after I graduate in Spring 2027.",
  description:
    "CS student at Southern Miss and founder of Infalytics, AI analytics for broadcasters. Open to summer internships and full-time roles. Email me.",
  summary: [
    "I am a computer science student at Southern Miss. I am the founder of Infalytics, an AI analyst for TV and radio stations.",
    "I build embedded hardware and AI tools. I also work on EV-charging security research.",
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: EMAIL,
    mailto: MAILTO,
    social: {
      GitHub: {
        name: "GitHub",
        url: GITHUB,
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/muhammad-sabih-ul-hussnain-7109941ab/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: MAILTO,
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Institute for Advanced Analytics and Society (IAAS)",
      org: "The University of Southern Mississippi",
      title: "Student Developer & Researcher",
      dates: "Nov 2026 to Present",
      description: ["I work on OmicsView, the institute's newest product team."],
    },
    {
      company: "SPEN Lab",
      org: "University of Southern Mississippi, part-time",
      title: "Research Assistant",
      dates: "Aug 2025 to Present",
      description: [
        "I work with Dr. Ahmed Sherif on wearable sensing, IoT prototypes, sonar and EV-charging security. I also maintain the lab website.",
        "I reviewed six papers for the lab's survey on authentication for dynamic wireless EV charging. I work on ship detection in side-scan sonar imagery.",
      ],
    },
    {
      company: "Mississippi ITS AI Innovation Hub",
      org: "",
      title: "Intern",
      dates: "Summer 2026",
      description: ["Our work with Mississippi Public Broadcasting began here."],
    },
    {
      company: "Southern Miss RoboSub",
      org: "Underwater vehicle team",
      title: "Team member",
      dates: "2026",
      description: [
        "I am a member of the Southern Miss RoboSub underwater vehicle team. I built the team website.",
        "The IEEE SoutheastCon 2027 robot is listed under Projects.",
      ],
      links: [
        {
          label: "Team website",
          href: `${SITE}/robosub/`,
        },
      ],
    },
  ],

  education: [
    {
      school: "University of Southern Mississippi",
      degree: "B.S. Computer Science, Hattiesburg",
      dates: "Expected Spring 2027",
    },
  ],

  skills: [
    {
      label: "Languages",
      items: ["Python", "C/C++", "JavaScript", "TypeScript", "SQL", "C#"],
    },
    {
      label: "Embedded",
      items: [
        "ESP32",
        "Raspberry Pi",
        "MQTT over TLS",
        "Sensors",
        "Soldering",
        "Fusion 360",
        "3D printing",
      ],
    },
    {
      label: "ML and data",
      items: ["PyTorch", "Ultralytics YOLO", "ONNX", "Microsoft SQL Server", "Stata"],
    },
    {
      label: "Web and cloud",
      items: ["React", "Next.js", "Flask", "AWS", "GitHub Actions"],
    },
  ],

  featured: {
    title: "Infalytics",
    kicker: "Founder · AI analytics for broadcasters",
    href: "https://infalytics.com",
    description: [
      "Infalytics is built so that broadcast staff can ask questions about their own audience data in plain English. They get charts, reports and written findings back, with no SQL.",
      "I am the founder. We are working with Mississippi Public Broadcasting. The work began in summer 2026, during my internship at the Mississippi ITS AI Innovation Hub.",
    ],
    links: [{ label: "Visit infalytics.com", href: "https://infalytics.com" }],
  },

  projects: [
    {
      title: "Sonar Object Detector",
      logo: { src: "/logos/sonar-detector.svg", bare: true },
      dates: "Oct 2026 · Solo project",
      description: [
        "Finds objects in sonar images, in your browser. Images never leave your device.",
        "Test mAP50 is 0.80 out of 1.0 at 416 px, averaged over the 22 classes with test images, on 8,566 held-out images. The page shows each class's own accuracy.",
        "Some classes score lower. Ship, the class I work on, is at 0.33 mAP50. I am working to improve it.",
      ],
      technologies: ["Ultralytics YOLO26s", "ONNX Runtime Web", "JavaScript"],
      links: [
        { label: "Demo", href: `${SITE}/sonar-detector/` },
        { label: "Code", href: `${GITHUB}/sonar-detector` },
      ],
    },
    {
      title: "FaxBridge",
      logo: { src: "/logos/faxbridge.svg", bare: true },
      dates: "Nov 2026 · Hackathon project",
      description: [
        "An AI fax desk for independent pharmacies, built at the VOXO Hatchathon 2026. It reads each incoming fax, sorts it by type and runs safety checks.",
        "The pharmacist decides, and an agent then enters the work in the pharmacy system step by step. The demo uses fictional patients and offices.",
      ],
      technologies: ["Python", "Claude API", "OpenEMR"],
      links: [],
    },
    {
      title: "Daybook",
      logo: { src: "/logos/daybook.svg", bare: true },
      dates: "Oct 2026 · Solo project",
      description: [
        "A daily journal you can type or speak into. It charts where your time and money go. There is no server. Notes are saved to your own Dropbox as Markdown. When you press Refresh, note text goes to the AI you choose.",
      ],
      technologies: ["TypeScript", "React", "Vite", "AI API", "Dropbox"],
      links: [
        { label: "Demo", href: `${SITE}/joplin-trends/?demo` },
        { label: "Code", href: `${GITHUB}/joplin-trends` },
      ],
    },
    {
      title: "Setup Planner for Mazévo",
      logo: { src: "/logos/mazevo.png", bare: true },
      dates: "Oct 2026 · Solo project",
      description: [
        "An unofficial browser extension for event crews. It lists what each room must change before the next booking. It is read only, and nothing leaves the browser.",
      ],
      technologies: ["JavaScript", "Chrome and Safari extension", "MIT license"],
      links: [{ label: "Code", href: `${GITHUB}/mazevo-setup-planner` }],
    },
    {
      title: "Field Survey Drone",
      logo: { src: "/logos/field-survey-drone.svg", bare: true },
      dates: "Fall 2026 · Group project",
      description: [
        "A drone flies a route over a corn field and flags plants that look diseased. The farmer approves or rejects each zone on a map. The drone and the field are simulated. 16 automated tests run on every push.",
        "Made for CSC 424 by five students.",
      ],
      technologies: ["JavaScript", "Three.js", "Node tests", "GitHub Actions"],
      links: [
        { label: "Demo", href: `${SITE}/field-survey-drone/` },
        { label: "Code", href: `${GITHUB}/field-survey-drone` },
      ],
    },
    {
      title: "SoutheastCon 2027 robot",
      logo: { src: "/logos/secon-robot.svg", bare: true },
      dates: "2026 to 2027 · In design and build",
      description: [
        "A robot for the IEEE SoutheastCon 2027 \u201cStock Car Race\u201d hardware competition, to be held on April 17, 2027. It is still in design and build.",
        "So far the work covers the CAD, electrical design, Teensy firmware, Raspberry Pi software and a match simulator.",
      ],
      technologies: ["CadQuery", "Teensy 4.1", "Raspberry Pi", "Python"],
      links: [],
    },
    {
      title: "SPEN Lab website",
      logo: { src: "/logos/spen-lab.png" },
      dates: "Feb 2026",
      description: [
        "The public site for the Security and Privacy of Emerging Networks lab at Southern Miss. I maintain it.",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      links: [
        { label: "spenlab.com", href: "https://spenlab.com" },
        { label: "Code", href: `${GITHUB}/SPEN-LAB` },
      ],
    },
  ],

  research: [
    {
      title: "Heal Sole",
      dates: "2026",
      description: [
        "A smart insole for physiological monitoring and ankle rehabilitation. I did most of the electronics integration and fabrication.",
        "One ESP32 reads heart rate, SpO2 and temperature and drives two DC motors. I took the hardware from a plywood prototype to a 3D-printed enclosure.",
      ],
      citation:
        "Z. Chaudhary, Z. Chaudhary, M. Sabih, P. Bajgai, A. Sherif, and T. Patton. “Heal Sole: A Smart Insole Platform for Physiological Monitoring and Active Ankle Rehabilitation.” IEEE Midwest Symposium on Circuits and Systems (MWSCAS), 2026. Accepted.",
    },
  ],
} as const;
