import React from 'react';
import { trimString } from '../util/trimString';
import { getProductInfo } from '../util/getProductInfo';
import { applyUpdatedProperty } from '../util/applyUpdatedProperty';

const XComponent = ({ resultsToUse, updatedProperty } ) => {
  const results = React.useMemo(() => {
    const isProduct = resultsToUse.products && resultsToUse.products.length > 0;
    const base = isProduct ? (getProductInfo(resultsToUse) || resultsToUse) : resultsToUse;
    return applyUpdatedProperty(base, updatedProperty);
  }, [resultsToUse, updatedProperty]);

  // An <img> (not a CSS background) so referrerPolicy applies to the image request.
  return (
    <div className={"x-link-preview"} style={{ position: 'relative', overflow: 'hidden' }}>
      {results?.image ? (
        <img
          src={results.image}
          alt={''}
          referrerPolicy={'no-referrer'}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
        />
      ) : null}
      <a target={'_blank'} rel={'noopener noreferrer'} style={{ textDecoration: 'none', position: 'relative' }} href={results?.url}>
        <p className={"url-overlay"}>{trimString(results.title, 55)}</p>
      </a>
    </div>
  )

}

export default XComponent;
