import type { SpherePhotos } from '../components/CardSphere';
import PortfolioSphere from '../components/PortfolioSphere';
import photoManifest from '../photos.json';

const photos: SpherePhotos = Object.fromEntries(
  Object.entries(photoManifest as Record<string, { file: string; alt: string }>).map(
    ([slot, { alt }]) => [
      slot,
      { src: `/portfolio-photos/${slot}.webp`, fullSrc: `/portfolio-photos/${slot}-full.webp`, alt },
    ],
  ),
);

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
      <PortfolioSphere initialPhotos={photos} />
    </main>
  );
}
