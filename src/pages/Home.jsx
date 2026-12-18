import Banner from '../components/Banner.jsx';

function Home() {
  return (
    <main className="relative">
      <Banner />
      <p className="absolute bottom-[20px] left-[7.5%] font-[cursive] text-[23px] italic text-white">
        Code · Create · Innovate
      </p>
    </main>
  );
}

export default Home;