'use client';
import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import the component to prevent SSR
const DIYvsProComparisonNoSSR = dynamic(
  () => import('./DIYvsProComparisonContent'),
  { ssr: false }
);

export default function DIYvsProComparison() {
  return <DIYvsProComparisonNoSSR />;
}