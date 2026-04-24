import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Custom clock to avoid THREE.Clock deprecation warning in r183+
class TimerClock {
    private _startTime = performance.now();
    private _oldTime = performance.now();

    getDelta() {
        const now = performance.now();
        const delta = (now - this._oldTime) / 1000;
        this._oldTime = now;
        return delta;
    }

    getElapsedTime() {
        return (performance.now() - this._startTime) / 1000;
    }

    start() {}
    stop() {}
}

function AnimatedSphere({ position, args, color, speed, distort, scale }: any) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            const t = state.clock.getElapsedTime() * speed;
            meshRef.current.rotation.x = t * 0.3;
            meshRef.current.rotation.y = t * 0.2;
        }
    });

    return (
        <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.8}>
            <mesh ref={meshRef} position={position} scale={scale}>
                <sphereGeometry args={args} />
                <MeshDistortMaterial
                    color={color}
                    distort={distort}
                    speed={1.5}
                    roughness={0.1}
                    metalness={1}
                    emissive={color}
                    emissiveIntensity={0.2}
                />
            </mesh>
        </Float>
    );
}

function FloatingRing({ position, rotation, color, radius, tube, speed }: any) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.005 * speed;
            meshRef.current.rotation.z += 0.003 * speed;
        }
    });

    return (
        <mesh ref={meshRef} position={position} rotation={rotation}>
            <torusGeometry args={[radius, tube, 16, 100]} />
            <meshStandardMaterial
                color={color}
                metalness={0.9}
                roughness={0.1}
                emissive={color}
                emissiveIntensity={0.3}
            />
        </mesh>
    );
}

function ProductCard3D({ position, color, delay }: any) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            const t = state.clock.getElapsedTime();
            meshRef.current.position.y =
                position[1] + Math.sin(t * 0.5 + delay) * 0.15;
            meshRef.current.rotation.y = Math.sin(t * 0.3 + delay) * 0.2;
        }
    });

    return (
        <mesh
            ref={meshRef}
            position={position}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            scale={hovered ? 1.15 : 1}
        >
            <boxGeometry args={[0.8, 1, 0.15]} />
            <meshStandardMaterial
                color={color}
                metalness={0.6}
                roughness={0.3}
                emissive={color}
                emissiveIntensity={hovered ? 0.4 : 0.1}
            />
        </mesh>
    );
}

export function ThreeDBackground() {
    const [clock] = useState(() => new TimerClock());

    return (
        <div className="pointer-events-none fixed inset-0 z-0 opacity-40 dark:opacity-60">
            <Canvas
                className="fixed inset-0"
                style={{ pointerEvents: 'none' }}
                camera={{ position: [0, 0, 8], fov: 60 }}
                clock={clock as any}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.2} />
                <spotLight
                    position={[10, 10, 10]}
                    angle={0.15}
                    penumbra={1}
                    intensity={1}
                />
                <pointLight
                    position={[-10, -10, -10]}
                    intensity={0.5}
                    color="#f97316"
                />
                <pointLight
                    position={[10, -10, 10]}
                    intensity={0.5}
                    color="#3b82f6"
                />

                {/* Animated distorted spheres */}
                <AnimatedSphere
                    position={[-3, 2, -2]}
                    args={[0.6, 32, 32]}
                    color="#f97316"
                    speed={0.8}
                    distort={0.4}
                    scale={0.8}
                />
                <AnimatedSphere
                    position={[3, -1, -3]}
                    args={[0.4, 32, 32]}
                    color="#3b82f6"
                    speed={1.2}
                    distort={0.3}
                    scale={0.6}
                />
                <AnimatedSphere
                    position={[0, 3, -4]}
                    args={[0.5, 32, 32]}
                    color="#8b5cf6"
                    speed={0.6}
                    distort={0.5}
                    scale={0.7}
                />

                {/* Floating rings */}
                <FloatingRing
                    position={[-2, -2, -1]}
                    rotation={[0, 0, 0]}
                    color="#f97316"
                    radius={1.2}
                    tube={0.05}
                    speed={1}
                />
                <FloatingRing
                    position={[2, 1, -2]}
                    rotation={[Math.PI / 3, 0, 0]}
                    color="#3b82f6"
                    radius={0.8}
                    tube={0.04}
                    speed={1.5}
                />

                {/* Product-like 3D cards */}
                <ProductCard3D
                    position={[-4, 0, -1]}
                    color="#f97316"
                    delay={0}
                />
                <ProductCard3D
                    position={[4, 1, -2]}
                    color="#3b82f6"
                    delay={1}
                />
                <ProductCard3D
                    position={[-1, -3, -3]}
                    color="#8b5cf6"
                    delay={2}
                />

                {/* Background stars */}
                <Stars count={200} radius={100} depth={50} fade />
            </Canvas>
        </div>
    );
}
