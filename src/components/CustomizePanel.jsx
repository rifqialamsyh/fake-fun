import React from "react";

function CustomizePanel({ activity, onChange, onImageUpload, onExport }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...activity, [name]: value });
  };

  return (
    <div className="p-4 bg-white rounded shadow space-y-4">
      <h2 className="text-lg font-semibold">Customize Activity</h2>

      <input
        type="text"
        name="route"
        value={activity.route}
        onChange={handleChange}
        placeholder="Route name"
        className="w-full p-2 border rounded bg-gray-500"
      />

      <input
        type="text"
        name="distance"
        value={activity.distance}
        onChange={handleChange}
        placeholder="Distance (km)"
        className="w-full p-2 border rounded bg-gray-500"
      />

      <input
        type="text"
        name="pace"
        value={activity.pace}
        onChange={handleChange}
        placeholder="Pace (/km)"
        className="w-full p-2 border rounded bg-gray-500"
      />

      <input
        type="text"
        name="duration"
        value={activity.duration}
        onChange={handleChange}
        placeholder="Duration (hh:mm:ss or mm:ss)"
        className="w-full p-2 border rounded bg-gray-500"
      />

      <div className="bg-gray-500 p-4 rounded">
        <label className="block text-sm font-medium mb-1 text-white">
          Background Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={onImageUpload}
          className="border"
        />
      </div>

      <div className="bg-gray-500 p-4 rounded">
        <label className="block text-sm font-medium mb-2 text-white">
          Show Logo
        </label>
        <label className="inline-flex items-center space-x-2 text-white">
          <input
            type="checkbox"
            checked={activity.showLogo}
            onChange={(e) =>
              onChange({ ...activity, showLogo: e.target.checked })
            }
          />
          <span>{activity.showLogo ? "On" : "Off"}</span>
        </label>
      </div>

      <button
        onClick={onExport}
        className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600"
      >
        Export Strava Image
      </button>
    </div>
  );
}

export default CustomizePanel;
