import useBaseUrl from '@docusaurus/useBaseUrl';
import React from 'react';

import styles from './styles.module.css';

export default function ApiReferenceEmbed(): React.JSX.Element {
  const src = useBaseUrl('/api-reference/');
  const specUrl = useBaseUrl('/openapi/otpki.openapi.yaml');

  return (
    <>
      <p className={styles.links}>
        <a href={src}>Open full API reference</a>
        <a href={specUrl} download>
          Download OpenAPI YAML
        </a>
      </p>
      <div className={styles.frameShell}>
        <iframe
          className={styles.frame}
          src={src}
          title="OTPKI API Reference"
          loading="lazy"
          referrerPolicy="same-origin"
          sandbox="allow-scripts allow-same-origin allow-downloads"
        />
      </div>
    </>
  );
}
