import React from 'react';
import Cgetme from '@/services/CgetMe';

export default function DashboardPage() {
  return (
    <div className="p-4">
      <div className="bg-[url('/img/c.jpg')] flex flex-col bg-cover bg-center h-[500px] md:h-[700px] w-full rounded-3xl">

        <div className="flex flex-col h-full w-full px-6 md:px-24 py-20 md:py-40 gap-5">
          <h1 className="text-6xl text-white font-semibold max-w-[320px] md:max-w-[950px]">
            Finds The best Water Production in Indonesia
          </h1>

          <h3 className="text-sm md:text-xl text-gray-200 max-w-[300px] md:max-w-[600px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime dolores
            ipsa soluta obcaecati, facere modi nobis.
          </h3>
        </div>

      </div>
    </div>





  );
}