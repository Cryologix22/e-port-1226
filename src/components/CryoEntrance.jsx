import CryoDoor from "./CryoDoor";
import CryoFog from "./CryoFog";
import { useEffect } from "react";

function CryoEntrance({ isUnlocking, onUnlock, onComplete }) {
  useEffect(() => {
    if (!isUnlocking) return;

    const timer = setTimeout(() => {
      onComplete();
    }, 5500);

    return () => clearTimeout(timer);
  }, [isUnlocking, onComplete]);

  return (
    <div className="fixed inset-0 z-100 bg-transparent flex items-center justify-center">
      <CryoDoor
        side="left"
        isUnlocking={isUnlocking}
        onUnlock={onUnlock}
      />
      <CryoDoor
        side="right"
        isUnlocking={isUnlocking}
      />
      <CryoFog isUnlocking={isUnlocking} />
    </div>
  );
}

export default CryoEntrance;