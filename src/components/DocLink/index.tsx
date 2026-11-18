import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useDocsData, useDocsVersion} from '@docusaurus/plugin-content-docs/client';

export default function DocLink({
  docId,
  children,
}: {
  docId: string;
  children: ReactNode;
}): ReactNode {
  const {pluginId, version} = useDocsVersion();
  const {versions} = useDocsData(pluginId);
  const doc = versions
    .find((item) => item.name === version)
    ?.docs.find((item) => item.id === docId);

  if (!doc) {
    throw new Error(`Document ${docId} was not found in version ${version}`);
  }

  return <Link to={doc.path}>{children}</Link>;
}
