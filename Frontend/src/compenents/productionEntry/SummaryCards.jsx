import React from "react";

const SummaryCards = ({
  target,
  actual,
  reject,
  efficiency,
}) => {
  return (
    <div
      className="
      grid
      grid-cols-2
      lg:grid-cols-4
      gap-2
      mb-1
      "
    >
      {/* TARGET */}

      <div
        className="
        bg-white
        border
        border-blue-200
        p-4
        shadow-sm
        "
      >
        <p
          className="
          text-xs
          text-slate-500
          mb-1
          "
        >
          Target
        </p>

        <h3
          className="
          text-2xl
          font-bold
          text-blue-600
          "
        >
          {target || 0}
        </h3>
      </div>

      {/* ACTUAL */}

      <div
        className="
        bg-white
        border
        border-green-200
        p-4
        shadow-sm
        "
      >
        <p
          className="
          text-xs
          text-slate-500
          mb-1
          "
        >
          Actual
        </p>

        <h3
          className="
          text-2xl
          font-bold
          text-green-600
          "
        >
          {actual || 0}
        </h3>
      </div>

      {/* REJECT */}

      <div
        className="
        bg-white
        border
        border-red-200
        p-4
        shadow-sm
        "
      >
        <p
          className="
          text-xs
          text-slate-500
          mb-1
          "
        >
          Reject
        </p>

        <h3
          className="
          text-2xl
          font-bold
          text-red-600
          "
        >
          {reject || 0}
        </h3>
      </div>

      {/* EFFICIENCY */}

      <div
        className="
        bg-white
        border
        border-orange-200
        p-4
        shadow-sm
        "
      >
        <p
          className="
          text-xs
          text-slate-500
          mb-1
          "
        >
          Efficiency
        </p>

        <h3
          className="
          text-2xl
          font-bold
          text-orange-600
          "
        >
          {efficiency || 0}%
        </h3>
      </div>
    </div>
  );
};

export default SummaryCards;