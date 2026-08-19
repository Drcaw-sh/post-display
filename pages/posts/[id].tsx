import { Post } from '@/types/Card'
import { GetStaticPaths, GetStaticProps } from 'next'
import React from 'react';
import styles from "./id.module.css";

type PostProps = {
    post: Post
}

const PostDetail = ({post}: PostProps) => {
  return (
    <div className={styles.detailPage}>
        <h4 className={styles.title}>
            {post.title}
        </h4>

        <p className={styles.body}>
            {post.body}
        </p>


    </div>
  )
}

export const getStaticProps: GetStaticProps = async ({params}) => {

    const id = params?.id as string;

    if (parseInt(id) > 5) {
        return { notFound: true }
    }

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${params?.id}`
    )

    const result = await response.json();

    return {
        props: {
            post: result
        }
    }
};

export const getStaticPaths: GetStaticPaths = async () => {
    return {
        paths: [],
        fallback:"blocking"
    }
}

export default PostDetail