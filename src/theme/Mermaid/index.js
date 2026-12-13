import React from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import Mermaid from '@theme-original/Mermaid';

export default function ThemedMermaid(props) {
  const {colorMode} = useColorMode();
  // Mermaid removes an existing SVG with the same ID before rendering.
  // Remount to get a fresh ID when the saved theme loads or changes.
  return <Mermaid key={colorMode} {...props} />;
}
