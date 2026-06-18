import './home.css'; 
import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";
import "./globals.css";
import Nav from "./components/Nav";





export default function Home() {
  return (
    <div className='whole'>
      <Nav />
    <main>
      <Hero
        title=" Finer things"
        tagline="take a look around and maybe you just might just uncover a new interest."
      />
      <CardGrid items={items} />
    </main>
   </div>
  );
}