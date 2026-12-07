
import Eyebrow from '../Components/ui/Eyebrow';
import AboutCTA from './ui/AboutCTA';

const capabilities = [
  {
    number: '01',
    title: 'Chartered accountant-led audit and accounting',
    description:
      'Qualified Chartered Accountants deliver statutory audit and accounting services guided by IFRS and ISA.',
    points: [
      'Financial statements preparation and review',
      'Audit opinions and audit-readiness support',
      'Accounting policies and documentation',
      'Controller and outsourced CFO services',
    ],
  },
  {
    number: '02',
    title: 'Tax compliance and tax accounting',
    description:
      'Support across UAE Corporate tax, VAT, transfer pricing and other applicable tax obligations.',
    points: [
      'Corporate tax computations and returns',
      'VAT registration, filing and health checks',
      'Transfer pricing benchmarking, policies and documentation',
      'Authority-query and representation support',
    ],
  },
  {
    number: '03',
    title: 'Business valuation and financial modelling',
    description:
      'Independent analysis for transactions, fundraising, shareholder matters and financial reporting.',
    points: [
      'DCF and market-multiple valuation',
      'Purchase price allocation and impairment',
      'Feasibility studies and investment appraisal',
      'Financial due diligence and deal support',
    ],
  },
  {
    number: '04',
    title: 'Internal control and outsourced finance',
    description:
      'Practical finance operations and control frameworks for growing UAE businesses.',
    points: [
      'SOP design and control testing',
      'Monthly closes, MIS dashboards and KPIs',
      'AR/AP, reconciliation and inventory controls',
      'Part-time CFO and strategic advisory',
    ],
  },
];

export default function ConnectedCapability() {
  return (
    <section className="
      px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24
    ">
      <div className="inner-section mx-auto">

        {/* Section Heading */}
        <div className="
          mb-10
          grid grid-cols-1
          items-end gap-6
          lg:grid-cols-[1.2fr_0.8fr]
          lg:gap-16
        ">

          <div>
            <Eyebrow className="mb-7 text-[#13AFC0]">
              CONNECTED CAPABILITY
            </Eyebrow>

            <h2 className="
              max-w-3xl!
              text-4xl! font-medium!
              leading-[1.12]! tracking-tight!
              text-[#172E50]
              sm:text-5xl!
            ">
              Audit, tax and financial advisory under one roof.
            </h2>
          </div>


          <div>
              <p className="
            
          ">
            Support for mainland and free-zone companies
            from financial reporting to complex decisions.
          </p>

           <AboutCTA
              text="About The Alchemii"
              href="/about"
            />
          </div>

          

        </div>

        {/* Capability Grid */}
        <div className="
          grid grid-cols-1
          border-l border-t border-[#D6DDE5]
          md:grid-cols-2
        ">

          {capabilities.map((item) => (
            <div
              key={item.number}
              className="
                flex flex-col
                border-b border-r border-[#D6DDE5]
                p-6
                md:p-8
                lg:p-9
              "
            >

              {/* Number */}
              <span className="
                mb-7
                text-[11px] font-semibold
                tracking-wide text-pink
              ">
                {item.number}
              </span>

              {/* Title */}
              <h3 className="
                mb-3!
                text-xl! font-medium!
                leading-snug tracking-tight
                text-[#172E50]
              ">
                {item.title}
              </h3>

              {/* Description */}
              <p className="
                text-sm! leading-relaxed!
                text-[#536174]!
              ">
                {item.description}
              </p>

              {/* Divider */}
              <div className="
                my-6
                border-t border-[#D6DDE5]
              " />

              {/* Points */}
              <ul className="flex flex-col gap-4">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="
                      flex items-start gap-3
                      text-sm leading-relaxed
                      text-[#536174]
                    "
                  >
                    <span className="
                      mt-0.5 shrink-0
                      text-base font-semibold
                      text-pink
                    ">
                      ✓
                    </span>

                    <span>{point}</span>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
