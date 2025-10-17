import React from "react";

const WalkthroughBox = () => (
  <div className="bg-white rounded-xl shadow p-6 max-w-md mx-auto mt-10 flex items-center gap-4">
    <div>
      <span className="font-bold text-yellow-600">Marketwatch</span>
      <div className="text-gray-500 mt-1 text-sm">
        This is where you add your favorite destinations and monitor user activity.
      </div>
    </div>
    <button className="ml-auto bg-yellow-600 text-white rounded px-4 py-2 text-sm hover:bg-indigo-700">
      Next
    </button>
  </div>
);

export default WalkthroughBox;