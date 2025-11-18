import Image from "next/image";

export default async function Blog() {
  const data = await fetch('/api/blog');
  const posts = await data.json();
  
  return (
    <>
      <div>Hello blog</div>
      
      {posts.map((post)=>(
        <li key={post.id}>{post.id} {post.title}</li>
      ))} 

      <Image src="/globe.svg" alt="globe logo" width="900" height="900" />
    </>
  );
}

