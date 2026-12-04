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
      id: "iaas",
      company: "Institute for Advanced Analytics and Society (IAAS)",
      org: "The University of Southern Mississippi",
      title: "Student Developer & Researcher",
      dates: "Nov 2026 to Present",
      summary:
        "I work on OmicsView, the institute's newest product team. OmicsView makes public marine sequencing data searchable by place, time and depth.",
      more: [
        "Fixed how the data harvest reads dates and coordinates. The fix is merged.",
        "Measuring where data packages slow down as they grow, and designing a way to lift the current size limit.",
        "Learning the institute's data platforms and bringing the same kinds of features to OmicsView.",
      ],
      tags: ["SQL", "Python", "Data pipelines"],
    },
    {
      id: "spen-lab-work",
      company: "SPEN Lab",
      org: "University of Southern Mississippi, part-time",
      title: "Research Assistant",
      dates: "Aug 2025 to Present",
      summary:
        "I work with Dr. Ahmed Sherif on wearable sensing, IoT prototypes, sonar and EV-charging security. I also maintain the lab website.",
      see: {
        before: "My sonar shipwreck research is under",
        label: "Research",
        href: "#research",
      },
      more: [
        "I reviewed six papers for the lab's survey on authentication for dynamic wireless EV charging. I work on ship detection in side-scan sonar imagery.",
      ],
    },
    {
      id: "its-hub",
      company: "Mississippi ITS AI Innovation Hub",
      org: "",
      title: "Intern",
      dates: "Summer 2026",
      summary: "Our work with Mississippi Public Broadcasting began here.",
    },
    {
      id: "robosub",
      company: "Southern Miss RoboSub",
      org: "Underwater vehicle team",
      title: "Team member",
      dates: "2026",
      summary:
        "I am a member of the Southern Miss RoboSub underwater vehicle team. I built the team website.",
      see: {
        before: "The IEEE SoutheastCon 2027 robot is listed under",
        label: "Projects",
        href: "#robot",
      },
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

  now: [
    {
      title: "Founder, Infalytics",
      line: "An AI analyst for TV and radio stations. Working with Mississippi Public Broadcasting.",
      href: "#infalytics",
      logo: {
        src: "/infalytics-mark.svg",
        srcDark: "/infalytics-mark-reverse.svg",
      },
    },
    {
      title: "Student developer, OmicsView at IAAS",
      line: "Making public marine sequencing data searchable by place, time and depth.",
      href: "#iaas",
      logo: { initials: "OV" },
    },
    {
      title: "Sonar shipwreck research, SPEN Lab",
      line: "Training vision models to find shipwrecks in side-scan sonar images.",
      href: "#sonar-research",
      logo: { src: "/logos/sonar-detector.svg", bare: true },
    },
    {
      title: "SoutheastCon 2027 robot",
      line: "In design and build for the April 2027 competition.",
      href: "#robot",
      logo: { src: "/logos/secon-robot.svg", bare: true },
    },
  ],

  heroBuilds: [
    "an AI analyst for TV stations",
    "sonar object detectors",
    "EV-charging security",
    "a competition robot",
  ],

  filters: [
    { id: "all", label: "All" },
    { id: "ai", label: "AI and ML" },
    { id: "hardware", label: "Hardware" },
    { id: "web", label: "Web" },
    { id: "research", label: "Research" },
  ],

  featured: {
    id: "infalytics",
    title: "Infalytics",
    categories: ["ai", "web"],
    kicker: "Founder · AI analytics for broadcasters",
    href: "https://infalytics.com",
    image: {
      src: "/shots/infalytics.jpg",
      alt: "Screenshot of the Infalytics website. It shows an example impact report dashboard for a public media station, built with demo data.",
    },
    summary:
      "Broadcast staff ask questions about their own audience data in plain English and get charts, reports and written findings back, with no SQL.",
    proof: "We are working with Mississippi Public Broadcasting.",
    more: [
      "I am the founder. The work began in summer 2026, during my internship at the Mississippi ITS AI Innovation Hub.",
    ],
    links: [{ label: "Visit infalytics.com", href: "https://infalytics.com" }],
  },

  projects: [
    {
      id: "sonar-detector",
      title: "Sonar Object Detector",
      categories: ["ai", "research"],
      tryIt: { href: `${SITE}/sonar-detector/`, title: "Sonar Object Detector demo", download: "38 MB" },
      logo: { src: "/logos/sonar-detector.svg", bare: true },
      dates: "Oct 2026 · Solo project",
      image: {
        src: "/shots/sonar-detector.jpg",
        alt: "Screenshot of the Sonar Object Detector web app. A sonar image has red boxes around six detected fish, each with a confidence score.",
      },
      summary: "Finds objects in sonar images, in your browser.",
      proof: "Test mAP50 is 0.80 out of 1.0 on 8,566 held-out images.",
      more: [
        "Images never leave your device.",
        "The score is measured at 416 px and averaged over the 22 classes with test images. The page shows each class's own accuracy.",
        "Some classes score lower. Ship, the class I work on, is at 0.33 mAP50. I am working to improve it.",
      ],
      technologies: ["Ultralytics YOLO26s", "ONNX Runtime Web", "JavaScript"],
      links: [
        { label: "Demo", href: `${SITE}/sonar-detector/` },
        { label: "Code", href: `${GITHUB}/sonar-detector` },
      ],
    },
    {
      id: "faxbridge",
      title: "FaxBridge",
      categories: ["ai"],
      logo: { src: "/logos/faxbridge.svg", bare: true },
      dates: "Nov 2026 · Hackathon project",
      summary:
        "An AI fax desk for independent pharmacies, built at the VOXO Hatchathon 2026.",
      proof: "It reads each incoming fax, sorts it by type and runs safety checks.",
      more: [
        "The pharmacist decides, and an agent then enters the work in the pharmacy system step by step. The demo uses fictional patients and offices.",
      ],
      technologies: ["Python", "Claude API", "OpenEMR"],
      links: [],
    },
    {
      id: "daybook",
      title: "Daybook",
      categories: ["web", "ai"],
      tryIt: { href: `${SITE}/joplin-trends/?demo`, title: "Daybook demo" },
      logo: { src: "/logos/daybook.svg", bare: true },
      dates: "Oct 2026 · Solo project",
      image: {
        src: "/shots/daybook.jpg",
        alt: "Screenshot of the Daybook web app in demo mode. A stacked bar chart shows hours per week by activity, using sample data.",
      },
      summary:
        "A daily journal you can type or speak into, with charts of where your time and money go.",
      proof: "There is no server. Notes are saved to your own Dropbox as Markdown.",
      more: ["When you press Refresh, note text goes to the AI you choose."],
      technologies: ["TypeScript", "React", "Vite", "AI API", "Dropbox"],
      links: [
        { label: "Demo", href: `${SITE}/joplin-trends/?demo` },
        { label: "Code", href: `${GITHUB}/joplin-trends` },
      ],
    },
    {
      id: "mazevo",
      title: "Setup Planner for Mazévo",
      categories: ["web"],
      logo: { src: "/logos/mazevo.png", bare: true },
      dates: "Oct 2026 · Solo project",
      summary:
        "An unofficial browser extension for event crews, listing what each room must change before the next booking.",
      proof: "It is read only, and nothing leaves the browser.",
      technologies: ["JavaScript", "Chrome and Safari extension", "MIT license"],
      links: [{ label: "Code", href: `${GITHUB}/mazevo-setup-planner` }],
    },
    {
      id: "field-survey-drone",
      title: "Field Survey Drone",
      categories: ["web"],
      tryIt: { href: `${SITE}/field-survey-drone/`, title: "Field Survey Drone demo" },
      logo: { src: "/logos/field-survey-drone.svg", bare: true },
      dates: "Fall 2026 · Group project",
      image: {
        src: "/shots/field-survey-drone.jpg",
        alt: "Screenshot of the Field Survey Drone planner. A grid map of a simulated corn field shows a numbered flight route and patches of diseased plants.",
      },
      summary:
        "A simulated drone flies a route over a corn field and flags plants that look diseased.",
      proof: "16 automated tests run on every push.",
      more: [
        "The farmer approves or rejects each zone on a map. The field is simulated too.",
        "Made for CSC 424 by five students.",
      ],
      technologies: ["JavaScript", "Three.js", "Node tests", "GitHub Actions"],
      links: [
        { label: "Demo", href: `${SITE}/field-survey-drone/` },
        { label: "Code", href: `${GITHUB}/field-survey-drone` },
      ],
    },
    {
      id: "robot",
      title: "SoutheastCon 2027 robot",
      categories: ["hardware"],
      logo: { src: "/logos/secon-robot.svg", bare: true },
      dates: "2026 to 2027 · In design and build",
      summary:
        "A robot for the IEEE SoutheastCon 2027 \u201cStock Car Race\u201d hardware competition, to be held on April 17, 2027.",
      proof:
        "So far the work covers the CAD, electrical design, Teensy firmware, Raspberry Pi software and a match simulator.",
      technologies: ["CadQuery", "Teensy 4.1", "Raspberry Pi", "Python"],
      links: [],
    },
    {
      id: "spen-lab-site",
      title: "SPEN Lab website",
      categories: ["web"],
      logo: { src: "/logos/spen-lab.png" },
      dates: "Feb 2026",
      image: {
        src: "/shots/spen-lab.jpg",
        alt: "Screenshot of the SPEN Lab website home page, with a campus gate photo and the title Welcome to SPEN Lab.",
      },
      summary:
        "The public site for the Security and Privacy of Emerging Networks lab at Southern Miss. I maintain it.",
      technologies: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      links: [
        { label: "spenlab.com", href: "https://spenlab.com" },
        { label: "Code", href: `${GITHUB}/SPEN-LAB` },
      ],
    },
  ],

  research: [
    {
      id: "sonar-research",
      title: "Shipwreck Detection in Side-Scan Sonar",
      line: "SPEN Lab, 2026 \u00b7 In progress",
      page: { label: "See the detector", href: "#sonar-detector" },
      summary:
        "Side-scan sonar maps the seabed with sound. I train vision models to find shipwrecks in those images.",
      more: [
        "I do this work in Dr. Ahmed Sherif's SPEN Lab. My baseline is YOLO26s, trained on 65,735 images from 9 public sonar datasets.",
        "Over all classes it scores 0.80 mAP50. Ships score only 0.33, and that gap is what I am working on.",
        "In the shipwreck dataset, the test wrecks come from 13 sites that never appear in training. So the model must find wrecks in places it has not seen.",
        "Next, I compare RF-DETR-M with the baseline, using 10-fold grouped cross-validation on Kaggle.",
      ],
      tags: ["YOLO26", "RF-DETR", "Computer vision", "Kaggle"],
    },
    {
      id: "heal-sole",
      title: "Heal Sole",
      line: "2026",
      page: { label: "Explore the paper", href: "/research/heal-sole/" },
      summary:
        "A smart insole for physiological monitoring and ankle rehabilitation. I did most of the electronics integration and fabrication.",
      more: [
        "One ESP32 reads heart rate, SpO2 and temperature and drives two DC motors. I took the hardware from a plywood prototype to a 3D-printed enclosure.",
      ],
      citation:
        "Z. Chaudhary, Z. Chaudhary, M. Sabih, P. Bajgai, A. Sherif, and T. Patton. \u201cHeal Sole: A Smart Insole Platform for Physiological Monitoring and Active Ankle Rehabilitation.\u201d IEEE Midwest Symposium on Circuits and Systems (MWSCAS), 2026. Accepted.",
    },
  ],
} as const;
