'use client';
import React, { useEffect } from 'react';
import { useTitle } from '../../../packages/components/TitleContext';

export default function About() {
  const { setTitle } = useTitle();
  useEffect(() => {
    setTitle('About Me');
  }, [setTitle]);

  return (
    <div>
      <p>Under Construction</p>
    </div>
  );
}
