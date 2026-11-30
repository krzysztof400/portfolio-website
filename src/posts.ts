interface Post {
  date: string
  title: string
  cover?: { src: string; alt: string }
  markdown: string
}

// Import a post body with: import firstPost from './posts/first-post.md?raw'
export const posts: readonly Post[] = [
  // {
  //   date: '2026-11-30',
  //   title: 'First post',
  //   cover: { src: '/feed/first-post/cover.jpg', alt: 'Describe the cover photo' },
  //   markdown: firstPost,
  // },
]
