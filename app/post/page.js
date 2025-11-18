'use client'

import { useEffect, useState } from "react";

async function getBlog() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  return response.json()
} 

export default function Home() {
  const [blog, setBlog] = useState([])

  const initBlog = async() => {
    const blogs = await getBlog();
    setBlog(blogs)
  }
  useEffect(()=>{
    initBlog()
  },[])
  console.log(blog)
  
  return (
    <>
      <div>Hello page</div>
      {
        blog.map((b)=>(
          <div key={b.id}>{b.id} {b.title}</div>
        ))
      }
    </>
  );
}
