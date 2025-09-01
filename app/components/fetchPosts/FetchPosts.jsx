import Link from 'next/link';
import React from 'react'
import styles from './fetchData.module.css'

const FetchPosts = ({posts}) => {
  return (
    <>{
         posts.map((post) => {
          
          return (
            <Link key={post.id} href={"posts/"+post.id.toString()} className="text-dark fw-light w-100" >
              <div
                className={`${styles.post} border shadow-md text-center p-5 rounded`} style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}
              >
                <h3 className="w-100">{post.title}</h3>
              </div>
            </Link>
          );
        })
    }</>
  )
}

export default FetchPosts