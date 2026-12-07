
import {
  Plus,
  GraduationCap,
  Hotel,
  Utensils,
  ShoppingBag,
  Building2,
} from 'lucide-react';

import Eyebrow from '../Components/ui/Eyebrow';
import Button from './ui/Button';

const sectors = [
  {
    number: '01',
    title: 'Healthcare',
    description: 'Hospitals, clinics and medical providers',
    icon: Plus,
  },
  {
    number: '02',
    title: 'Education',
    description: 'Schools, universities and training institutes',
    icon: GraduationCap,
  },
  {
    number: '03',
    title: 'Hospitality & travel',
    description: 'Hotels, resorts and travel companies',
    icon: Hotel,
  },
  {
    number: '04',
    title: 'Food & consumer goods',
    description: 'Restaurants, distributors and FMCG businesses',
    icon: Utensils,
  },
  {
    number: '05',
    title: 'Retail',
    description: 'Inventory-led and multi-channel retail businesses',
    icon: ShoppingBag,
  },
  {
    number: '06',
    title: 'Infrastructure & real estate',
    description: 'Projects, development and property operations',
    icon: Building2,
  },
];

export default function SectorExperience() {
  return (
    <section className="
      px-6 md:px-12 lg:px-30 py-12 md:py-16 lg:py-24
    ">
      <div className="inner-section mx-auto">

        <div className="
          grid grid-cols-1
          items-start
          gap-12
          lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-20
        ">

          {/* Sticky Left Content */}
          <div className="
            self-start
            lg:sticky lg:top-24
          ">

            <Eyebrow className="mb-7 text-[#13AFC0]">
              SECTOR EXPERIENCE
            </Eyebrow>

            <h3 className="text-2xl! md:text-4xl! lg:text-5xl! font-medium text-ink max-w-md">
              Financial expertise shaped around your industry.
            </h3>

            <p className='my-4'>
              Relevant audit, accounting, tax and control support
              for organisations with different operating models
              and regulatory pressures.
            </p>

            <Button variant='primary'>
                Discover Your Sector
            </Button>


          </div>

          {/* Right Industry Cards */}
          <div className="
            grid grid-cols-1
            border-l border-t border-[#D6DDE5]
            sm:grid-cols-2
          ">

            {sectors.map((sector) => {
              const Icon = sector.icon;

              return (
                <div
                  key={sector.number}
                  className="
                    min-h-47.5
                    border-b border-r border-[#D6DDE5]
                    p-6
                    md:p-7
                    lg:p-8
                  "
                >

                  {/* Card Header */}
                  <div className="flex items-center gap-3">

                    <div className="
                      flex h-10 w-10
                      shrink-0 items-center justify-center
                      rounded-full
                      bg-[#EDF5F6]
                      text-pink
                    ">
                      <Icon size={17} strokeWidth={1.6} />
                    </div>

                    <span className="
                      text-[12px]! font-semibold!
                tracking-wide text-pink
                    ">
                      {sector.number}
                    </span>

                  </div>

                  {/* Card Content */}
                  <div className="mt-5 pl-0 sm:pl-10">

                    <h3 className="
                      text-[20px]! font-medium!
                      leading-snug
                      text-[#172E50]
                    ">
                      {sector.title}
                    </h3>

                    <p className="
                      mt-2 max-w-60
                      text-sm! leading-relaxed
                      text-[#536174]
                    ">
                      {sector.description}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>
      </div>
    </section>
  );
}
