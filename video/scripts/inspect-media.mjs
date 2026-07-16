import {parseMedia} from "@remotion/media-parser";
import {nodeReader} from "@remotion/media-parser/node";
import {resolve} from "node:path";

const source = resolve(process.argv[2] ?? "out/service-intro-preview.mp4");
const result = await parseMedia({
  acknowledgeRemotionLicense: true,
  reader: nodeReader,
  src: source,
  fields: {
    audioCodec: true,
    dimensions: true,
    durationInSeconds: true,
    fps: true,
    numberOfAudioChannels: true,
    sampleRate: true,
    videoCodec: true,
  },
});

console.log(JSON.stringify({source, ...result}, null, 2));
