import { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';
import type { Product } from '../../types/product';

interface ProductModelProps {
  product: Product;
}

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} />;
}

function FallbackGeometry() {
  return (
    <mesh>
      <boxGeometry args={[1.2, 1.2, 1.2]} />
      <meshStandardMaterial color="#6366f1" metalness={0.3} roughness={0.6} />
    </mesh>
  );
}

export function ProductModel({ product }: ProductModelProps) {
  if (product.modelPath) {
    return (
      <Suspense fallback={<FallbackGeometry />}>
        <GlbModel url={product.modelPath} />
      </Suspense>
    );
  }
  return <FallbackGeometry />;
}
