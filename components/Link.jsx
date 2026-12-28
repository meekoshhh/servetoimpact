'use client';
import { useState } from 'react';
import NextLink from 'next/link';

// A link between pages. Next.js would fetch every linked page in view, each with its large picture; this waits until someone reaches for the link.
export default function Link(props) {
  const [near, setNear] = useState(false);
  return <NextLink {...props} prefetch={near ? null : false} onPointerEnter={() => setNear(true)} onFocus={() => setNear(true)} />;
}
