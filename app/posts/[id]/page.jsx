import React from 'react'

const page =async ({params}) => {
         // console.log('==========  ' + params)
         const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`, {
                  next: {
                           revalidate: 120
                  }
         })
         const post = await response.json()
         console.log(post)
  return (
    <div className='w-75 mx-auto text-center p-2 rounded shadow-sm d-flex flex-column gap-4' style={{marginTop: '8rem' }}>
         <h2 className='fw-bold'>{post.title}</h2>
         <p>{post.body}</p>
    </div> 
  )
}

export default page