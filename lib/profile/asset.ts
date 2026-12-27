// Files in public/profile/. String srcs don't get the Pages basePath automatically, so add it here.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (name: string) => `${basePath}/profile/${name}`;
