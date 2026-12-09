import React from 'react';
import { getProductInfo } from '../util/getProductInfo';
import { applyUpdatedProperty } from '../util/applyUpdatedProperty';

const FacebookComponent = ({ resultsToUse, updatedProperty }) => {
  const results = React.useMemo(() => {
    const isProduct = resultsToUse.products && resultsToUse.products.length > 0;
    const base = isProduct ? (getProductInfo(resultsToUse) || resultsToUse) : resultsToUse;
    return applyUpdatedProperty(base, updatedProperty);
  }, [resultsToUse, updatedProperty]);

  // An <img> (not a CSS background) so referrerPolicy applies to the image request.
  return (
    <div className={"facebook-link-preview"}>
      <a target={'_blank'} rel={'noopener noreferrer'} style={{ textDecoration: 'none'}} href={results?.url}>
      {results?.image ? <div style={{
        border: '1px solid #dddfe2',
        height: '274px',
      }}>
        <img
          src={results.image}
          alt={''}
          referrerPolicy={'no-referrer'}
          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
        />
      </div> : null}
        <div className="facebook-link-preview_description">
          <p style={{ textTransform: 'uppercase' }}>{results?.site_name}</p>
          <p style={{ fontSize: '16px', fontWeight: 600 }}>{results?.title}</p>
          <p style={{ fontSize: '14px' }}>{results?.description}</p>
        </div>
      </a>
    </div>
  )
}

export default FacebookComponent;
