import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import React from "react";
import "./style.css";
import Scene from "./Scene";
import { Bloom, ToneMapping } from "@react-three/postprocessing";
import { EffectComposer } from "@react-three/postprocessing";

const App = () => {
  return (
    <Canvas flat camera={{ fov: 35 }}>
      <ambientLight intensity={1.0} />
      <OrbitControls />
      <Scene />

      <EffectComposer>
        <Bloom
          mipmapBlur={true}
          intensity={12.0}
          luminanceThreshold={0.1}
          luminanceSmoothing={0}
        />
        <ToneMapping adaptive={true} />
      </EffectComposer>
    </Canvas>
  );
};

export default App;
