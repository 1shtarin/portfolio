import HomeName from '../components/HomeName';
import HomeStage from '../components/HomeStage';
import ScrollHome from '../components/ScrollHome';
import PortfolioTV from '../components/PortfolioTV';
import Projects from './projects/page';
import Experience from './experience/page';
import About from './about/page';

export default function Home() {
  return (
    <ScrollHome>
      <HomeStage><HomeName /></HomeStage>
      <PortfolioTV />
      <Projects embedded />
      <Experience embedded />
      <About embedded />
      <footer className="scroll-footer"><a href="#home">Back to the beginning ↑</a><span>Kaixin Elliot Zhou</span></footer>
    </ScrollHome>
  );
}
