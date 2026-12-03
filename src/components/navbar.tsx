import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { DATA } from "@/data/resume";

const itemClass =
  "rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition-colors";

export default function Navbar() {
  const social = DATA.contact.social;
  const links = [
    ...DATA.navbar.map((n) => ({ label: n.label, href: n.href, Icon: n.icon })),
    { label: "Email", href: social.Email.url, Icon: social.Email.icon },
    { label: "GitHub", href: social.GitHub.url, Icon: social.GitHub.icon },
    { label: "LinkedIn", href: social.LinkedIn.url, Icon: social.LinkedIn.icon },
  ];
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <Dock
        magnification={54}
        className="pointer-events-auto relative mx-auto flex h-[62px] w-fit items-center gap-1.5 border bg-card/90 p-2 shadow-[0_0_10px_3px] shadow-primary/5 backdrop-blur-xl"
      >
        {links.map(({ label, href, Icon }, i) => {
          const external = href.startsWith("http");
          return (
            <span key={label} className="contents">
              {i === 1 ? (
                <Separator orientation="vertical" className="mx-0.5 h-6 w-px bg-border" />
              ) : null}
              <a
                href={href}
                aria-label={label}
                title={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <DockIcon className={itemClass}>
                  <Icon className="size-full" />
                </DockIcon>
              </a>
            </span>
          );
        })}
        <Separator orientation="vertical" className="mx-0.5 h-6 w-px bg-border" />
        <DockIcon className={itemClass}>
          <ModeToggle className="absolute inset-0 size-full cursor-pointer rounded-3xl" />
        </DockIcon>
      </Dock>
    </div>
  );
}
