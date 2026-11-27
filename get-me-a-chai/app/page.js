import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center flex-col items-center text-white h-[44vh] px-5 md:px-0 text-xs md:text-base">
        <div className="font-bold md:text-4xl flex justify-center items-center gap-2 text-xl ">Buy Me a Chai
          <span><img className="invertImg" src="/tea.gif" width={50} alt="" /></span>
        </div>
        <p className="text-center mt-4 md:text-left">
          A crowdfunding platform for creators. Get funded by your fans and followers. Start now!
        </p>

        <div className="flex gap-4 mt-4">
          <Link href="/login">
            <button
              type="button"
              className="text-white bg-gradient-to-br from-purple-600 to-blue-500 rounded-md text-sm px-4 py-2.5"          >
              Start Here
            </button>
          </Link>


          <Link href="/about">
            <button

              type="button"
              className="text-white bg-gradient-to-br from-purple-600 to-blue-500 rounded-md text-sm px-4 py-2.5"          >
              Read More
            </button>
          </Link>
        </div>


      </div>
      <div className="bg-white h-1 opacity-10">
      </div>
      <div className="text-white container mx-auto pb-32 pt-14 px-10">
        <h1 className="text-3xl font-bold text-center mb-14">Your Fans can buy you a Chai</h1>

        <div className="flex gap-5 justify-around   ">


          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2" src="/man.gif" width={88} alt="" />
            <p className="font-bold text-center">Your Fans want to help</p>
            <p className=" text-center">Your fans are available for you to help you</p>
          </div>


          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2" src="/coin.gif" width={88} alt="" />
            <p className="font-bold text-center">Your Fans want to help</p>
            <p className=" text-center">Your fans are available for you to help you</p>
          </div>


          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2" src="/group.gif" width={88} alt="" />
            <p className="font-bold text-center">Your Fans want to help</p>
            <p className=" text-center">Your fans are available for you to help you</p>
          </div>
        </div>
      </div>


      <div className="bg-white h-1 opacity-10">
      </div>

      <div className="text-white container mx-auto pb-32 pt-14
      flex flex-col justify-center items-center ">
        <h1 className="text-3xl font-bold text-center mb-14">Learn more about us</h1>

        <div className="relative mx-auto aspect-video w-[92%] max-w-4xl overflow-hidden rounded-xl border border-white/10 shadow-xl sm:w-[90%]">
          <iframe
            className="absolute inset-0 h-full w-full"
            src="https://www.youtube.com/embed/ojuUnfqnUI0?si=wMUv4DG3ia6Wt4zn"
            title="Learn more about Get Me A Chai"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </>
  );
}
