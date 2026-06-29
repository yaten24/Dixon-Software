import React from "react";
import { HiOutlineArrowRight } from "react-icons/hi2";

const QuickAccessCard = ({ card, onClick }) => {
  const Icon = card.icon;

  const handleCardClick = () => {
    onClick(card);
  };

  const handleButtonClick = (e) => {
    e.stopPropagation();
    onClick(card);
  };

  return (
    <div
      onClick={handleCardClick}
      className={`
        group
        cursor-pointer
        rounded
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-blue-300
        hover:shadow-lg
        lg:p-5
      `}>
      {/* Header */}

      <div className="flex items-center justify-between">
        <div
          className={`
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded
            text-white
            transition-transform
            duration-300
            group-hover:scale-105
            ${card.color}
            md:h-14
            md:w-14
          `}>
          <Icon size={24} />
        </div>

        <HiOutlineArrowRight
          size={18}
          className="
            text-slate-300
            transition-all
            duration-300
            group-hover:translate-x-1
            group-hover:text-blue-600
          "
        />
      </div>

      {/* Body */}

      <div className="mt-4">
        <h3 className="text-lg font-bold text-slate-800 transition-colors duration-300 group-hover:text-blue-600 md:text-xl">{card.title}</h3>

        <p className="mt-2 min-h-[44px] text-xs leading-5 text-slate-500 md:text-sm">{card.description}</p>
      </div>

      {/* Footer */}

      <div className="mt-4 border-t border-slate-100 pt-4">
        <button
          onClick={handleButtonClick}
          className={`
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded
            py-2.5
            text-sm
            font-semibold
            text-white
            transition-all
            duration-300
            hover:opacity-90
            ${card.color}
          `}>
          Open Module
          <HiOutlineArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default QuickAccessCard;
