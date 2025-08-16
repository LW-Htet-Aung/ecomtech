import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {};

const Logo = (props: Props) => {
  return (
    <Link href="/" className="flex items-center gap-1">
      <Image
        alt="Logo"
        src="/logo.png"
        width={36}
        height={36}
        className="size-6 md:size-9"
      />
      <p className="hidden md:block font-medium tracking-wider ">EcomTech</p>
    </Link>
  );
};

export default Logo;
