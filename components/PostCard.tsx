import { Post } from '@/types/Card'
import Link from 'next/link';
import React from 'react';
import styles from "./PostCard.module.css"

type PostCardProps = {
    post: Post;
}

const PostCard = ({post}: PostCardProps) => {
  return (
    <div className={styles.card}>
        <h5 className={styles.titleSh}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </h5>

        <p className={styles.bodySh}>
            {post.body}
        </p>
    </div>
  )
}

export default PostCard