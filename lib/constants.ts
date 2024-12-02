export const AVATAR_GRADIENT_API =
process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
? "https://siwa.org/api/www/avatar"
: process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
? "http://localhost:8888/api/www/avatar"
: "http://192.168.1.160:8888/api/www/avatar";