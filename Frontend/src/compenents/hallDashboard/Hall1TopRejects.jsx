import React from "react";


export const Hall1TopRejects = () => {
  return (
    <div className="bg-white border border-slate-200 p-5">

      <h3 className="text-lg font-semibold mb-4">
        Top Rejection Machines
      </h3>

      <div className="space-y-3">

        <div className="border border-red-200 p-3">
          M-3 : 42 Reject
        </div>

        <div className="border border-red-200 p-3">
          M-7 : 38 Reject
        </div>

        <div className="border border-red-200 p-3">
          M-12 : 35 Reject
        </div>

      </div>

    </div>
  );
};