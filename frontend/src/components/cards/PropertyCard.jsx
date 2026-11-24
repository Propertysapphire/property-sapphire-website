import React from 'react';
import FlatCard from './FlatCard';
import VillaCard from './VillaCard';
import CommercialCard from './CommercialCard';
import PlotCard from './PlotCard';

export const PropertyCard = ({ property, className = '' }) => {
  if (!property) return null;

  switch (property.category) {
    case 'Villas':
      return <VillaCard villa={property} className={className} />;
    case 'Office Space':
    case 'Commercial':
      return <CommercialCard commercial={property} className={className} />;
    case 'Plots':
      return <PlotCard plot={property} className={className} />;
    case 'Flats':
    default:
      return <FlatCard flat={property} className={className} />;
  }
};

export default PropertyCard;
