import { offers, specialOffersConfig } from '../../data/offers';
import { SectionHeading } from '../ui/SectionHeading';
import { OfferCard } from '../cards/OfferCard';

export default function SpecialOffersSection() {
  const activeOffers = offers.filter((offer) => offer.active === true);

  if (activeOffers.length === 0) {
    return null;
  }

  return (
    <section
      id="special-offers"
      className="section-space bg-white border-b border-[#DFDDD6]"
    >
      <div className="site-container">
        <SectionHeading
          eyebrow={specialOffersConfig.sectionTitle}
          title={specialOffersConfig.supportingHeading}
          description={specialOffersConfig.description}
        />

        <div className="space-y-8">
          {activeOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </div>
    </section>
  );
}
