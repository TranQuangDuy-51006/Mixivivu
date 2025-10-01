import { Metadata } from "next";

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlog(slug);

  return <h1>Blog: {post.name}</h1>;
}

const getBlog = async (slug: string) => {
  const movie = await fetch(`http://localhost:3008/movies/${slug}`).then(
    (res) => res.json()
  );

  return movie;
};
