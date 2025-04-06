'use client';
// import { useRef, useState } from 'react';
// import { FaPlay } from 'react-icons/fa6';

export default function Player() {
	// const videoRef = useRef<HTMLVideoElement | null>(null);
	// const [isPaused, setIsPaused] = useState(true);

	// function toggleVideo() {
	// 	if (videoRef.current?.paused) videoRef.current?.play();
	// 	else videoRef.current?.pause();
	// 	setIsPaused(() => !isPaused);
	// }

	return (
		<div className='relative'>
			{/* <video
				playsInline
				onClick={() => {
					toggleVideo();
				}}
				className='aspect-video lg:w-1/2 mx-auto shadow-xl rounded-lg translate-y-6'
				ref={videoRef}
				src='https://nulidade-matrimonial-data.s3.sa-east-1.amazonaws.com/VSL.mp4'
			/> */}
			<iframe
				className='aspect-video lg:h-full mx-auto shadow-xl rounded-lg translate-y-6'
				src='https://www.youtube-nocookie.com/embed/ByGY9Y08kRU?si=zoQNuW0BMmrSrFy_&amp;controls=0'
				title='YouTube video player'
				allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
				referrerPolicy='strict-origin-when-cross-origin'></iframe>
			{/* {isPaused && (
				<div
					onClick={() => toggleVideo()}
					className='
						hover:cursor-pointer flex flex-col align-center justify-between text-xs
						lg:text-lg text-center text-white rounded-xl p-3 lg:p-8 w-1/3 lg:w-2/12
						aspect-square bg-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3'>
					<p>O vídeo já está pronto! Clique para começar</p>
					<FaPlay className='self-center text-3xl lg:text-[40pt]' />
				</div>
			)} */}
		</div>
	);
}
