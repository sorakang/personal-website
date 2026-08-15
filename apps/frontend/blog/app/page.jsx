'use client';
import React, { useEffect, useState } from 'react';
import { useTitle } from '../../packages/components/TitleContext.jsx';
import getPosts from '../api/getPosts.js';
import Post from '../../packages/components/Post.jsx';

export default function Blog() {
  const { setTitle } = useTitle();
  const [postData, setData] = useState([]);

  useEffect(() => {
    setTitle('My Blog');

    async function loadData() {
      const data = await getPosts();
      setData(data);
    }

    loadData();
  }, [setTitle]);

  return (
    <div>
      <Post posts={postData} />
    </div>
  );
}
