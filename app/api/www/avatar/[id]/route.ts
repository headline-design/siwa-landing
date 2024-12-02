import { generateSvgAvatar } from "@/lib/gradient-generator";
import sharp from "sharp";

const withParams = (handler) => {
  return async (request) => {
    const url = new URL(request.url);
    const params = {
      id: url.pathname.split("/").pop(),
    };
    return handler({ request, params, searchParams: url.searchParams });
  };
};

// GET /api/www/avatar/[id] – Generate an avatar based on file extension or default to a generic image
export const GET = withParams(async ({ params, searchParams }) => {
  const requestedPath = params.id;
  const lastIndex = requestedPath.lastIndexOf(".");
  const id =
    lastIndex !== -1 ? requestedPath.substring(0, lastIndex) : requestedPath;
  const ext =
    lastIndex !== -1
      ? requestedPath.substring(lastIndex + 1).toLowerCase()
      : "generic";

  const size = searchParams.s || 80;

  if (ext === "svg") {
    const svgContent = generateSvgAvatar(id, size);
    return new Response(svgContent, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } else if (ext === "png") {
    const svgContent = generateSvgAvatar(id, size);
    const pngBuffer = await sharp(Buffer.from(svgContent)).png().toBuffer();
    return new Response(pngBuffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } else {
    // Default to serving a PNG but with a generic image content type
    const svgContent = generateSvgAvatar(id, size);
    const defaultBuffer = await sharp(Buffer.from(svgContent)).png().toBuffer();
    return new Response(defaultBuffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }
});
