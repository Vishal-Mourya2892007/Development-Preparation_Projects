import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className={`${poppins.variable} text-3xl font-bold`}>
            The best URL shortener in the market.
          </p>
          <p className="px-56 text-center">
            We are the most Straightforward URL shortener in the market. Most of the URL shorteners will track you or ask for your personal information, but we don't.
          </p>
          <div className="flex gap-2 justify-start">
            <Link href="/generate"><button className='text-white bg-purple-500 rounded-lg shodow-lg p-3 py-1 font-bold' >Try Now</button></Link>
            <Link href="/github"><button className='text-white bg-purple-500 rounded-lg shodow-lg p-3 py-1 font-bold'>GitHub</button ></Link>
          </div>
        </div>

        <div className="flex justify-start relative">
          <Image className="mix-blend-darken" src={"/vector.png"} alt="Img of vector" fill={true} />
        </div>
      </section>
    </main>
  );
}
