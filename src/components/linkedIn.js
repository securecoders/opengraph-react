import React from 'react';
import { getProductInfo } from '../util/getProductInfo';
import psl from 'psl';
import { applyUpdatedProperty } from '../util/applyUpdatedProperty';

const LinkedInComponent = ({ resultsToUse, updatedProperty }) => {
  const results = React.useMemo(() => {
    const isProduct = resultsToUse.products && resultsToUse.products.length > 0;
    const base = isProduct ? (getProductInfo(resultsToUse) || resultsToUse) : resultsToUse;
    return applyUpdatedProperty(base, updatedProperty);
  }, [resultsToUse, updatedProperty]);
  let parsedUrl;

  try {
    parsedUrl = psl.parse(new URL(results?.url).hostname);
  } catch (e) {
    parsedUrl = null;
  }

  return (
    <div className={"linkedin-link-preview"}>
      <a target={'_blank'} rel={'noopener noreferrer'} href={results?.url} style={{ textDecoration: 'none'}}>
      {results?.image ? <img className={"linkedin-link-preview_image"} src={results?.image} alt={'alt'} referrerPolicy={'no-referrer'}/> : null}
      <div className={"linkedin-link-preview_description"}>
        <p className={"linkedin-link-preview_title"}>{results?.title}</p>
        <p className={"linkedin-link-preview_url"}>{parsedUrl?.domain}</p>
      </div>
      </a>
    </div>
  )
}

export default LinkedInComponent;
