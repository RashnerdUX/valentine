import type { Route } from './+types/homeV2'
import { useState, useEffect, useRef } from 'react'

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Be My Valentine" },
    { name: "description", content: "Hey you. Be my valentine" },
  ];
}

const HomeV2 = () => {

    // The state variables
  const [hasAgreed, setHasAgreed] = useState<boolean>(false);
  const [noPosition, setNoPosition] = useState({ x: 150, y: 100});

    const containerRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const SAFE_DISTANCE = 60;

    useEffect(() => {
        // If we are not in the desired container, do nothing
        if (!containerRef) return;

        const handleMouseMove = (e: MouseEvent) => {
            // This ensures the function only works when the refs are available
            if (!noBtnRef.current || !containerRef.current) return;

            // If we are,first we calculate where the mouse is
            const rect = containerRef.current.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            // Calculate where the button is
            const btnRect = noBtnRef.current.getBoundingClientRect();
            const btnCenterX = (btnRect.left + btnRect.right) / 2 - rect.left;
            const btnCenterY = (btnRect.top + btnRect.bottom) / 2 - rect.top;

            // Get the plot points
            const dx = mouseX - btnCenterX;
            const dy = mouseY - btnCenterY;
            // Plot on the graph to get distance between the mouse and the button
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Here's where the magic works
            if (distance < SAFE_DISTANCE){

                // Push the button away
                let newX = btnCenterX - dx * 1.8 + (Math.random() - 0.5) * 40;
                let newY = btnCenterY - dy * 1.8 + (Math.random() - 0.5) * 40;

                setNoPosition({ x: newX, y:newY});
            }

            // Add & remove a listener for the function to work
            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        }
    },
);

  return (
    <main className="relative flex flex-col items-center justify-center">
        <div className="relative flex flex-col justify-center items-center min-h-screen max-w-2xs overflow-visible">
            <h1 className="text-2xl font-bold mb-2">
                {hasAgreed ? "I knew you would say yes" : "Hey Lamisi"}
            </h1>

            {/* Gifs */}
            { hasAgreed ? (
                <div className="flex flex-col justify-center items-center">
                    <img src="gifs/fireworks-exploding-heart.gif" alt="Fireworks exploding hearts" />
                    <h3 className="text-xl font-bold"> Yayyyyy </h3>
                </div>
            ): (
                <div className='flex flex-col justify-center items-center' ref={containerRef}>
                    <img src="gifs/minonlove.gif" alt="Minions love meme" />

                    <h3 className="text-xl font-bold my-2"> Will you be my valentine? </h3>

                    <div className='w-full h-20 flex items-center justify-center'>
                        <button type="button" className='absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 px-10 py-4 bg-green-500 hover:bg-green-600 text-white text-xl font-bold rounded-full shadow-lg transition active:scale-95'>
                            Yes
                        </button>
                        <div className='px-2'>
                            <button 
                                type="button" 
                                className='absolute px-10 py-4 bg-red-500 hover:bg-red-600 text-white text-xl font-bold rounded-full shadow-lg transition-all duration-150 pointer-events-auto' 
                                ref={noBtnRef}
                                style={{
                                    left: `${noPosition.x}px`,
                                    top: `${noPosition.y}px`,
                                    transform: 'translate(-50%, -50%)',
                                }}
                            >
                                No
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </main>
  )
}

export default HomeV2