interface Post {
  url: string;
  frontmatter: {
    title: string;
    date: string;
    description: string;
    tags?: string[];
  };
}

export function getPosts(): Post[] {
  const posts = Object.values(
    import.meta.glob<Post>(["../pages/posts/*.mdx", "!../pages/posts/_*.mdx"], { eager: true }),
  );
  return posts.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
  );
}
