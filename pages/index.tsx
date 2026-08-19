import PostList from "@/components/PostList";
import { Post } from "@/types/Card";
import { error } from "console";
import { GetStaticProps } from "next";
import styles from "./index.module.css"

type PostListProps = {
  list: Post[];
}

export default function HomePage({list}: PostListProps) {
  return (
    <div className={styles.home}>
      <h2 className={styles.header}>Home</h2>
      <PostList list={list} />
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => {

  try {
  const response = await fetch (
    "https://jsonplaceholder.typicode.com/posts"
  );

  const result = await response.json()

  return {
    props: {
      list: result
    },
    revalidate: 5,
  }
  } catch {
    return {
      props: {
        list: [],
        error: error,
      },
      revalidate: 5,
    }
  }
}
 
