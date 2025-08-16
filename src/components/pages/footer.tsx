import Link from "next/link";
import React from "react";
import Logo from "./logo";

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="mt-16 flex flex-col justify-between gap-8 md:gap-0 items-center md:flex-row md:items-start bg-gray-800 p-8 rounded-lg ">
      <div className="text-white flex flex-col gap-3 items-center md:items-start">
        <Logo />
        <p className="text-sm text-gray-100">
          Copyright &copy; {currentYear} EcomTech
        </p>
        <p className="text-sm text-gray-100">All rights reserved</p>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="/">Homepage</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Services</Link>
        <Link href="/">Privacy Policy</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Product</p>
        <Link href="/">All Products</Link>
        <Link href="/">New Arrivals</Link>
        <Link href="/">Best Sekkers</Link>
        <Link href="/">Sales</Link>
      </div>
      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Category</p>
        <Link href="/">About</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Blog</Link>
        <Link href="/">Afflicate Program</Link>
      </div>
    </footer>
  );
};

export default Footer;
