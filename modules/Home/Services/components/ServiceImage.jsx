import Image from 'next/image'
import React from 'react'
import service from '@/public/images/Service.webp'



const ServicesImage = () => {
  return (
    <div className='max-h-[900px] max-w-[430px]'>
      <Image
      src={service}
      width={900}
      height={900}
      alt="service Image"
      className="w-full h-full md:object-fill rounded-xl rounded-bl-[180px] "
      />
    </div>
  )
}

export default ServicesImage