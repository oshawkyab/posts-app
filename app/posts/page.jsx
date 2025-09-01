import React, { Suspense } from "react";
import styles from "./posts.module.css";
import Link from "next/link";
import FetchPosts from "../components/fetchPosts/FetchPosts";
const page = async () => {
  // fetch posts from api
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: 'no-store'
  });
  const posts = await response.json();
  console.log(posts)
  return (
    <div
      className={` m-auto ${styles.mainContainer}  gap-4 shadow-sm container-lg rounded p-4`}
    >
      <h1 className="text-dark text-center mb-4">Show All Posts</h1>
      <div className={`${styles.container}`}>

        {posts &&
          <Suspense fallback={(
            <h1 className="text-center">Loading....</h1>
          )}>
            <FetchPosts posts={posts} />
          </Suspense>

        }
      </div>
    </div>
  );
};

export default page;
