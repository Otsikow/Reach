import { useMutation } from "@tanstack/react-query";
import { postMainOfficialApiPresignS3Upload } from "@/sdk/api-clients/CreaoFileUpload";

interface UploadFileParams {
	file: File;
}

interface UploadFileResult {
	fileUrl: string;
	fileKey: string;
}

export function useFileUpload() {
	return useMutation({
		mutationFn: async ({ file }: UploadFileParams): Promise<UploadFileResult> => {
			// Step 1: Get presigned URL
			const presignResponse = await postMainOfficialApiPresignS3Upload({
				body: {
					fileName: file.name,
					contentType: file.type,
				},
				headers: {
					"X-CREAO-API-NAME": "CreaoFileUpload",
					"X-CREAO-API-PATH": "/main/official-api/presign-s3-upload",
					"X-CREAO-API-ID": "68b68b97ac476c8df7efbeaf",
				},
			});

			if (presignResponse.error) {
				throw new Error("Failed to get upload URL");
			}

			const { presignedUrl, realFileUrl, fileKey } = presignResponse.data || {};

			if (!presignedUrl || !realFileUrl) {
				throw new Error("Invalid upload response");
			}

			// Step 2: Upload file to S3
			const uploadResponse = await fetch(presignedUrl, {
				method: "PUT",
				headers: {
					"Content-Type": file.type,
				},
				body: file,
			});

			if (!uploadResponse.ok) {
				throw new Error("Failed to upload file to S3");
			}

			return {
				fileUrl: realFileUrl,
				fileKey: fileKey || "",
			};
		},
	});
}
