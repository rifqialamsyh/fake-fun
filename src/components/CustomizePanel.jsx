import React from "react";

function CustomizePanel({ activity, onChange, onImageUpload, onExport }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...activity, [name]: value });
  };

  return (
    <div className="p-4 bg-white rounded shadow space-y-4">
      <h2 className="text-lg font-semibold mb-2 text-white bg-black p-2 rounded">
        Customize Your Activity
      </h2>

      <label className="block text-sm font-medium mb-1 text-black">
        Your Activity Name
      </label>
      <input
        type="text"
        name="route"
        value={activity.route}
        onChange={handleChange}
        placeholder="Route name"
        className="w-full p-2 border rounded bg-black"
      />

      <label className="block text-sm font-medium mb-1 text-black">
        The Distance
      </label>
      <input
        type="text"
        name="distance"
        value={activity.distance}
        onChange={handleChange}
        placeholder="Distance (km)"
        className="w-full p-2 border rounded bg-black"
      />

      <label className="block text-sm font-medium mb-1 text-black">
        Your Desired Pace
      </label>
      <input
        type="text"
        name="pace"
        value={activity.pace}
        onChange={handleChange}
        placeholder="Pace (/km)"
        className="w-full p-2 border rounded bg-black"
      />

      {/* Duration is now read-only and auto-calculated */}
      <div>
        <label className="block text-sm font-medium mb-1 text-black">
          Duration (auto)
        </label>
        <input
          type="text"
          name="duration"
          value={activity.duration}
          readOnly
          disabled
          className="w-full p-2 rounded bg-gray-300 text-black cursor-not-allowed"
        />
      </div>

      <div className="bg-black p-4 rounded">
        <label className="block text-sm font-medium mb-1 text-white">
          Background Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={onImageUpload}
          className="border p-2 *w-full rounded bg-white text-black"
        />
      </div>

      <div className="bg-black p-4 rounded flex flex-row justify-between h-auto">
        <label className="block text-sm font-medium mb-2 text-white">
          Show Strava Logo
        </label>
        <label className="inline-flex items-center cursor-pointer">
          <span className="relative">
            <input
              type="checkbox"
              checked={activity.showLogo}
              onChange={(e) =>
                onChange({ ...activity, showLogo: e.target.checked })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-orange-500 transition-colors"></div>
            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5"></div>
          </span>
        </label>
      </div>

      <button
        onClick={onExport}
        className="w-full bg-black text-white py-2 rounded "
      >
        Export Strava Image
      </button>
    </div>
  );
}

export default CustomizePanel;
