import { BuilderComponent, builder } from '@builder.io/react';

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY);

export default function Home({ content }) {
  return (
    <div>
      <h1>My Figma Design via Builder.io</h1>
      <BuilderComponent content={content} model="page" />
    </div>
  );
}

export async function getStaticProps() {
  const content = await builder.get('page', { url: '/' }).promise();
  return {
    props: { content: content || null },
    revalidate: 5, // optional: Incremental Static Regeneration
  };
}