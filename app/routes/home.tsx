import type { Route } from "./+types/home";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Be My Valentine" },
    { name: "description", content: "Hey you. Be my valentine" },
  ];
}

export default function Home() {

  // The state variables
  const [hasAgreed, setHasAgreed] = useState<boolean>(false);
  const [noCount, setNoCount] = useState<number>(0);

  const noButtonStatements = [
    "No",
    "Are you sure?",
    "Are you pretty sure?",
    "Sweetie please",
    "Don't do this to me",
    "I'm gonna cry...",
    "You're breaking my heart",
  ];

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  }

  const fontSize = noCount * 20 + 16;

  const scale = 1 + (noCount * 0.3);

  const yesZIndex = noCount > 4 ? 10 : 1;

  const getButtonText = () => {
    return noButtonStatements[Math.min(noCount, noButtonStatements.length -1)];
  }


  return (
    <>
      <main className="relative flex flex-col items-center justify-center">
        <div className="flex flex-col justify-center items-center min-h-screen max-w-2xs overflow-visible">
          <h1 className="text-2xl font-bold mb-2">
            {hasAgreed ? "I love you so much" : "Hey Labisi"}
          </h1>
          {/* The images/gifs */}
          <div>
          {
            hasAgreed ? (
              <div className="flex flex-col justify-center items-center">
                <img src="/gifs/fireworks-exploding-heart.gif" alt="Fireworks exploding hearts" />
                <h3 className="text-xl font-bold"> Yayyyyy </h3>
              </div>
            ) : (
              <div className="flex flex-col justify-center items-center">
                <img src="/gifs/minonlove.gif" alt="Minions love meme" />

                <h3 className="text-xl font-bold my-2"> Will you be my valentine? </h3>

                {/* The buttons */}
                <div className="relative flex items-center justify-center">
                  <button 
                    type="button"
                    style={{
                      fontSize: `${fontSize}px`,
                      scale: scale,
                      zIndex: yesZIndex,
                    }} 
                    className={`py-2 px-4 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-600 transition-all ${noCount > 1 ? 'border border-gray-200' : ''}`}
                    onClick= {() => setHasAgreed(true)}
                  >
                    Yes
                  </button>

                  <button 
                    type="button"
                    className={`py-2 px-4 rounded-lg ml-2 bg-gray-300 font-medium hover:bg-gray-400 transition-colors ${noCount >= 1 ? 'absolute left-full' : ''}`}
                    onClick={handleNoClick}
                    style={{
                      whiteSpace: 'nowrap',
                      height: 'fit-content',
                    }}
                  >
                    {getButtonText()}
                  </button>
                </div>
              </div>
            )
          }
          </div>
        </div>
      </main>
    </>
  )
}
