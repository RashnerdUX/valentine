import type { Route } from './+types/homeV2'
import {useState} from 'react'

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Be My Valentine" },
    { name: "description", content: "Hey you. Be my valentine" },
  ];
}

const HomeV2 = () => {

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
                <div className='flex flex-col justify-center items-center'>
                    <img src="gifs/minonlove.gif" alt="Minions love meme" />

                    <h3 className="text-xl font-bold my-2"> Will you be my valentine? </h3>

                    <div className='w-full h-20 flex items-center justify-center'>
                        <button type="button" className='bg-red-400 mx-3 text-white px-4 py-2 rounded-lg'>
                            Yes
                        </button>
                        <div className='px-2'>
                            <button type="button" className='bg-gray-400 px-4 py-2 rounded-lg'>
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