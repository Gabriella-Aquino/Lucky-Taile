import { useState } from "react";

function Avatar() {
  const avatars = [
    "assets/avatar/avatar-1.png",
    "assets/avatar/avatar-2.png",
    "assets/avatar/avatar-3.png",
    "assets/avatar/avatar-4.png",
    "assets/avatar/avatar-5.png",
    "assets/avatar/avatar-6.png",
  ];

  const [avatar] = useState(
    () => avatars[Math.floor(Math.random() * avatars.length)],
  );

  return (
    <div className="w-36 aspect-square">
      <img src={avatar} alt="avatar" className="w-full bg-cover" />
    </div>
  );
}

export default Avatar;
