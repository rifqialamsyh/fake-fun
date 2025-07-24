import React from "react";

function ActivityCard({ activity }) {
  return (
    <div className="border rounded p-4 shadow bg-white">
      <h3 className="text-lg font-semibold">{activity.title}</h3>
      <p>
        {activity.type} on {new Date(activity.date).toLocaleDateString()}
      </p>
      <p>Duration: {activity.duration}</p>
    </div>
  );
}

export default ActivityCard;
