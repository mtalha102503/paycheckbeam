import Link from "next/link";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";

const faqs: FaqItem[] = [
  {
    q: "How do I calculate overtime pay?",
    a: "First find your regular rate: total pay for the workweek (minus the few payments the FLSA excludes) divided by total hours actually worked. Then multiply the hours over 40 by 1.5 times that rate. For example, at $20 an hour for 45 hours: 40 hours at $20 is $800, plus 5 overtime hours at $30 is $150, for $950 that week.",
  },
  {
    q: "Is overtime always time-and-a-half, or can it be double time?",
    a: "Federal law only requires time-and-a-half (1.5 times your regular rate) for hours over 40 in a workweek. Double time is not a federal rule. California is the only state that requires it by law: 2 times the regular rate after 12 hours in a workday, and after 8 hours on the seventh consecutive day of a workweek. Anywhere else, double time comes only from your employer's policy or a union contract.",
  },
  {
    q: "Do I get overtime for working weekends or holidays?",
    a: "Not automatically. The FLSA counts hours, not days: only hours over 40 in a workweek earn overtime. A Saturday shift is overtime only if it pushes your week's worked hours past 40, and a holiday you work counts like any other day. Paid time off does not count at all — vacation, sick, and holiday pay are not hours worked, so they do not move you toward the 40.",
  },
  {
    q: "I am paid a salary. Does that mean I do not get overtime?",
    a: "No. Being salaried does not by itself make you exempt. To be exempt under the executive, administrative, or professional exemptions, your job duties must meet the Department of Labor's tests and you must be paid at least $684 a week on a salary basis. If either test fails, you are non-exempt and owed overtime even though you are salaried.",
  },
  {
    q: "Does paid time off count toward the 40 hours?",
    a: "No. Only hours you actually work count. If you take Monday off on 8 hours of paid vacation and then work 35 hours Tuesday through Friday, your paycheck shows 43 paid hours but your overtime calculation sees 35 — no overtime is owed. Your employer can choose to count PTO by policy, but federal law does not require it.",
  },
  {
    q: "Is overtime pay tax-free now?",
    a: "No. The 2026 'no tax on overtime' rule is a federal income-tax deduction, not an exclusion: your overtime stays in your gross income, and Social Security and Medicare tax still apply to all of it. Only the premium half of FLSA-required overtime is deductible — the 0.5 times your regular rate on hours over 40 — up to $12,500 a year ($25,000 on a joint return), phasing out above $150,000 of MAGI ($300,000 joint). You claim it on Schedule 1-A when you file, not through your paycheck.",
  },
  {
    q: "Why is my W-2 Box 12 code TT smaller than my overtime pay?",
    a: "Code TT reports only the qualified overtime — the premium half of your FLSA-required overtime, not the full 1.5 times. If you earned $15,600 in overtime pay in a year at time-and-a-half, about a third of it ($5,200) is the premium, and that is roughly what code TT shows. The $12,500 cap is applied separately on your tax return.",
  },
  {
    q: "My W-2 code TT looks wrong or is missing. What do I do?",
    a: "Ask your employer for a corrected W-2 (Form W-2c). For tax years after 2025, you can only deduct what is reported in Box 12, code TT — your own records cannot substitute for it, and a substitute W-2 (Form 4852) does not satisfy the rule. If the amount is overstated, you may only use the amount you were actually paid.",
  },
  {
    q: "Does the PaycheckBeam calculator include the overtime tax deduction?",
    a: "No. The calculator estimates your paycheck: gross pay, withholding, Social Security, Medicare, and net pay. The overtime deduction is claimed on your tax return, not through withholding, so it does not change any paycheck line. Your employer can only reduce your withholding if you give them a new W-4 that accounts for the expected deduction.",
  },
  {
    q: "How is overtime calculated for tipped workers?",
    a: "On the full minimum wage, not the $2.13 cash wage. If your employer takes the tip credit, your regular rate for overtime is the full federal minimum wage of $7.25 an hour, so overtime pays $10.88 an hour at time-and-a-half. The tip credit cannot be larger on an overtime hour than on a straight-time hour (DOL Fact Sheet #15).",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-slate-50">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-bold text-slate-900">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border-t border-slate-200 px-4 py-3 leading-relaxed text-slate-600 ${
                    j === 0 ? "font-semibold text-slate-900" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HowToCalculateOvertimePay() {
  return (
    <>
      <p className="mt-6 leading-relaxed text-slate-600">
        Overtime pay is the premium your employer owes when you work
        past 40 hours in a workweek — at least time-and-a-half your
        regular rate. The math looks simple until you meet the regular
        rate: it is not always your hourly wage, and for salaried
        workers it has to be worked out from the salary. This guide
        does the math in the open, with worked examples for an hourly
        worker, a worker at two rates, and a salaried worker — then
        covers the states that pay overtime by the day, and the 2026
        no-tax-on-overtime deduction, where only the premium half
        counts. Every figure comes from the U.S. Department of Labor
        or the IRS. The overtime pay calculator linked at the end of
        this guide runs on the same rules, so you can check your own
        numbers against every example below.
      </p>

      <div className="mt-6 rounded-2xl border border-blue-600/30 bg-blue-50 p-5">
        <p className="text-sm font-extrabold uppercase tracking-wide text-blue-700">
          Short answer
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          <strong>Overtime = hours over 40 in a workweek × 1.5 × your
          regular rate.</strong> Your regular rate is your total pay
          for the week divided by your total hours actually worked. A
          $20-an-hour worker who works 45 hours earns $950 that week:
          40 hours at $20 ($800) plus 5 overtime hours at $30 ($150).
          And the 2026 tax break is narrower than its name: only the
          premium half — the extra $10 an hour on those 5 hours, or
          $50 a week — is deductible, up to $12,500 a year.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What overtime pay is
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Under the Fair Labor Standards Act (FLSA), covered non-exempt
        employees must be paid at least one and one-half times their
        regular rate of pay for hours worked over 40 in a workweek.
        That is the whole federal rule in one sentence — but three
        words in it do most of the work: <strong>workweek</strong>,{" "}
        <strong>regular rate</strong>, and{" "}
        <strong>non-exempt</strong>.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        A <strong>workweek</strong> is a fixed, regularly recurring
        period of 168 hours — seven consecutive 24-hour periods. It
        need not be the calendar week; it can begin on any day and at
        any hour, and different workweeks can be set for different
        employees. What it cannot do is move: averaging hours over two
        or more weeks is not permitted. Work 50 hours one week and 30
        the next and you are owed 10 hours of overtime for the first
        week, even though the two weeks average 40. Overtime earned in
        a workweek is normally paid on the regular payday for the pay
        period in which the wages were earned.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        There is no federal limit on how many hours your employer can
        schedule — the FLSA sets no maximum for workers aged 16 and
        older. And there is no federal overtime for Saturdays, Sundays,
        or holidays as such. A weekend or holiday shift earns overtime
        only if it pushes your total hours worked for the week past 40.
        The same goes for paid time off: vacation, sick, and holiday
        pay are not hours worked, so they do not count toward the 40 —
        the Department of Labor&apos;s own guidance is explicit that
        paid time off, even though you are paid for it, need not be
        included in total hours worked for overtime purposes.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Two more protections are worth knowing. Overtime pay{" "}
        <strong>cannot be waived</strong> — not by agreement, not by a
        policy that only 8 hours a day or 40 hours a week count as
        working time, and not by an announcement that unauthorized
        overtime will not be paid. If you worked the hours, the pay is
        owed. And a flat sum paid for overtime, regardless of how many
        overtime hours were actually worked, does not qualify as an
        overtime premium at all.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Who qualifies: non-exempt vs exempt
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Overtime is owed to <strong>non-exempt</strong> employees —
        workers who are covered by the FLSA and not exempt from its
        overtime requirement. Exempt workers get no federal overtime,
        however many hours they work. The best-known exemptions are
        the &ldquo;white-collar&rdquo; ones for executive,
        administrative, and professional employees, plus outside sales
        and certain computer employees. To qualify, an employee must
        meet <strong>both</strong> a duties test (what the job
        actually involves) and a salary test (how the employee is
        paid). Job titles do not decide anything: a &ldquo;manager&rdquo;
        who spends the day doing the same hourly work as everyone else
        is not exempt because of the title.
      </p>
      <Table
        headers={["Exemption", "Salary test (2026)", "Duties test in one line"]}
        rows={[
          ["Executive", "At least $684/week on a salary basis", "Primary duty is managing the enterprise or a recognized department, and customarily directs 2+ full-time employees"],
          ["Administrative", "At least $684/week on a salary or fee basis", "Primary duty is office or non-manual work directly related to management or general business operations"],
          ["Professional (learned/creative)", "At least $684/week on a salary or fee basis", "Primary duty requires advanced knowledge in a field of science or learning, or original/creative work"],
          ["Computer", "$684/week salary/fee, or at least $27.63/hour", "Primary duty is systems analysis, programming, or software engineering as defined in the regulations"],
          ["Highly compensated", "Total annual compensation of at least $107,432 (including $684/week salary/fee)", "Customarily and regularly performs at least one exempt EAP duty"],
          ["Outside sales", "No salary test", "Primary duty is making sales or obtaining orders away from the employer's place of business"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        The $684-a-week figure ($35,568 a year) is the 2019 threshold,
        and it is the one in force now. The Department of Labor tried
        to raise it in 2024 — to $844 a week, then $1,128 — but a
        federal court in Texas vacated that rule nationwide on
        November 15, 2024, and the Department formally removed the
        2024 text from the regulations on May 15, 2026, restoring the
        2019 levels. The salary test does not apply at all to outside
        sales employees, teachers, or employees practicing law or
        medicine.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Other exemptions cover narrower groups: certain commissioned
        employees of retail or service establishments, employees of
        motor carriers, railroads, and air carriers, taxi drivers,
        seamen, certain agricultural employees, and employees of
        seasonal amusement or recreational establishments. One
        edge case the IRS flags: an employee who owns at least a
        bona fide 20-percent equity interest in the business and is
        actively engaged in its management is treated as a bona fide
        executive, and so is overtime-ineligible. If you are unsure
        whether you are exempt, the duties test matters more than the
        pay test — and the Department of Labor&apos;s Fact Sheet #17A
        walks through each exemption in full.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The regular rate: the number the whole calculation turns on
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Your regular rate is not necessarily your hourly wage. It is
        your average hourly rate for the week: total pay for
        employment in the workweek, minus the few payments the FLSA
        excludes, divided by the total number of hours actually
        worked. It cannot be less than the minimum wage, and it
        cannot be fixed by agreement — an employer cannot simply
        declare a lower rate for overtime purposes.
      </p>
      <Table
        headers={["Payment", "In the regular rate?", "Why"]}
        rows={[
          ["Hourly wages, salary, piece-rate and commission earnings", "Yes", "All remuneration for employment, unless the FLSA excludes it"],
          ["Non-discretionary bonuses (production, attendance)", "Yes", "Promised or earned by performance; they are pay for the work"],
          ["Shift differentials for night or weekend work (for example, +$2 an hour)", "Yes", "Part of the pay for the hours worked"],
          ["True premiums of at least 1.5x for Saturday, Sunday or holiday work", "No", "Excluded by the FLSA — they are overtime premiums, not straight-time pay"],
          ["Discretionary bonuses", "No", "The employer decides both whether to pay and how much, after the fact"],
          ["Gifts and payments in the nature of gifts", "No", "Not pay for work performed"],
          ["Reimbursements for expenses incurred for the employer", "No", "Not compensation for work"],
          ["True overtime premiums (e.g. 1.5x already paid for hours over 40)", "No", "The premium itself is not straight-time pay"],
          ["Pay for time not worked (vacation, holidays, sick leave)", "No", "Not pay for hours actually worked"],
          ["Non-cash pay (meals, lodging, goods)", "Yes, at reasonable cost or fair value", "Must be included in the regular rate"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        The practical consequence: a bonus or a shift differential
        raises your regular rate, which raises your overtime rate too.
        And if you work at two or more rates in one week — say $18 an
        hour on the floor and $24 an hour on a machine — the regular
        rate is the <strong>weighted average</strong>: all earnings
        added together, divided by all hours worked. There is one
        alternative the law allows: under section 7(g)(2) of the FLSA,
        overtime can instead be figured at one and one-half times the
        hourly rate in effect when the overtime work was performed,
        under the conditions in 29 CFR 778.415 through 778.421.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        How to calculate overtime pay: worked examples
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The formula is the same every time:
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>
          Regular rate = (total pay for the week − excluded payments) ÷
          total hours actually worked
        </strong>
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>
          Overtime pay = hours over 40 × 1.5 × regular rate
        </strong>
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>
          Weekly total = (40 × regular rate) + overtime pay
        </strong>
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        There are two ways to present the same answer, and they always
        agree: pay the first 40 hours at the regular rate and the
        overtime hours at 1.5 times it, or pay all hours at the regular
        rate and add a half-time premium (0.5 times the rate) on the
        overtime hours. The PaycheckBeam calculator uses the first
        method; the tax deduction in the next sections uses the second.
        Example 1 shows both.
      </p>

      <h3 className="mt-10 text-2xl font-bold text-slate-900">
        Example 1: hourly worker, $20 an hour, 45 hours
      </h3>
      <Table
        headers={["Step", "Math", "Amount"]}
        rows={[
          ["Regular rate", "$20.00 an hour, no bonus or differential this week", "$20.00"],
          ["Overtime hours", "45 − 40", "5 hours"],
          ["Regular pay (method 1)", "40 × $20.00", "$800.00"],
          ["Overtime pay (method 1)", "5 × (1.5 × $20.00) = 5 × $30.00", "$150.00"],
          ["Weekly total (method 1)", "$800.00 + $150.00", "$950.00"],
          ["Straight time (method 2)", "45 × $20.00", "$900.00"],
          ["Half-time premium (method 2)", "5 × (0.5 × $20.00) = 5 × $10.00", "$50.00"],
          ["Weekly total (method 2)", "$900.00 + $50.00", "$950.00"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Same $950 either way. Over a full year at the same schedule
        that is $950 × 52 = <strong>$49,400</strong>, of which the
        overtime premium is $50 × 52 = <strong>$2,600</strong> — the
        figure that matters for the tax deduction below. Notice the
        overtime hours are paid once, at the full 1.5 times: a common
        payroll error is paying the overtime hours at straight time
        inside the base <em>and</em> again at 1.5 times, which
        double-counts them.
      </p>

      <p className="mt-3 leading-relaxed text-slate-600">
        A note for tipped workers: if your employer takes the tip
        credit, your overtime is calculated on the full minimum wage —
        $7.25 an hour federally — not on the $2.13 cash wage. At
        time-and-a-half that is $10.88 an hour for overtime hours,
        before any tip credit, which means at least $5.76 an hour in
        cash wages ($10.88 minus the $5.12 maximum tip credit) — not
        the $3.20 an hour an employer gets by multiplying the $2.13
        cash wage by 1.5. An employer that pays $3.20 is underpaying
        you (DOL Fact Sheet #15).
      </p>

      <h3 className="mt-10 text-2xl font-bold text-slate-900">
        Example 2: two rates in one week (weighted average)
      </h3>
      <p className="mt-3 leading-relaxed text-slate-600">
        A worker earns $18 an hour for 30 hours on one job and $24 an
        hour for 15 hours on another, 45 hours in total. There is no
        single hourly rate to multiply — the regular rate is the
        weighted average of the two.
      </p>
      <Table
        headers={["Step", "Math", "Amount"]}
        rows={[
          ["Earnings at $18", "30 × $18.00", "$540.00"],
          ["Earnings at $24", "15 × $24.00", "$360.00"],
          ["Total pay for the week", "$540.00 + $360.00", "$900.00"],
          ["Regular rate", "$900.00 ÷ 45 hours", "$20.00"],
          ["Overtime rate", "1.5 × $20.00", "$30.00"],
          ["Regular pay", "40 × $20.00", "$800.00"],
          ["Overtime pay", "5 × $30.00", "$150.00"],
          ["Weekly total", "$800.00 + $150.00", "$950.00"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Check it the other way: straight time for all 45 hours is
        $900, plus the half-time premium of 5 × $10.00 = $50, which is
        also $950. The overtime rate is $30 even though neither of the
        two job rates is $20 — that is the point of the weighted
        average. The same logic applies when a non-discretionary
        bonus lands in the week: a $90 production bonus on a $20-an-hour,
        45-hour week makes total pay $990, the regular rate $990 ÷ 45
        = $22.00, the overtime premium 5 × $11.00 = $55, and the weekly
        total $1,045.
      </p>

      <h3 className="mt-10 text-2xl font-bold text-slate-900">
        Example 3: salaried non-exempt worker
      </h3>
      <p className="mt-3 leading-relaxed text-slate-600">
        A fixed salary does not discharge the overtime obligation. The
        Department of Labor&apos;s own example: an employee hired to
        work a 45-hour week for a weekly salary of $405. The regular
        rate is $405 ÷ 45 = <strong>$9.00</strong>, and the overtime
        due is 5 hours × half the regular rate ($4.50) ={" "}
        <strong>$22.50</strong> — on top of the $405 salary, for a
        weekly total of $427.50. The salary already covers straight
        time for all 45 hours, so only the half-time premium is added.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        The same math with a modern salary: $52,000 a year, regularly
        working 45 hours a week. Weekly salary is $52,000 ÷ 52 ={" "}
        <strong>$1,000</strong>. That salary is understood to cover
        the full 45-hour week, so the regular rate is $1,000 ÷ 45 ={" "}
        <strong>$22.22</strong> an hour. The half-time premium is
        $11.11 an hour, so 5 overtime hours add $55.56 a week
        (5 × $11.1111… unrounded), for a weekly total of{" "}
        <strong>$1,055.56</strong>. Over a full year at that schedule
        the premium is $2,888.89, and total pay is $54,888.89. Figures
        are rounded to the cent; your payroll may differ by a cent.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        The result changes if the same $1,000 weekly salary is
        understood to cover a 40-hour week instead. Then the regular
        rate is $1,000 ÷ 40 = <strong>$25.00</strong> an hour, and the
        5 overtime hours are paid at time-and-a-half — 5 × $37.50 ={" "}
        <strong>$187.50</strong> — for a weekly total of{" "}
        <strong>$1,187.50</strong>. The difference is what the salary
        is intended to cover: a salary for a fixed 45-hour week only
        ever owes the half-time premium on top, while a salary for a
        40-hour week owes the full 1.5 times on the overtime hours
        (29 CFR § 778.113). Check your offer letter or contract for
        which one yours is.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        The trap for salaried workers is the opposite one: a salary
        that already assumes a 45- or 50-hour week is still only
        straight time. The premium is owed on top, every week the
        hours run past 40 — unless the employee is genuinely exempt
        under the duties and salary tests above.
      </p>

      <h3 className="mt-10 text-2xl font-bold text-slate-900">
        Example 4: a 12-hour day in California
      </h3>
      <p className="mt-3 leading-relaxed text-slate-600">
        Federal law has no daily overtime, but California does — and
        the difference is large on a long shift. At $20 an hour, one
        12-hour day in California pays: 8 hours at $20 = $160, plus
        4 hours at time-and-a-half ($30) = $120, for{" "}
        <strong>$280</strong> for the day. Under the federal rule alone
        that same day would pay $240, because the week has not reached
        40 hours yet. A 13-hour day adds one hour of double time
        ($40): $160 + $120 + $40 = <strong>$320</strong>.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Three 12-hour days in one week — 36 hours — pay $840 in
        California (3 × $280) against $720 under the federal rule,
        because the daily rule counts overtime the weekly rule never
        sees. Hours already paid as daily overtime are not counted
        again toward the weekly 40.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Weekly vs daily overtime: which states add a daily rule
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Federal overtime is weekly only: over 40 hours in a workweek.
        Four states add a daily trigger, and a few others add their
        own variations. The Department of Labor lists each state&apos;s
        premium-pay thresholds on its state minimum wage laws page;
        this table is taken from it.
      </p>
      <Table
        headers={["State", "Daily overtime", "Weekly overtime", "Notes"]}
        rows={[
          ["California", "1.5x after 8 hours in a day; 2x after 12", "After 40 hours", "7th consecutive day: first 8 hours at 1.5x, over 8 at 2x. Labor Code §510. Minimum wage $16.90 in 2026."],
          ["Alaska", "1.5x after 8 hours in a day", "After 40 hours", "Employers with 4+ employees only. A voluntary flexible work plan can set a 10-hour day before daily overtime."],
          ["Nevada", "1.5x after 8 hours in a day", "After 40 hours", "Daily rule only for employees earning less than 1.5 times the state minimum wage ($12.00 in 2026). Higher earners: weekly rule only."],
          ["Colorado", "1.5x after 12 hours in a workday", "After 40 hours", "Applies in retail and service, commercial support service, food and beverage, and health and medical industries."],
          ["Kentucky", "None", "After 40 hours", "Separate 7th-day law: 1.5x for hours on the 7th day when the employee works all 7 days of the workweek — and only if the employee works more than 40 hours in total that week."],
          ["Minnesota", "None", "After 48 hours", "The only state with a weekly threshold above 40."],
          ["Oregon", "1.5x after 10 hours in a day (manufacturing, canneries, driers, packing plants, mills)", "After 40 hours", "Daily rule is industry-specific, not statewide."],
          ["Puerto Rico", "1.5x after 8 hours in a day", "After 40 hours", "Also 1.5x on a statutory rest day."],
          ["Every other state", "None", "After 40 hours", "Federal rule only."],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        When federal and state rules overlap, your employer must
        follow whichever pays you more. That is also why the daily
        states matter for the tax deduction below: overtime your state
        requires but the FLSA does not is <strong>not</strong>{" "}
        deductible. A California worker&apos;s daily overtime premium
        counts toward the deduction only for the part the FLSA would
        also require — the hours over 40 in the week.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Note that the PaycheckBeam calculator follows the federal
        weekly rule only. If you work in California, Alaska, Nevada,
        or Colorado, the calculator can understate what you are owed
        on long days — check your state&apos;s rule against your stub.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Comp time: time off instead of overtime pay
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        In the private sector, the answer is simple: your employer
        cannot substitute time off for overtime pay. The FLSA requires
        cash. The only exception is for state and local government
        employers, under section 7(o) of the FLSA: they may give
        compensatory time off at a rate of at least one and one-half
        hours for each overtime hour worked, instead of cash — up to
        240 hours banked, or 480 hours for law enforcement, fire
        protection, emergency response, and seasonal employees. The
        arrangement has to be agreed before the work is done, and the
        employee must be allowed to use the time when requested unless
        it would unduly disrupt operations.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        What a private employer <em>can</em> do is schedule your hours
        within the same workweek — sending you home early on Friday
        after a long Monday, for example — because overtime is counted
        per workweek, not per pay period. What it cannot do is move
        those hours into the next week to average the two weeks out.
        And a note for public-sector workers: when you later use
        banked comp time as a day off, or cash it out when you leave,
        the qualified overtime for the tax deduction is figured on the
        hours used or cashed out, at the applicable rate, divided by
        three — because one-third of the comp-time value is the
        premium. The deduction is not earned when the comp time is
        banked; it is paid when the time is used or cashed out.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The 2026 no-tax-on-overtime deduction
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The One, Big, Beautiful Bill Act (P.L. 119-21), signed July 4,
        2025, added a new deduction for qualified overtime
        compensation — section 225 of the Internal Revenue Code. It
        applies for tax years 2025 through 2028 only. The name on the
        news was &ldquo;no tax on overtime&rdquo;; the law itself is
        narrower, and every part of that narrowness matters.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>It is a deduction, not an exclusion.</strong> Your
        overtime pay stays in your gross income. It is not exempt from
        wages for employment taxes: it remains subject to income-tax
        withholding, Social Security, and Medicare tax, exactly as
        before. What the deduction does is subtract an amount from
        your taxable income when you file your return — which lowers
        your federal income tax, and nothing else. It is a federal
        deduction only.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Only the premium half counts.</strong> Qualified
        overtime compensation is the part of your overtime pay that
        exceeds your regular rate <em>and</em> is required by section 7
        of the FLSA. In time-and-a-half, that is the &ldquo;half&rdquo;:
        the 0.5 times your regular rate on each hour over 40. The IRS
        states the formula for one workweek plainly: FLSA hours worked
        over 40 × one-half × your FLSA regular rate = qualified
        overtime compensation for the workweek.
      </p>
      <Table
        headers={["What you were paid", "Counts toward the deduction?"]}
        rows={[
          ["The 0.5x premium on FLSA-required overtime (hours over 40)", "Yes — this is qualified overtime compensation"],
          ["The straight-time part of your overtime hours", "No — that is ordinary wages"],
          ["Double time above the FLSA requirement", "Only the FLSA-required half; the extra premium does not count"],
          ["Overtime required only by state law (e.g. California daily overtime)", "No, unless the FLSA also requires it for those hours"],
          ["Overtime required only by a union contract or employer policy", "No"],
          ["Overtime paid voluntarily above the FLSA amount", "No"],
          ["Overtime earned while FLSA-exempt (e.g. exempt salaried work)", "No — exempt employees do not receive qualified overtime"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        The IRS&apos;s own example makes the line concrete. A worker
        earns $20 an hour, works 50 hours, and the employer pays
        double time for the overtime. The employer paid $400 for the
        overtime hours ($200 straight time plus a $200 premium). The
        FLSA required only $300 ($200 straight time plus a $100
        premium at half the regular rate). Only the $100 qualifies.
        The extra $100 the employer voluntarily paid above the FLSA
        requirement does not.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>The caps and the phase-out.</strong> The deduction is
        capped per return, not per job, and it shrinks as income rises.
      </p>
      <Table
        headers={["", "Single / other filers", "Married filing jointly"]}
        rows={[
          ["Maximum deduction", "$12,500 per return", "$25,000 per return"],
          ["Phase-out begins (MAGI)", "$150,000", "$300,000"],
          ["Reduction", "$100 for each $1,000 of MAGI over the threshold (rounded down to whole thousands)", "$100 for each $1,000 of MAGI over the threshold"],
          ["Deduction fully gone (MAGI)", "$275,000", "$550,000"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Who can claim it.</strong> You must be an FLSA
        overtime-eligible employee — covered by the FLSA and not
        exempt from its overtime requirement. You must have a Social
        Security number valid for employment, issued before your
        return&apos;s due date. If you are married, you must file
        jointly. And it is available whether you itemize or take the
        standard deduction ($16,100 single, $32,200 joint, $24,150 head
        of household for 2026). One exception worth knowing: an
        employee-owner with at least a 20-percent equity interest in
        the business who is actively engaged in its management is
        treated as a bona fide executive, and so is not
        overtime-eligible for this deduction.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>FICA still applies — in full.</strong> The deduction
        touches federal income tax only. Your overtime is still wages
        for Social Security (6.2% up to the 2026 wage base of
        $184,500) and Medicare (1.45% of all wages, plus 0.9%
        additional withholding over $200,000). Take a worker who works 50 hours a week at $20 an hour —
        the same worker as the full-year example below — who earns
        $15,600 of overtime pay in a year at time-and-a-half: Social
        Security on that overtime is $967.20
        and Medicare is $226.20, and the deduction changes neither
        number. Your take-home pay does not go up because of this
        deduction; your refund (or amount owed) at filing time does.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Your paycheck does not change on its own.</strong>{" "}
        Employers must not reduce withholding to account for the
        deduction — overtime stays subject to federal income-tax
        withholding. The one way to see the benefit during the year is
        to give your employer a new W-4: the 2026 Form W-4 was updated
        to let you account for the expected deduction in step 4(b),
        and the IRS Tax Withholding Estimator was updated the same way.
        If you do nothing, you get the benefit when you file.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Your W-2 is the gate.</strong> Starting with tax year
        2026, employers must separately report qualified overtime
        compensation on Form W-2, Box 12, using code TT. For tax year
        2025 there was transition relief — employers were not required
        to report it separately, and employees used the Schedule 1-A
        instructions to work it out from their own records. From 2026
        on, there is no relief: you can only deduct what is reported
        in Box 12, code TT. If your employer understates it, you must
        ask for a corrected W-2 (Form W-2c); if the employer will not
        provide one, you can only use the amount reported, even if you
        were paid more. A substitute W-2 (Form 4852) does not satisfy
        the rule. If the amount is overstated, you may only use what
        you were actually paid. And note the reverse: the code TT
        amount is the total qualified overtime paid, which can be
        larger than what you can deduct — an employer who paid $30,000
        of qualified overtime reports $30,000 in code TT even though
        the deduction caps at $12,500. Your 2026 W-2 is due to you by
        February 1, 2027. Workers who are FLSA employees but treated
        as independent contractors for tax purposes are the rare
        exception: their qualified overtime is reported on Form
        1099-MISC, box 14, or Form 1099-NEC, box 1d.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>How to claim it.</strong> Report the full code TT
        amount on Schedule 1-A, Part III (lines 16–27), which applies
        the cap and the phase-out; the last line of Part III is your
        deduction. Do not put it on Schedule 1 — that is a different
        form — and do not subtract it from your wages on Form 1040.
        Your W-2 wages go on the return in full, as usual.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Worked example: the deduction for a full year
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The same $20-an-hour worker, now working 50 hours every week
        for 52 weeks. Weekly gross pay is 40 × $20 + 10 × $30 ={" "}
        <strong>$1,100</strong>, or <strong>$57,200</strong> a year.
        Overtime pay for the year is 10 × $30 × 52 ={" "}
        <strong>$15,600</strong>. Qualified overtime — the premium half
        — is 10 × $10 × 52 = <strong>$5,200</strong>. That is well
        under the $12,500 cap, so if this worker&apos;s MAGI is under
        $150,000, the full $5,200 is deductible.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        How much tax does that save? Multiply the deduction by your
        marginal rate: $5,200 × 12% = <strong>$624</strong>, or $5,200
        × 22% = <strong>$1,144</strong>. It is a real saving, but it is
        a fraction of the overtime pay — because only a third of
        time-and-a-half pay is the premium, and the deduction only
        shelters that third from income tax.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Now the phase-out. Suppose the same worker&apos;s household
        MAGI is $175,000 and they file single. The excess over the
        $150,000 threshold is $25,000, which is 25 whole thousands,
        so the reduction is 25 × $100 = $2,500, and the deduction
        falls from $5,200 to <strong>$2,700</strong>. This
        worker&apos;s $5,200 deduction reaches $0 at $202,000 of MAGI
        ($150,000 + $52,000, because $5,200 ÷ $100 = 52 thousands).
        At $275,000 of MAGI, even the maximum $12,500 deduction is
        gone entirely.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Federal employees have their own version of these rules. FLSA
        eligibility for a federal employee is normally shown on the
        Standard Form 50, block 35: &ldquo;E&rdquo; means exempt,{" "}
        &ldquo;N&rdquo; means non-exempt. The Office of Personnel
        Management, not the Department of Labor, administers the FLSA
        for most federal employees, and compensatory time under 5
        U.S.C. § 5543 counts only when it is liquidated — at
        one-half the hourly regular rate times the overtime hours.
        Check with your agency&apos;s HR or payroll office for the
        computation.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Common mistakes
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>1. Deducting the full 1.5 times.</strong> The most
        expensive misunderstanding of the new law. Only the premium
        half is deductible. On $15,600 of overtime pay, the deduction
        is $5,200 — not $15,600.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>2. Expecting the paycheck to change.</strong> The
        deduction is claimed on your return. Your withholding, Social
        Security, and Medicare lines do not move unless you file a new
        W-4 that accounts for it.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>3. Thinking overtime is now tax-free.</strong> It is
        still in your gross income, still withheld on, and still hit
        by FICA. The deduction shelters the premium half from federal
        income tax only.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>4. Averaging two weeks.</strong> A 50-hour week and a
        30-hour week do not average to 40. Each workweek stands alone,
        and the first week owes 10 hours of overtime.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>5. Using the base rate instead of the regular
        rate.</strong> A shift differential or a non-discretionary
        bonus raises the regular rate — and the overtime rate with it.
        The base hourly wage is the floor, not the calculation.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>6. Assuming salary means exempt.</strong> Salary is
        only half the test. Without the duties test — and the $684 a
        week — a salaried worker is non-exempt and owed overtime.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>7. Counting the wrong hours.</strong> Weekends,
        holidays, and paid time off are not overtime by themselves.
        Only hours actually worked count toward the 40, and only hours
        over 40 earn the premium.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>8. Using the pay stub instead of the W-2 for the
        deduction.</strong> From tax year 2026, the deduction is
        limited to what your employer reports in Box 12, code TT.
        Your own records cannot add to it — only a corrected W-2c
        from your employer can. And state-only overtime never enters
        code TT at all.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        How the PaycheckBeam calculator handles overtime
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The overtime pay calculator on this site follows the federal weekly rule:
        overtime is the hours above 40 in a week, paid at 1.5 times
        your hourly rate (the multiplier is adjustable up to 3 times).
        It never double-counts — the overtime hours are paid once, at
        the multiplier, on top of 40 hours at the regular rate. If you
        enter more overtime hours than your hours above 40 allow, it
        caps them at the hours above 40. For salaried workers it
        derives the hourly rate from the salary and your usual hours
        per week, and if overtime is switched off, no overtime is
        included at all. All of that matches the examples above: the
        calculator&apos;s $25-an-hour, 45-hour example comes out as
        $52,000 regular pay plus $9,750 overtime pay, the same total
        either method in this guide gives.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Two limits to know. The calculator uses the federal weekly
        rule only — it does not model California, Alaska, Nevada, or
        Colorado daily overtime, so it can understate your pay on long
        days in those states. And it does not model the overtime tax
        deduction, because the deduction is claimed on your return
        and does not change any paycheck line.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Frequently asked questions
      </h2>
      <div className="mt-6">
        <FaqAccordion faqs={faqs} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Sources &amp; methodology
      </h2>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm leading-relaxed text-slate-600">
          The overtime rules are the U.S. Department of Labor&apos;s
          Fact Sheet #23 and the FLSA regulations at 29 CFR Part 541;
          the salary thresholds are the 2019 levels restored after the
          2024 rule was vacated in Texas v. DOL (November 15, 2024)
          and formally removed on May 15, 2026. The state rules are
          the Department&apos;s state minimum wage laws table. The
          deduction is IRS Fact Sheet FS-2026-13 (August 6, 2026),
          which supersedes FS-2026-01; the caps, phase-out, and
          claiming rules are also on the 2026 Schedule 1-A and in the
          2026 General Instructions for Forms W-2 and W-3. The Social
          Security wage base of $184,500 is the SSA figure for 2026.
          Every worked example in this guide is hand-computed from
          those rules, and the calculator example matches the
          PaycheckBeam calculator&apos;s own overtime split.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed">
          <li>
            <a href="https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL Fact Sheet #23: Overtime Pay Requirements of the FLSA
            </a>{" "}
            — 40 hours, 1.5x regular rate, workweek, weighted average, salaried example
          </li>
          <li>
            <a href="https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL Fact Sheet #17A: Exemption for Executive, Administrative, Professional, Computer &amp; Outside Sales Employees
            </a>{" "}
            — EAP duties and salary tests
          </li>
          <li>
            <a href="https://www.law.cornell.edu/cfr/text/29/541.600" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              29 CFR § 541.600
            </a>{" "}
            — $684 per week salary level;{" "}
            <a href="https://www.law.cornell.edu/cfr/text/29/541.601" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              § 541.601
            </a>{" "}
            — $107,432 highly compensated employee threshold
          </li>
          <li>
            <a href="https://www.law.cornell.edu/cfr/text/29/778.113" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              29 CFR § 778.113
            </a>{" "}
            — salaried employees: the regular rate is the salary divided by the hours it is intended to compensate
          </li>
          <li>
            <a href="https://www.dol.gov/agencies/whd/fact-sheets/7-flsa-state-local-government" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL Fact Sheet #7: State and Local Governments Under the FLSA
            </a>{" "}
            — comp time, 1.5 hours per overtime hour, 240/480-hour caps
          </li>
          <li>
            <a href="https://www.dol.gov/agencies/whd/fact-sheets/15-flsa-tipped-employees" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL Fact Sheet #15: Tipped Employees Under the FLSA
            </a>{" "}
            — overtime for tipped workers is calculated on the full minimum wage, not the $2.13 cash wage
          </li>
          <li>
            <a href="https://www.dol.gov/agencies/whd/minimum-wage/state" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL State Minimum Wage Laws
            </a>{" "}
            — premium pay after designated hours, by state (daily overtime)
          </li>
          <li>
            <a href="https://www.dir.ca.gov/LETF/english_worker_mobile.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              California Department of Industrial Relations — All Workers in California Have Rights
            </a>{" "}
            — California 1.5x/2x rules and worked example
          </li>
          <li>
            <a href="https://webapps.dol.gov/elaws/whd/flsa/hoursworked/screenEE14.asp" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL elaws — FLSA Hours Worked Advisor
            </a>{" "}
            — paid holidays, vacations, and sick time are not hours worked
          </li>
          <li>
            <a href="https://www.irs.gov/pub/taxpros/fs-2026-13.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Fact Sheet FS-2026-13 (August 2026)
            </a>{" "}
            — qualified overtime compensation: the half, caps, phase-out, W-2 code TT, W-4 step 4(b)
          </li>
          <li>
            <a href="https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Working Families Tax Cuts — Individuals and workers
            </a>{" "}
            — 2026 standard deduction and deduction overview
          </li>
          <li>
            <a href="https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Schedule 1-A (Form 1040) 2026
            </a>{" "}
            — Part III, lines 16–27: cap and phase-out
          </li>
          <li>
            <a href="https://www.irs.gov/instructions/iw2w3" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS General Instructions for Forms W-2 and W-3 (2026)
            </a>{" "}
            — Box 12, code TT; W-2 due February 1, 2027
          </li>
          <li>
            <a href="https://www.irs.gov/newsroom/what-to-know-about-the-no-tax-on-overtime-deduction" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS — What to know about the No Tax on Overtime deduction
            </a>{" "}
            — 2025 transition relief and claiming rules
          </li>
          <li>
            <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              Social Security Administration — Contribution and Benefit Base
            </a>{" "}
            — 2026 wage base $184,500
          </li>
          <li>
            <a href="https://www.irs.gov/individuals/tax-withholding-estimator" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Tax Withholding Estimator
            </a>{" "}
            — adjust withholding for the expected overtime deduction
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Last reviewed: December 5, 2026. All figures are estimates
          for informational purposes only and are not tax, legal, or
          financial advice. See the{" "}
          <Link href="/disclaimer" className="font-semibold text-blue-600 hover:underline">
            Disclaimer
          </Link>
          .
        </p>
      </div>

      <div className="mt-10 rounded-2xl bg-navy-950 p-6 text-white">
        <p className="text-xl font-extrabold tracking-tight">
          Run your own overtime numbers
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">
          Enter your pay, hours, and overtime in the overtime pay calculator
          to see your gross pay, withholding, and take-home pay — with
          the federal weekly overtime rule built in.
        </p>
        <Link
          href="/#calculator"
          className="mt-4 inline-block rounded-full bg-white px-5 py-3 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-beam-100"
        >
          Calculate my paycheck →
        </Link>
      </div>
    </>
  );
}
