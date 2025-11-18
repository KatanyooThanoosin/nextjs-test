import Image from "next/image";
import { headers } from "next/headers";

export default async function Blog() {
  
  const headersList = headers();
  const host = headersList.get('host');
  
  const data = await fetch(`https://${host}/api/blog`);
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

