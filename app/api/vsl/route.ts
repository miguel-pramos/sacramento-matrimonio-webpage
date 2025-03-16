// @ts-expect-error problem with modules
import ytdl from "ytdl-core";

const VIDEO_ID = "e8W4E8LjBbU";
export async function GET() {
	// try {
		const info = await ytdl.getInfo(VIDEO_ID);
		console.log(info.videoDetails.ownerChannelName);
		const format = ytdl.chooseFormat(info.formats, { quality: 'highest' });
		
		if (!format.url) {
			 	return Response.json({ error: 'Vídeo não encontrado' }, { status: 500 });
			}

			const videoStream: ReadableStream = ytdl(VIDEO_ID, { format });
			
			return new Response(videoStream, {
				headers: {
					'Content-Type': 'video/mp4',
				},
			});
	// }
	// catch {
	// 	return Response.json({ error: "Internal Error" }, { status: 500 });
	// }
    
}

