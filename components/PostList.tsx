import { Post } from '@/types/Card'
import React from 'react'
import PostCard from './PostCard';
import styles from "./PostList.module.css"

type PostListProps = {
  list: Post[];
}

const PostList = ({list}: PostListProps) => {
  return (
    <div className={styles.list}>
      {list.slice(0,5).map((post) => (
        <PostCard 
        key={post.id}
        post={post}
        />
      ))}
    </div>
  )
}

export default PostList