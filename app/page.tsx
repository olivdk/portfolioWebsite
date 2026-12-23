import PhotoGrid, { type Photo } from '../components/PhotoGrid';
import photos from '../photo-catalog.json';

const previewPhotos: Photo[] = [
  { src: '/photo-preview/landscape.png', alt: 'Sample landscape image, 3:2' },
  { src: '/photo-preview/square.png', alt: 'Sample square image, 1:1' },
  { src: '/photo-preview/portrait.png', alt: 'Sample portrait image, 2:3' },
  { src: '/photo-preview/wide.png', alt: 'Sample wide image, 16:9' },
];

export default function Home() {
  return (
    <main className="portfolio">
      <header className="masthead">
        <h1 className="identity">Oliver van der Kouwe<br />Editorial Photography</h1>
        <div className="contact">
          <span>(669) 203 4324</span><br />
          <span>olivervanderkouwe<wbr />@gmail.com</span><br />
          <a href="https://www.instagram.com/olivervdk/" target="_blank" rel="noopener noreferrer">insta</a><br />
          <a href="https://www.linkedin.com/in/oliver-van-der-kouwe-a58501276/" target="_blank" rel="noopener noreferrer">linkedin</a>
        </div>
      </header>
      <PhotoGrid initialPhotos={photos.length ? photos : previewPhotos} />
    </main>
  );
}
