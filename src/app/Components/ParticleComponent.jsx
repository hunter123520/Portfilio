'use client'
import { useEffect, useState } from 'react';
import ParticleImage, {
    ParticleOptions,
    Vector,
    forces,
    ParticleForce
  } from "react-particle-image";

  const motionForce = (x, y) => {
    return forces.disturbance(x, y, 5);
  };
function ParticleComponent() {
  const [particleOptions, setParticleOptions] = useState(null);

  useEffect(() => {
    const options = {
      filter: ({ x, y, image }) => {
        const pixel = image.get(x, y);
        return pixel.b > 100 && pixel.g > 100;
      },
      color: () => '#dae0e8',
      radius: () => Math.random() * 1.5 + 0.5,
      mass: () => 40,
      friction: () => 0.15,
    };
    setParticleOptions(options);
  }, []);

  if (!particleOptions) return null;

  return (
    <ParticleImage
    src={"Images/Sellami.jpg"}
    scale={1}
    entropy={20}
    maxParticles={4200}
    particleOptions={particleOptions}
    mouseMoveForce={motionForce}
    touchMoveForce={motionForce}
    backgroundColor="transparent"
    />
  );
}

export default ParticleComponent;
