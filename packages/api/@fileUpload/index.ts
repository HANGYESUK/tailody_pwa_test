// fileUploadUtil과 postPresignedUrl을 위한 index.ts

// postPresignedUrl 관련 export
export { default as postPresignedUrl } from "./postPresignedUrl";
export type {
  PresignedUrlPayload,
  PresignedUrlResponse,
} from "./postPresignedUrl";

// fileUploadUtil 관련 export
export {
  uploadFile,
  uploadMultipleFiles,
  uploadBase64File,
} from "./fileUploadUtil";
export type { FileUploadResult } from "./fileUploadUtil";
