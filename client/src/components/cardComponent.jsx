import { useState } from "react";

import { useTranslation } from "react-i18next";

const CardComponent = ({ product, onAdd, onView }) => {
  const [hovered, setHovered] = useState(false);

  const { t, i18n } = useTranslation();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="
        group relative overflow-hidden
        bg-white
        border border-gray-100
        rounded-3xl
        shadow-md hover:shadow-2xl
        transition-all duration-300
        hover:-translate-y-1
      "
    >
      {/* IMAGE */}
      <div className="overflow-hidden h-44">
        <img
          src={product.image}
          alt={product.name?.[i18n.language]}
          className="
            w-full h-full object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="text-gray-800 font-bold text-lg line-clamp-1">
              {product.name?.[i18n.language]}
            </h3>

            <p className="text-gray-500 text-sm mt-1 line-clamp-2">
              {product.desc?.[i18n.language]}
            </p>
          </div>

          <div
            className="
              bg-orange-500
              text-white
              text-xs
              font-semibold
              px-2
              py-1
              rounded-full
            "
          >
            {product.categoryId?.name?.[i18n.language] || "Food"}
          </div>
        </div>

        {/* PRICE */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-orange-500">
            {product.price} EGP
          </span>

          <button
            onClick={onAdd}
            className="
              bg-orange-500
              hover:opacity-90
              text-white
              w-10
              h-10
              rounded-full
              text-xl
              font-bold
              transition
            "
          >
            +
          </button>
        </div>

        {/* STOCK */}
        <div className="mt-2 text-sm text-gray-500">
          {t("stock")}: {product.stock}
        </div>

        {/* VIEW BTN */}
        <button
          onClick={onView}
          className="
            mt-3
            w-full
            bg-gray-100
            hover:bg-gray-200
            text-gray-800
            py-2
            rounded-xl
            transition
          "
        >
          {t("viewDetails")}
        </button>
      </div>

      {/* NEW BADGE */}
      {product.isnew && (
        <div
          className="
            absolute
            top-3
            left-3
            bg-red-500
            text-white
            text-xs
            px-3
            py-1
            rounded-full
            shadow
          "
        >
          NEW
        </div>
      )}
    </div>
  );
};

export default CardComponent;
