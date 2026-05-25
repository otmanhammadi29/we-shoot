export default function NoiseOverlay() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-[9990] opacity-[0.04]" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 1px, #FFF 2px)", backgroundSize: "100% 3px" }}></div>
      <div className="fixed inset-0 pointer-events-none z-[9991] opacity-[0.1]" style={{ backgroundImage: "radial-gradient(circle, #E8DFC8 1px, transparent 1px)", backgroundSize: "8px 8px" }}></div>
      
      {/* Registration Marks */}
      <div className="fixed top-4 left-4 z-[9995] text-[10px] font-mono opacity-40 mix-blend-difference text-white">+ CROSS_REF: 001</div>
      <div className="fixed top-4 right-4 z-[9995] text-[10px] font-mono opacity-40 mix-blend-difference text-white">MARK_00: L-P-S</div>
      <div className="fixed bottom-4 left-4 z-[9995] text-[10px] font-mono opacity-40 mix-blend-difference text-white">©2004 RAW.SYSTEMS</div>
      <div className="fixed bottom-4 right-4 z-[9995] text-[10px] font-mono opacity-40 mix-blend-difference text-white">[ NO.8891-B ]</div>

      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.12] mix-blend-multiply">
        <svg className="absolute w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </>
  );
}
