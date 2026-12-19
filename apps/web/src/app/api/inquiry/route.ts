import { handleInquiry } from "@/lib/inquiry/server";

/** Seconds allowed on Vercel. Longer than the script's 30-second limit. */
export const maxDuration = 60;

export function POST(request: Request) {
  return handleInquiry(request, {
    url: process.env.INQUIRY_SCRIPT_URL,
    secret: process.env.INQUIRY_SCRIPT_SECRET,
  });
}
