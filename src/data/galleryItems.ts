export interface GalleryPhoto {
  id: number;
  src: string;
  thumbSrc: string;
  alt: string;
  objectPosition?: string;
}

export interface GalleryStory {
  introParagraphs: string[];
  schoolName: string;
  schoolLocation: string;
  itemsIntro: string;
  items: { highlight: string; detail: string }[];
  closingParagraphs: string[];
  pullQuote: string;
  thankYou: string;
  authorName: string;
  authorTitle: string;
}

export interface GalleryCategory {
  slug: string;
  title: string;
  photos: GalleryPhoto[];
  story?: GalleryStory;
}

interface RawGalleryPhoto {
  src: string;
  thumbSrc: string;
  alt: string;
  objectPosition?: string;
}

interface RawGalleryCategory {
  slug: string;
  title: string;
  photos: RawGalleryPhoto[];
  story?: GalleryStory;
}

function buildCategoryPhotos(raw: RawGalleryPhoto[]): GalleryPhoto[] {
  return raw.map((photo, index) => ({
    ...photo,
    id: index + 1,
  }));
}

/**
 * Categorized gallery collections for isaiahadegoke.com.
 * Add new categorized sets here — each category's photos are automatically
 * numbered 1 through N with web-optimized assets and consistent presentation.
 */
const RAW_GALLERY_CATEGORIES: RawGalleryCategory[] = [
  {
    slug: 'the-assignment-and-tools-book-launch',
    title: '"The Assignment & The Tools" Book Launch 2026',
    photos: [
      { src: '/images/gallery/book-launch/launch-01.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-01.webp', alt: 'The Assignment and Tools Book Launch photo 1', objectPosition: '50% 45%' },
      { src: '/images/gallery/book-launch/launch-02.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-02.webp', alt: 'The Assignment and Tools Book Launch photo 2', objectPosition: '50% 42%' },
      { src: '/images/gallery/book-launch/launch-03.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-03.webp', alt: 'The Assignment and Tools Book Launch photo 3', objectPosition: '48% 55%' },
      { src: '/images/gallery/book-launch/launch-04.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-04.webp', alt: 'The Assignment and Tools Book Launch photo 4', objectPosition: '50% 50%' },
      { src: '/images/gallery/book-launch/launch-05.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-05.webp', alt: 'The Assignment and Tools Book Launch photo 5', objectPosition: '50% 50%' },
      { src: '/images/gallery/book-launch/launch-06.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-06.webp', alt: 'The Assignment and Tools Book Launch photo 6', objectPosition: '50% 35%' },
      { src: '/images/gallery/book-launch/launch-07.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-07.webp', alt: 'The Assignment and Tools Book Launch photo 7', objectPosition: '50% 28%' },
      { src: '/images/gallery/book-launch/launch-08.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-08.webp', alt: 'The Assignment and Tools Book Launch photo 8', objectPosition: '50% 30%' },
      { src: '/images/gallery/book-launch/launch-09.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-09.webp', alt: 'The Assignment and Tools Book Launch photo 9', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-10.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-10.webp', alt: 'The Assignment and Tools Book Launch photo 10', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-11.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-11.webp', alt: 'The Assignment and Tools Book Launch photo 11', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-12.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-12.webp', alt: 'The Assignment and Tools Book Launch photo 12', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-13.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-13.webp', alt: 'The Assignment and Tools Book Launch photo 13', objectPosition: '50% 40%' },
      { src: '/images/gallery/book-launch/launch-14.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-14.webp', alt: 'The Assignment and Tools Book Launch photo 14', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-15.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-15.webp', alt: 'The Assignment and Tools Book Launch photo 15', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-16.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-16.webp', alt: 'The Assignment and Tools Book Launch photo 16', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-17.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-17.webp', alt: 'The Assignment and Tools Book Launch photo 17', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-18.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-18.webp', alt: 'The Assignment and Tools Book Launch photo 18', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-19.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-19.webp', alt: 'The Assignment and Tools Book Launch photo 19', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-20.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-20.webp', alt: 'The Assignment and Tools Book Launch photo 20', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-21.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-21.webp', alt: 'The Assignment and Tools Book Launch photo 21', objectPosition: '42% 24%' },
      { src: '/images/gallery/book-launch/launch-22.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-22.webp', alt: 'The Assignment and Tools Book Launch photo 22', objectPosition: '50% 28%' },
      { src: '/images/gallery/book-launch/launch-23.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-23.webp', alt: 'The Assignment and Tools Book Launch photo 23', objectPosition: '50% 42%' },
      { src: '/images/gallery/book-launch/launch-24.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-24.webp', alt: 'The Assignment and Tools Book Launch photo 24', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-25.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-25.webp', alt: 'The Assignment and Tools Book Launch photo 25', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-26.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-26.webp', alt: 'The Assignment and Tools Book Launch photo 26', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-27.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-27.webp', alt: 'The Assignment and Tools Book Launch photo 27', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-28.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-28.webp', alt: 'The Assignment and Tools Book Launch photo 28', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-29.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-29.webp', alt: 'The Assignment and Tools Book Launch photo 29', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-30.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-30.webp', alt: 'The Assignment and Tools Book Launch photo 30', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-31.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-31.webp', alt: 'The Assignment and Tools Book Launch photo 31', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-32.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-32.webp', alt: 'The Assignment and Tools Book Launch photo 32', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-33.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-33.webp', alt: 'The Assignment and Tools Book Launch photo 33', objectPosition: '50% 26%' },
      { src: '/images/gallery/book-launch/launch-34.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-34.webp', alt: 'The Assignment and Tools Book Launch photo 34', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-35.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-35.webp', alt: 'The Assignment and Tools Book Launch photo 35', objectPosition: '48% 22%' },
      { src: '/images/gallery/book-launch/launch-36.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-36.webp', alt: 'The Assignment and Tools Book Launch photo 36', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-37.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-37.webp', alt: 'The Assignment and Tools Book Launch photo 37', objectPosition: '50% 24%' },
      { src: '/images/gallery/book-launch/launch-38.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-38.webp', alt: 'The Assignment and Tools Book Launch photo 38', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-39.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-39.webp', alt: 'The Assignment and Tools Book Launch photo 39', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-40.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-40.webp', alt: 'The Assignment and Tools Book Launch photo 40', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-41.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-41.webp', alt: 'The Assignment and Tools Book Launch photo 41', objectPosition: '50% 20%' },
      { src: '/images/gallery/book-launch/launch-42.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-42.webp', alt: 'The Assignment and Tools Book Launch photo 42', objectPosition: '50% 20%' },
      { src: '/images/gallery/book-launch/launch-43.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-43.webp', alt: 'The Assignment and Tools Book Launch photo 43', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-44.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-44.webp', alt: 'The Assignment and Tools Book Launch photo 44', objectPosition: '50% 20%' },
      { src: '/images/gallery/book-launch/launch-45.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-45.webp', alt: 'The Assignment and Tools Book Launch photo 45', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-46.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-46.webp', alt: 'The Assignment and Tools Book Launch photo 46', objectPosition: '50% 22%' },
      { src: '/images/gallery/book-launch/launch-47.webp', thumbSrc: '/images/gallery/book-launch/thumbs/launch-47.webp', alt: 'The Assignment and Tools Book Launch photo 47', objectPosition: '50% 22%' },
    ],
  },
  {
    slug: 'giving-back-through-education',
    title: 'Giving Back Through Education: The Impact of Our Book Launch Charity Initiative',
    photos: [
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__9__0d8b3349.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__9__0d8b3349.jpeg', alt: 'Giving Back Through Education charity outreach photo 1', objectPosition: '50% 35%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__1__5eb3bd57.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__1__5eb3bd57.jpeg', alt: 'Giving Back Through Education charity outreach photo 2', objectPosition: '50% 35%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__7__e0b5786d.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__7__e0b5786d.jpeg', alt: 'Giving Back Through Education charity outreach photo 3', objectPosition: '50% 32%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__3__c461403c.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__3__c461403c.jpeg', alt: 'Giving Back Through Education charity outreach photo 4', objectPosition: '50% 28%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__6__413b6c2b.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__6__413b6c2b.jpeg', alt: 'Giving Back Through Education charity outreach photo 5', objectPosition: '50% 32%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__8__6b5842ec.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__8__6b5842ec.jpeg', alt: 'Giving Back Through Education charity outreach photo 6', objectPosition: '50% 35%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__2__10858624.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__2__10858624.jpeg', alt: 'Giving Back Through Education charity outreach photo 7', objectPosition: '50% 32%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__11__c74eb4c3.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__11__c74eb4c3.jpeg', alt: 'Giving Back Through Education charity outreach photo 8', objectPosition: '50% 35%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__13__b2c139e3.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__13__b2c139e3.jpeg', alt: 'Giving Back Through Education charity outreach photo 9', objectPosition: '50% 35%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__10__46b9406c.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__10__46b9406c.jpeg', alt: 'Giving Back Through Education charity outreach photo 10', objectPosition: '50% 35%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__5__0bb27ac7.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__5__0bb27ac7.jpeg', alt: 'Giving Back Through Education charity outreach photo 11', objectPosition: '48% 45%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__15__c0899a51.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.41__15__c0899a51.jpeg', alt: 'Giving Back Through Education charity outreach photo 12', objectPosition: '50% 35%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__1__7ff1f037.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__1__7ff1f037.jpeg', alt: 'Giving Back Through Education charity outreach photo 13', objectPosition: '50% 30%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__3__6a24e2c9.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__3__6a24e2c9.jpeg', alt: 'Giving Back Through Education charity outreach photo 14', objectPosition: '50% 30%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__2__70502a8e.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42__2__70502a8e.jpeg', alt: 'Giving Back Through Education charity outreach photo 15', objectPosition: '50% 28%' },
      { src: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42_1726d076.jpeg', thumbSrc: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_12.19.42_1726d076.jpeg', alt: 'Giving Back Through Education charity outreach photo 16', objectPosition: '50% 32%' },
    ],
    story: {
      introParagraphs: [
        'As part of the launch of my book, The Assignment and the Tools: Kingdom Laws for Purpose, Excellence and Business, we made a commitment that a portion of the proceeds would be dedicated to supporting a charitable cause and making a meaningful difference in the lives of others.',
      ],
      schoolName: 'Akonfudi M/A Basic “A” School',
      schoolLocation: 'located in Assin Akonfudi, within the Assin North District of Ghana.',
      itemsIntro: 'We are delighted to report that we successfully provided the school with:',
      items: [
        { highlight: '100 school uniforms', detail: '' },
        { highlight: '100 school bags', detail: '' },
        { highlight: 'Educational materials', detail: 'to support teaching and learning.' },
      ],
      closingParagraphs: [
        'This initiative was driven by our belief that education is one of the most powerful tools for transforming lives and creating opportunities for future generations. Every child deserves access to the basic resources needed to learn, grow, and pursue their dreams with confidence.',
        'What began as a commitment during a book launch has become a practical expression of our belief that purpose goes beyond personal success. True impact is measured not only by what we achieve but also by the lives we touch and the opportunities we help create.',
        'We are deeply grateful to everyone who supported the book launch and contributed, directly or indirectly, to making this initiative possible. Your support has helped turn words into action and purpose into meaningful impact.',
      ],
      pullQuote: 'The assignment is bigger than us, and the tools we possess are meant to make a difference.',
      thankYou: 'Thank you for being part of this journey.',
      authorName: 'Isaiah Adegoke',
      authorTitle: 'The Assignment and the Tools: Kingdom Laws for Purpose, Excellence and Business',
    },
  },
];

export const DEFAULT_GALLERY_CATEGORY_SLUG = 'the-assignment-and-tools-book-launch';

export const GALLERY_CATEGORIES: GalleryCategory[] = RAW_GALLERY_CATEGORIES.map((category) => ({
  slug: category.slug,
  title: category.title,
  photos: buildCategoryPhotos(category.photos),
  story: category.story,
}));

export function getGalleryCategory(slug: string = DEFAULT_GALLERY_CATEGORY_SLUG): GalleryCategory {
  return (
    GALLERY_CATEGORIES.find((cat) => cat.slug === slug) ?? GALLERY_CATEGORIES[0]
  );
}

export const GALLERY_ITEMS: GalleryPhoto[] = getGalleryCategory().photos;
