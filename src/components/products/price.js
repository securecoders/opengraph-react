import React from 'react';
import currencyMappings from '../../util/currencyMappings.json';

// Scraped prices: only show a finite, positive number (0 and -1 mean "no price").
const toPrice = (value) => {
    if (value === null || value === undefined || value === '') return null;
    const n = typeof value === 'number' ? value : parseFloat(String(value).replace(/,/g, ''));
    return Number.isFinite(n) && n > 0 ? n : null;
};

const RenderPrice = ({ offer, resultsToUse, hidePrice }) => {
    if(!offer){
      return false
    }
    const price = toPrice(offer.price) ?? toPrice(offer.highPrice) ?? toPrice(offer.lowPrice);
    const currencyMatch = typeof offer.currency === 'string' && Object.prototype.hasOwnProperty.call(currencyMappings, offer.currency)
      ? currencyMappings[offer.currency]
      : null;
    return (
      <p className={'product-information_container'}>
        { price !== null && !hidePrice && <span className={'priceText'}>{`${currencyMatch && currencyMatch.symbol ? currencyMatch.symbol : ''}${price}`}</span>}
        <span className={'greyText'}> from {resultsToUse.site_name}</span>
      </p>
    )
};

export default RenderPrice;
