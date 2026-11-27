import { Suspense } from "react";
import { connection } from "next/server";

async function CopyrightYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

const Footer = () => {
  return (
    <footer className=' text-white flex justify-center  items-center
     px-4 h-16 bg-blue-950' >
      <p className="text-center">
        Copyright &copy;{" "}
        <Suspense fallback={<span aria-hidden="true">&nbsp;&nbsp;&nbsp;&nbsp;</span>}>
          <CopyrightYear />
        </Suspense>{" "}
        Get me A Chai - All rights reserved
      </p>
    </footer>
  )
}

export default Footer
