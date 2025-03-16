import ytdl from '@distube/ytdl-core';

const VIDEO_ID = 'e8W4E8LjBbU';
export async function GET() {
	// try {
	const info = await ytdl.getInfo(VIDEO_ID);
	const format = ytdl.chooseFormat(info.formats, { quality: 'highest' });

	if (!format.url) {
		return Response.json({ error: 'Vídeo não encontrado' }, { status: 500 });
	}


	const videoStream = ytdl(VIDEO_ID, { format });

	return new Response(videoStream as unknown as ReadableStream, {
		headers: {
			'Content-Type': 'video/mp4',
		},
	});
	// }
	// catch {
	// 	return Response.json({ error: "Internal Error" }, { status: 500 });
	// }
}
