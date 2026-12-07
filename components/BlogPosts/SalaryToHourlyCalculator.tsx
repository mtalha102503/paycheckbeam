import Link from "next/link";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import SalaryToHourlyWidget from "@/components/SalaryToHourlyWidget";

const faqs: FaqItem[] = [
  {
    q: "How do you calculate annual salary to hourly rate?",
    a: "Three steps: first, work out your total hours in the year (hours per week × paid weeks per year — 2,080 for a standard 40-hour week over 52 weeks); second, divide the annual salary by that total; third, round to the cent. A $60,000 salary is $60,000 ÷ 2,080 = $28.85 an hour. If your week or your paid weeks are different, use your own numbers instead of 2,080.",
  },
  {
    q: "How do I convert biweekly or monthly pay to an hourly rate?",
    a: "Start from one paycheck. A biweekly paycheck covers 80 hours (40 hours a week × 2 weeks), so divide it by 80: a $2,000 biweekly paycheck is $25.00 an hour. A semimonthly paycheck is one of 24 in the year, so multiply it by 24 and divide by 2,080: a $2,500 semimonthly paycheck is $2,500 × 24 ÷ 2,080 = $28.85 an hour. A monthly paycheck is one of 12, so multiply it by 12 and divide by 2,080: a $5,000 monthly paycheck is $5,000 × 12 ÷ 2,080 = $28.85 an hour. Each shortcut assumes a standard 2,080-hour year — use your own hours if your week is shorter or longer.",
  },
  {
    q: "How to calculate your hourly rate from your salary if you work 37.5 hours a week?",
    a: "Use your own hours, not 2,080. At 37.5 hours a week for 52 weeks you work 1,950 hours a year, so a $60,000 salary is $60,000 ÷ 1,950 = $30.77 an hour — about $1.92 an hour more than the $28.85 the 40-hour figure gives. The same salary is worth more per hour when the week is shorter, because the pay is spread over fewer hours.",
  },
  {
    q: "What is $50,000 a year per hour?",
    a: "$24.04 an hour, for a standard full-time schedule of 40 hours a week for 52 weeks ($50,000 ÷ 2,080). That is $961.54 a week, $1,923.08 every two weeks, and $4,166.67 a month — all before tax.",
  },
  {
    q: "What is $100,000 a year per hour?",
    a: "$48.08 an hour, for a standard full-time schedule of 40 hours a week for 52 weeks ($100,000 ÷ 2,080). That is $1,923.08 a week, $3,846.15 every two weeks, and $8,333.33 a month — all before tax.",
  },
  {
    q: "How many hours are in a work year?",
    a: "A standard full-time year is 2,080 hours: 40 hours a week × 52 weeks. That is the figure the Bureau of Labor Statistics uses when it turns an hourly wage into an annual one in its Occupational Employment and Wage Statistics. Your own work year is different if your week is shorter, or if some weeks are unpaid — 37.5 hours a week is 1,950 hours, and 40 hours a week with 4 unpaid weeks is 1,920 hours.",
  },
  {
    q: "How do I convert hourly pay to a yearly salary?",
    a: "Multiply the hourly rate by your hours per week, then by your paid weeks per year. At $25 an hour, 40 hours a week, 52 weeks a year: $25 × 40 × 52 = $52,000 a year. For a part-time schedule, use your own hours: $25 an hour at 30 hours a week is $25 × 30 × 52 = $39,000 a year.",
  },
  {
    q: "Does my salary include overtime?",
    a: "A salary is straight-time pay for the hours it is intended to cover — it does not include an overtime premium. If you are a non-exempt salaried worker and you work past 40 hours in a week, your employer still owes you overtime: your regular rate is your salary divided by the hours the salary is intended to compensate (29 CFR § 778.113), and, for a salary intended to cover a 40-hour week, the overtime hours are paid at 1.5 times that rate. If the salary is intended to cover more than 40 hours, only the extra 0.5× premium is owed on the hours past 40. If you are genuinely exempt — duties test plus at least $684 a week — there is no federal overtime at all, however many hours you work. Several states, including California, New York, and Washington, set much higher exempt thresholds than the $684-a-week federal floor, so check your state's rule too.",
  },
  {
    q: "Is $25 an hour a good wage?",
    a: "It depends on where you live and what you do, but against the national picture it is below the middle. The Bureau of Labor Statistics reported median usual weekly earnings of $1,232 for full-time workers in the third quarter of 2026 — about $64,064 a year, or $30.80 an hour at 2,080 hours. $25 an hour is $52,000 a year at full time, roughly $12,000 below that median. And remember the comparison is gross pay: $25 an hour before tax is not $25 an hour in your bank account.",
  },
  {
    q: "Does the PaycheckBeam calculator do this conversion?",
    a: "Yes. Enter your pay as a salary and your usual hours per week, and the calculator derives your hourly rate as salary ÷ (hours per week × 52) — the same formula in this guide — and uses that rate for any overtime. Switch to hourly pay and it annualizes the other way: hourly rate × hours per week × 52. It then runs the result through federal withholding, Social Security, Medicare, and your state taxes, so you see the take-home pay behind the hourly rate.",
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

export default function SalaryToHourlyCalculator() {
  return (
    <>
      <p className="mt-6 leading-relaxed text-slate-600">
        A salary and an hourly rate are the same pay seen from two
        directions — and the only thing that converts one into the
        other is the number of hours in your year. Divide a $60,000
        salary by 2,080 hours and you get $28.85 an hour; divide the
        same salary by 1,950 hours — a 37.5-hour week — and you get
        $30.77. The arithmetic is one division. The mistakes are all
        in the divisor: the wrong hours per week, the wrong number of
        paid weeks, or a round 2,000 where the real year is 2,080.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        This salary to hourly calculator guide does the conversion in
        the open, with worked tables for salaries from $30,000 to
        $150,000, adjustments for part-time weeks and unpaid leave,
        the reverse conversion from hourly to salary, and what the
        hourly rate does not tell you — because a rate before tax,
        before overtime, and before benefits is only half the
        comparison. Every figure comes from the Bureau of Labor
        Statistics or the U.S. Department of Labor, and the salary to
        hourly calculator below runs on the same formula, so you can
        check your own numbers against every example in this guide.
      </p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-extrabold uppercase tracking-wide text-slate-700">
          Short answer
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          <strong>Hourly rate = annual salary ÷ total hours worked in
          the year.</strong> For a standard full-time schedule — 40
          hours a week for 52 weeks — the year is 2,080 hours, so
          $60,000 a year is $60,000 ÷ 2,080 ={" "}
          <strong>$28.85 an hour</strong>. Going the other way,{" "}
          <strong>annual salary = hourly rate × hours per week × paid
          weeks per year</strong> — $25 an hour at 40 hours a week is
          $52,000 a year. Both figures are gross pay, before tax.
        </p>
      </div>

      <SalaryToHourlyWidget />

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The formula, and where 2,080 comes from
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        There are two formulas, and they are exact inverses of each
        other — convert a salary to hourly and back, and you land on
        your starting number to the cent.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>
          Hourly rate = annual salary ÷ (hours per week × paid weeks
          per year)
        </strong>
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>
          Annual salary = hourly rate × hours per week × paid weeks
          per year
        </strong>
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        The standard full-time year is 40 hours a week for 52 weeks:
        40 × 52 = <strong>2,080 hours</strong>. That number is not a
        rule of thumb somebody invented — it is the convention the
        Bureau of Labor Statistics itself uses. In its Occupational
        Employment and Wage Statistics, annual wages are calculated by
        multiplying the hourly mean wage by a &ldquo;year-round,
        full-time&rdquo; hours figure of 2,080 hours. Use 2,080 when
        you want your number to be comparable with published pay data,
        because that is what the published data assumes. Use your own
        hours when you want to know what your time actually costs you
        — the two answers are different, and both are right for their
        own purpose. That is the whole salary to hourly calculator:
        one division, with your own hours in the divisor.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Two details in the formula deserve attention. First,{" "}
        <strong>paid weeks</strong>, not calendar weeks: a year has 52
        calendar weeks, but if 4 of them are unpaid leave, your paid
        year is 48 weeks and your hourly rate is higher, because the
        same salary is spread over fewer paid hours. Second, the
        formula spreads your pay evenly — every hour in the count is
        valued at the same rate. Overtime hours, which are paid at a
        premium, are outside it; they are handled separately, in the
        section on comparing offers below.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        How to calculate hourly rate from salary: step by step
      </h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-slate-600">
        <li className="leading-relaxed">
          <strong>Write down your annual salary.</strong> Use your base
          salary, before tax and before any bonus. A $60,000 salary
          with a $5,000 annual bonus is $60,000 for this calculation,
          not $65,000 — a bonus is not guaranteed pay for your hours,
          and folding it in overstates your hourly rate.
        </li>
        <li className="leading-relaxed">
          <strong>Count your hours per week.</strong> Use the hours
          you actually work, not the hours in your contract if the two
          differ. A 40-hour contract that regularly runs to 45 hours
          converts at 45, not 40 — and that difference is worth $3.21
          an hour on a $60,000 salary, as the table below shows.
        </li>
        <li className="leading-relaxed">
          <strong>Count your paid weeks per year.</strong> Start at 52
          and subtract any unpaid weeks: unpaid vacation, unpaid
          leave, a school-term contract, a seasonal job. Paid time off
          does not reduce the count — if the week is paid, it counts.
        </li>
        <li className="leading-relaxed">
          <strong>Divide.</strong> Multiply hours per week by paid
          weeks per year for your total hours, then divide the salary
          by that total and round to the cent. $60,000 ÷ (40 × 52) =
          $60,000 ÷ 2,080 = <strong>$28.85 an hour</strong>. Check it
          backwards: $28.85 × 2,080 = $60,008 — the $8 difference is
          rounding, because the unrounded rate is $28.8462 an hour.
        </li>
      </ol>
      <p className="mt-3 leading-relaxed text-slate-600">
        A quick mental check: at a 2,080-hour year, the hourly rate is
        close to the salary in thousands divided by two — $60,000
        gives about $30 an hour by that shortcut, against the exact
        $28.85. Or double the hourly rate and add three zeros for the
        other direction: $25 an hour is about $50,000 a year (the
        exact figure is $52,000). Use the shortcut to sanity-check
        the answer, never to replace it.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Salary to hourly conversion chart ($30,000 to $150,000)
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The table below converts seven common salaries at the standard
        full-time schedule — 40 hours a week, 52 paid weeks, 2,080
        hours a year. Every figure is the salary divided by the hours
        in the year, then divided by 52 for the week, 26 for two
        weeks, and 12 for the month. All of it is gross pay, before
        tax and before any deduction.
      </p>
      <Table
        headers={["Annual salary", "Hourly rate", "Weekly", "Biweekly", "Monthly"]}
        rows={[
          ["$30,000", "$14.42", "$576.92", "$1,153.85", "$2,500.00"],
          ["$40,000", "$19.23", "$769.23", "$1,538.46", "$3,333.33"],
          ["$50,000", "$24.04", "$961.54", "$1,923.08", "$4,166.67"],
          ["$60,000", "$28.85", "$1,153.85", "$2,307.69", "$5,000.00"],
          ["$75,000", "$36.06", "$1,442.31", "$2,884.62", "$6,250.00"],
          ["$100,000", "$48.08", "$1,923.08", "$3,846.15", "$8,333.33"],
          ["$150,000", "$72.12", "$2,884.62", "$5,769.23", "$12,500.00"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Two rows are worth pausing on. A $30,000 salary is $14.42 an
        hour — roughly double the federal minimum wage of $7.25, which
        is $15,080 a year at 2,080 hours. And a $100,000 salary is
        $48.08 an hour, not $50: the round number people reach for is
        $1.92 an hour too high, because 2,080 is not 2,000. That gap
        is the single most common error in this conversion, and it is
        covered in the mistakes section below.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Adjusting for your real hours
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The standard table assumes your year. If your year is
        different, the same salary is a different hourly rate — and
        the difference is not small. Take a $60,000 salary and change
        only the hours per week:
      </p>
      <Table
        headers={["Hours per week", "Hours per year", "Hourly rate"]}
        rows={[
          ["35", "1,820", "$32.97"],
          ["37.5", "1,950", "$30.77"],
          ["40", "2,080", "$28.85"],
          ["45", "2,340", "$25.64"],
          ["50", "2,600", "$23.08"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        The same $60,000 is worth $32.97 an hour on a 35-hour week
        and $23.08 on a 50-hour week — a $9.89-an-hour spread for the
        same pay. That is why two job offers with the same salary are
        not the same offer: the one with the shorter week pays more
        per hour, and the one with the longer week pays less. A
        $60,000 salary for a 50-hour week is $23.08 an hour; a
        $55,000 salary for a 40-hour week is $26.44 an hour. The lower
        salary is the better hourly deal.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Unpaid time off moves the number the same way. At 40 hours a
        week, a $60,000 salary with 2 unpaid weeks is $60,000 ÷ 2,000
        = $30.00 an hour, and with 4 unpaid weeks it is $60,000 ÷
        1,920 = $31.25 an hour:
      </p>
      <Table
        headers={["Paid weeks per year", "Hours per year", "Hourly rate"]}
        rows={[
          ["52 (no unpaid leave)", "2,080", "$28.85"],
          ["50 (2 weeks unpaid)", "2,000", "$30.00"],
          ["48 (4 weeks unpaid)", "1,920", "$31.25"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        The rate rises because the salary is fixed while the paid hours
        fall — but do not mistake that for a raise. You are paid the
        same $60,000 for the year; the higher hourly figure only
        reflects that fewer of your hours are paid. What it is useful
        for is comparing with an hourly job: a $31.25-an-hour job that
        runs 48 paid weeks pays the same $60,000 a year as the salary
        above, and a $30-an-hour job that runs all 52 weeks pays
        $62,400 — $2,400 more.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Converting from biweekly, semimonthly, or monthly pay
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Not every paycheck is annual or weekly. Start from one
        paycheck and work back to the year:
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Biweekly pay — divide by 80.</strong> A biweekly
        paycheck covers two 40-hour weeks, or 80 hours, so one
        paycheck divided by 80 is your hourly rate: a $2,000 biweekly
        paycheck is $25.00 an hour, and the $2,307.69 biweekly
        paycheck of a $60,000 salary is $28.85 an hour.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Semimonthly pay — multiply by 24, divide by
        2,080.</strong> There are 24 semimonthly paychecks in a year,
        so the annual salary is one paycheck times 24: a $2,500
        semimonthly paycheck is $2,500 × 24 ÷ 2,080 = $28.85 an hour.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Monthly pay — multiply by 12, divide by
        2,080.</strong> A $5,000 monthly paycheck is $5,000 × 12 ÷
        2,080 = $28.85 an hour. All three shortcuts assume the
        standard 2,080-hour year — if your week is shorter or longer,
        or some weeks are unpaid, use your own hours instead.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The reverse conversion: hourly to salary
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Going the other way — the hourly to salary calculator
        direction — is a multiplication: hourly rate × hours
        per week × paid weeks per year. At the standard full-time
        schedule, $25 an hour is $25 × 40 × 52 ={" "}
        <strong>$52,000 a year</strong>. The table below runs the
        same math for seven common rates:
      </p>
      <Table
        headers={["Hourly rate", "Annual salary (2,080 hrs)", "Weekly", "Biweekly", "Monthly"]}
        rows={[
          ["$15.00", "$31,200", "$600.00", "$1,200.00", "$2,600.00"],
          ["$20.00", "$41,600", "$800.00", "$1,600.00", "$3,466.67"],
          ["$25.00", "$52,000", "$1,000.00", "$2,000.00", "$4,333.33"],
          ["$30.00", "$62,400", "$1,200.00", "$2,400.00", "$5,200.00"],
          ["$40.00", "$83,200", "$1,600.00", "$3,200.00", "$6,933.33"],
          ["$50.00", "$104,000", "$2,000.00", "$4,000.00", "$8,666.67"],
          ["$75.00", "$156,000", "$3,000.00", "$6,000.00", "$13,000.00"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        For a part-time schedule, use your own hours. At 30 hours a
        week, $25 an hour is $25 × 30 × 52 = <strong>$39,000 a
        year</strong>, not $52,000 — a $13,000 difference that the
        2,080 shortcut hides entirely. And the monthly column is the
        annual figure divided by 12, not the weekly figure multiplied
        by 4: a month is on average 52 ÷ 12 = 4.33 weeks long, so
        weekly × 4 understates a month by a third of a week every
        time.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Comparing a salary offer with an hourly offer
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The conversion is most useful when the two offers are in
        different units. The method: convert both to the same unit —
        usually the hourly rate at your real hours — and then adjust
        for the three things the conversion leaves out.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>1. Overtime.</strong> An hourly job pays a premium
        past 40 hours a week; a salary usually does not. Under the
        Fair Labor Standards Act, a non-exempt salaried worker is
        still owed overtime: the regular rate is the salary divided by
        the hours the salary is intended to compensate (29 CFR §
        778.113), and, for a salary intended to cover a 40-hour week,
        hours past 40 are paid at 1.5 times that rate. If the salary
        is intended to cover more than 40 hours, only the extra 0.5×
        premium is owed on the hours past 40, because the straight-time
        pay for those hours is already in the salary. A $52,000 salary
        understood to cover a 40-hour week is a $25-an-hour regular
        rate, so 5 overtime hours a week add $187.50 a week, or $9,750
        a year. But if the worker is genuinely exempt — the duties
        test plus at least $684 a week on a salary basis — there is no
        federal overtime at all, and the 50-hour weeks are paid at the
        straight salary. Several states — including California ($1,352
        a week in 2026), New York ($1,275 a week downstate in 2026),
        and Washington ($1,541.70 a week in 2026) — enforce much higher
        exempt salary thresholds than the $684-a-week federal floor,
        so check your state&apos;s rule too. That is the difference
        between $25.00 an hour and $20.00 an hour on the same $52,000.
        The full rules, with worked examples, are in the{" "}
        <Link href="/blog/how-to-calculate-overtime-pay" className="font-semibold text-blue-600 hover:underline">
          overtime pay guide
        </Link>
        .
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>2. Take-home pay, not gross pay.</strong> The hourly
        rate from a salary is gross — before federal withholding,
        Social Security, Medicare, and state tax. Two jobs with the
        same gross hourly rate can land very differently in your bank
        account once taxes and pre-tax deductions are applied. Run
        both offers through the{" "}
        <Link href="/#calculator" className="font-semibold text-blue-600 hover:underline">
          paycheck calculator
        </Link>{" "}
        and compare the net pay, not the headline rate. And if you
        want to see where the money goes on a real stub, the{" "}
        <Link href="/blog/how-to-read-a-pay-stub" className="font-semibold text-blue-600 hover:underline">
          pay stub guide
        </Link>{" "}
        walks through every line.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>3. Benefits and paid time off.</strong> A salary
        usually comes with paid holidays, paid sick leave, and health
        coverage; an hourly job may not. A $25-an-hour job with no
        paid time off and a $52,000 salary with 3 weeks of paid leave
        are not equal even though the annual gross matches — the
        salaried worker is paid for 2,080 hours and works about
        1,960 — an effective rate of $26.53 per hour actually worked —
        while the hourly worker is paid only for the hours
        worked. Put a value on the benefits before you compare the
        rates.
      </p>

      <p className="mt-3 leading-relaxed text-slate-600">
        And if the hourly offer is freelance work rather than a W-2
        job, the rate needs to be higher still. As a rule of thumb —
        not a precise figure — a 1099 hourly rate generally needs to
        be 25%–40% higher than the equivalent W-2 hourly rate to cover
        the employer half of FICA (7.65%), unpaid time off and
        holidays, and benefits such as health coverage that a W-2
        employer would pay for. On that rule of thumb, a $30-an-hour
        W-2 job is roughly a $37.50- to $42.00-an-hour freelance rate.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        For a sense of where the numbers sit nationally: the Bureau of
        Labor Statistics reported median usual weekly earnings of{" "}
        <strong>$1,232</strong> for full-time wage and salary workers
        in the third quarter of 2026 — about $64,064 a year, or{" "}
        <strong>$30.80 an hour</strong> at 2,080 hours. The median was
        $1,352 a week for men and $1,127 for women. Those are
        national medians across all occupations, so your own
        occupation and city matter more than the national figure — but
        they are a useful anchor when an offer feels high or low and
        you cannot tell which.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        7 common salary-to-hourly conversion mistakes
      </h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-slate-600">
        <li className="leading-relaxed">
          <strong>Dividing by 2,000 instead of 2,080.</strong> The
          round number is tempting and it is wrong. On a $60,000 salary
          it gives $30.00 an hour instead of $28.85 — a $1.15-an-hour
          overstatement, or about $2,400 a year if you use the wrong
          rate to price a job. The year is 52 weeks, not 50.
        </li>
        <li className="leading-relaxed">
          <strong>Using 2,080 for a part-time schedule.</strong> A
          30-hour week is 1,560 hours a year, not 2,080. Dividing a
          part-time salary by 2,080 understates the hourly rate by a
          quarter — a $39,000 salary at 30 hours a week is $25.00 an
          hour, not $18.75.
        </li>
        <li className="leading-relaxed">
          <strong>Forgetting unpaid weeks.</strong> A school-term
          contract or a seasonal job with 4 unpaid weeks is 1,920 paid
          hours, not 2,080. Using 52 weeks when only 48 are paid
          understates the hourly rate by $2.40 an hour on a $60,000
          salary — and overstates the annual pay of the hourly job you
          are comparing it with.
        </li>
        <li className="leading-relaxed">
          <strong>Multiplying weekly pay by 4 for the month.</strong>{" "}
          A month is 4.33 weeks, not 4. Weekly × 4 understates monthly
          pay by about 8% — $1,153.85 a week is $5,000 a month, not
          $4,615.40. Always divide the annual figure by 12.
        </li>
        <li className="leading-relaxed">
          <strong>Comparing a gross rate with a net one.</strong>{" "}
          The salary-to-hourly rate is gross pay. If you compare it
          with what actually lands in your bank account — or with a
          freelance rate that has to cover self-employment tax and
          benefits — you are comparing two different things. Convert
          gross to gross, then run the winner through the paycheck
          calculator for the net figure.
        </li>
        <li className="leading-relaxed">
          <strong>Folding a bonus into the salary.</strong> A bonus
          is not pay for your hours. A $60,000 salary with a $5,000
          bonus is $28.85 an hour, not $31.25 — the $65,000 figure only
          applies if the bonus is guaranteed, and most are not.
        </li>
        <li className="leading-relaxed">
          <strong>Assuming salary means no overtime.</strong> Salary
          is only half the test. A non-exempt salaried worker is owed
          overtime past 40 hours a week — at 1.5 times the regular rate
          for a salary intended to cover a 40-hour week, and only the
          extra 0.5× premium if the salary is intended to cover more
          than 40 hours. The exempt worker gets none. Know which one
          you are before you accept a salary for a 50-hour week.
        </li>
      </ol>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        How the PaycheckBeam salary to hourly calculator works
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The paycheck calculator on this site works as both a salary
        to hourly calculator and an hourly to salary calculator, and
        it uses the same formula as this guide. Enter your pay as a
        salary with your usual hours
        per week, and it derives your hourly rate as salary ÷ (hours
        per week × 52) — so a $60,000 salary at 40 hours a week
        becomes $28.85 an hour inside the calculator, and at 45 hours
        a week it becomes $25.64. That derived rate is what any
        overtime is calculated from: overtime hours are the hours
        above 40 a week, paid at the multiplier you choose (1.5 times
        by default), and never double-counted. One case to enter
        carefully: a $60,000 salary at 45 hours a week with overtime
        switched on and 5 overtime hours a week (10 per biweekly
        paycheck) produces $63,333.33 a year, not $60,000 — the
        calculator treats the salary as straight-time pay for all 45
        hours ($53,333.33 for the 40 regular hours) and adds the 5
        overtime hours at 1.5 times ($10,000.00) on top. A non-exempt
        salaried worker whose $60,000 is intended to cover a 40-hour
        week should instead enter 40 hours a week plus 5 overtime
        hours: that gives $28.85 an hour, $60,000 of regular pay, and
        $11,250 of overtime, for $71,250 a year. If overtime is
        switched off, no overtime is included at all — and for a
        salaried worker with no overtime, the salary itself is the
        annual regular gross, so the calculator does not drift by a
        cent from rate × hours × 52. Switch to hourly pay and it
        annualizes the other way: hourly rate × hours per week × 52.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        One limit to know: the calculator spreads your pay evenly
        across the hours you enter, exactly like the formula in this
        guide. It does not model unpaid weeks — if your year has
        unpaid leave, enter the salary as it stands and check the
        hourly rate against the unpaid-weeks table above. And it does
        not value benefits: health coverage, paid time off, and a
        401(k) match are worth real money, and they belong in your
        comparison even though they never appear in an hourly rate.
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
          The 2,080-hour year is the Bureau of Labor Statistics&apos;
          own convention: in its Occupational Employment and Wage
          Statistics, annual wages are calculated by multiplying the
          hourly mean wage by a &ldquo;year-round, full-time&rdquo;
          hours figure of 2,080 hours. The median weekly earnings of
          $1,232 are the BLS Usual Weekly Earnings release for the
          third quarter of 2026 (USDL-26-1604, October 21, 2026), not
          seasonally adjusted, for the nation&apos;s 122.2 million
          full-time wage and salary workers; the $64,064 annual and
          $30.80 hourly figures are this guide&apos;s own arithmetic
          from that weekly median, not BLS statistics. Fourth-quarter
          2026 figures are scheduled for release around January 20,
          2027, when the live BLS page updates to the newer quarter.
          The overtime
          rules are the U.S. Department of Labor&apos;s Fact Sheet
          #23 and the FLSA regulations at 29 CFR § 778.113 (salaried
          workers) and 29 CFR Part 541 (the $684-a-week salary test).
          The federal minimum wage of $7.25 is the Department of
          Labor&apos;s figure. Every worked example in this guide is
          hand-computed from those rules and double-checked by
          division: $60,000 ÷ 2,080 = $28.85, $25 × 2,080 = $52,000.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed">
          <li>
            <a href="https://www.bls.gov/oes/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              BLS Occupational Employment and Wage Statistics (OEWS)
            </a>{" "}
            — annual wages from the hourly mean wage using a year-round, full-time figure of 2,080 hours
          </li>
          <li>
            <a href="https://www.bls.gov/news.release/wkyeng.nr0.htm" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              BLS Usual Weekly Earnings of Wage and Salary Workers, Third Quarter 2026
            </a>{" "}
            — median $1,232 a week for full-time workers; $1,352 men, $1,127 women
          </li>
          <li>
            <a href="https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL Fact Sheet #23: Overtime Pay Requirements of the FLSA
            </a>{" "}
            — 40 hours, 1.5x regular rate, workweek
          </li>
          <li>
            <a href="https://www.law.cornell.edu/cfr/text/29/778.113" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              29 CFR § 778.113
            </a>{" "}
            — salaried employees: the regular rate is the salary divided by the hours it is intended to compensate
          </li>
          <li>
            <a href="https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL Fact Sheet #17A: Exemption for Executive, Administrative, Professional, Computer &amp; Outside Sales Employees
            </a>{" "}
            — EAP duties and salary tests, $684 a week
          </li>
          <li>
            <a href="https://www.dol.gov/agencies/whd/minimum-wage" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              DOL Minimum Wage
            </a>{" "}
            — federal minimum wage $7.25 an hour
          </li>
          <li>
            <a href="https://www.dir.ca.gov/DIRNews/2025/2025-118.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              California Department of Industrial Relations (2026)
            </a>{" "}
            — minimum wage $16.90 an hour; exempt minimum salary $70,304 a year ($1,352 a week)
          </li>
          <li>
            <a href="https://dol.ny.gov/node/15251" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              New York Department of Labor: Minimum Wage Frequently Asked Questions
            </a>{" "}
            — 2026 exempt salary $1,275.00 a week downstate (New York City, Nassau, Suffolk, Westchester), $1,199.10 a week elsewhere in the state
          </li>
          <li>
            <a href="https://www.lni.wa.gov/workers-rights/wages/overtime/changes-to-overtime-rules" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              Washington Department of Labor &amp; Industries: Changes to Overtime Rules
            </a>{" "}
            — 2026 exempt salary threshold $1,541.70 a week ($80,168.40 a year)
          </li>
        </ul>
        {/* Maintenance: refresh the BLS median figures when the Q4 2026 Usual Weekly Earnings release publishes (expected around January 20, 2027). */}
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Last reviewed: December 7, 2026. All figures are estimates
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
          Run your own salary numbers
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">
          Enter your salary and your usual hours per week in the paycheck
          calculator to see your hourly rate, your overtime, and your
          take-home pay after federal, state, Social Security, and
          Medicare — all from the same formula as this guide.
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
