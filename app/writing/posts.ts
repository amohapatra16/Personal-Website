export const posts = [
  {
    slug: "Sample-one",
    label: "POST 1",
    articleLabel: "Article One",
    title: "Sample 1",
    subtitle: "Ipsum.",
    color: "bg-[#828282]",
  },
  {
    slug: "Sample-two",
    label: "POST 2",
    articleLabel: "Article Two",
    title: "Sample 2",
    subtitle: "Ipsum.",
    color: "bg-[#333333]",
  },
  {
    slug: "Sample-three",
    label: "POST 3",
    articleLabel: "Article Three",
    title: "Sample 3",
    subtitle: "Ipsum.",
    color: "bg-[#f2c94c]",
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
