import { Card, Section, Tag } from "./shared";

export function MyPart() {
  return (
    <Section id="mypart" kicker="My part" title="What I did on this project">
      <Card className="flex flex-col gap-4 text-sm leading-relaxed">
        <p>
          My role on DWC-FastAuth is code, benchmarks and the Raspberry Pi. That is the title in the work packet I was
          given: &ldquo;Code, Benchmark, and Raspberry Pi Owner&rdquo;. Zohaib Chaudhary led the scheme.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            I run the benchmark on the Raspberry Pi. The packet asked for a build, a passing test run and a valid
            result file from the Pi. The results folder holds them: 51 tests passed, and the benchmark finished.
          </li>
          <li>
            I ran a second, larger sweep on the Pi on 2026-06-25. It doubled each input until a step took over 10
            seconds. All 58 measured points passed.
          </li>
          <li>
            The packet also asked for a desktop-versus-Pi comparison. The Results section above shows both devices
            side by side, with the same code on each.
          </li>
          <li>
            I work with the C++ benchmark and test code in the research package, and I keep the Pi numbers separate
            from the desktop numbers.
          </li>
        </ul>
        <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2">
          <Tag className="mr-2 border-amber-500/40 text-amber-700 dark:text-amber-300">To confirm</Tag>
          My home-page line says I implemented the protocol in Python and wrote its test suite. The code I found for
          this scheme is C++, and it carries Zohaib&apos;s file paths. I could not confirm from the files which parts I
          wrote. I have kept this page to what the files show. Check this before sharing the page.
        </p>
        <p className="text-xs text-muted-foreground">
          Sources: the Packet 2 work packet (2026-06), pi_final_results (2026-06-20), the Pi scalability report
          (2026-06-25).
        </p>
      </Card>
    </Section>
  );
}
