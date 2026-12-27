export const posts = [
  {
    slug: "Sample-one",
    label: "POST 1",
    articleLabel: "Article One",
    title: "Sample 1",
    subtitle: "Ipsum.",
    color: "bg-[#a6290d]",
  },
  {
    slug: "Sample-two",
    label: "POST 2",
    articleLabel: "Article Two",
    title: "Sample 2",
    subtitle: "Ipsum.",
    color: "bg-[#f2b705]",
  },
  {
    slug: "Sample-three",
    label: "POST 3",
    articleLabel: "Article Three",
    title: "Sample 3",
    subtitle: "Ipsum.",
    color: "bg-[#2f80ed]",
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
