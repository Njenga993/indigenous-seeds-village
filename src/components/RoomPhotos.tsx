import { useState } from "react";
import type { Room } from "../data/rooms";
import Picture from "./Picture";

const RoomPhotos = ({ room }: { room: Room }) => {
  const [at, setAt] = useState(0);
  const photo = room.photos[at];
  return (
    <div className="room-photos">
      <Picture key={photo.image} name={photo.image} alt={photo.alt} sizes="(min-width: 900px) 58vw, 100vw" />
      <div className="room-photos__pick" role="group" aria-label={`Photos of the ${room.name}`}>
        {room.photos.map((p, i) => (
          <button key={p.image} type="button" aria-pressed={i === at} aria-label={`Photo ${i + 1}: ${p.alt}`} onClick={() => setAt(i)}>
            <Picture name={p.image} alt="" sizes="96px" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default RoomPhotos;
