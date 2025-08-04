import React from 'react'
import { assets } from '../../assets/assets';

export default function ReviewSection() {
  return (
    <section className="bg-primary py-10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 place-items-center justify-between gap-8">
        <img src={assets.GoogleReview} alt="Google" />
        <img src={assets.ClutchReview} alt="Clutch" />
        <img src={assets.UpCityReview} alt="Up City" />
      </div>
    </section>
  );
}
