'use client';

import Marquee from 'react-fast-marquee';
import Image from 'next/image';
import Link from 'next/link';

const brands = [
  {
    name: 'Stamp Duty Calculators',
    href: '/stamp-duty-cal',
    logo: '/stamp.png',
  },
  {
    name: 'Coworkring Space calculators',
    href: '/stamp-duty-cal',
    logo: '/cow.png',
  },
   {
    name: 'Office Space calculators',
    href: '/stamp-duty-cal',
    logo: '/stamp.png',
  },
   {
    name: 'Stamp Duty Calculators',
    href: '/stamp-duty-cal',
    logo: '/stamp.png',
  },
  {
    name: 'Coworkring Space calculators',
    href: '/stamp-duty-cal',
    logo: '/cow.png',
  },
   {
    name: 'Office Space calculators',
    href: '/stamp-duty-cal',
    logo: '/stamp.png',
  },
 
  
];

export default function BrandsScroll() {
  return (
     <div className="bg-gray-50 py-8 px-4 text-center ">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        The Coworks Planning Tools
      </h2>

      <Marquee className='mt-12'
        speed={70}
        gradient={false}
        pauseOnHover={true}
        direction="left"
      >
        {brands.map((brand, index) => (
          <Link
            key={`${brand.name}-${index}`}
            href={brand.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-8 inline-block w-[250px] h-[80px] relative"
          >
            <h1 className='bg-gray-100 py-4 text-black'>{brand.name}</h1>
            {/* <Image
              src={brand.logo}
              alt={brand.name}
              fill
              className="object-contain"
            /> */}
          </Link>
        ))}
      </Marquee>
    </div>
  );
}
