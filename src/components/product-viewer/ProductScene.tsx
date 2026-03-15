import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Suspense } from 'react';
import type { Product } from '../../types/product';
import { ProductModel } from './ProductModel';
import styles from './ProductScene.module.css';

interface ProductSceneProps {
  product: Product;
}

function SceneContent({ product }: { product: Product }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <Environment preset="studio" />
      <OrbitControls
        enablePan={false}
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
        minDistance={2}
        maxDistance={6}
      />
      <group position={[0, 0.5, 0]}>
        <ProductModel product={product} />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <shadowMaterial opacity={0.3} />
      </mesh>
    </>
  );
}

export function ProductScene({ product }: ProductSceneProps) {
  return (
    <div className={styles.wrapper}>
      <Canvas
        camera={{ position: [2.5, 1.5, 2.5], fov: 45 }}
        shadows
        gl={{ antialias: true }}
      >
        <Suspense
          fallback={
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color="#333" wireframe />
            </mesh>
          }
        >
          <SceneContent product={product} />
        </Suspense>
      </Canvas>
    </div>
  );
}
