import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { createImageGeneration } from '@/sdk/api-clients/NanoBanana';

export interface GeneratePromoGraphicInput {
  appName: string;
  appDescription: string;
  imageUrls?: string[];
}

export interface GeneratePromoGraphicResponse {
  imageUrl: string;
  created: number;
}

/**
 * React Query mutation hook for generating promotional graphics using NanoBanana API
 *
 * Creates promotional banners, flyers, and social media graphics from app information
 *
 * @example
 * ```tsx
 * const { mutate, isPending, error } = useGeneratePromoGraphicMutation();
 *
 * mutate({
 *   appName: "My App",
 *   appDescription: "A revolutionary mobile application",
 *   imageUrls: ["https://example.com/logo.png"]
 * }, {
 *   onSuccess: (data) => {
 *     console.log("Generated graphic:", data.imageUrl);
 *   }
 * });
 * ```
 */
export function useGeneratePromoGraphicMutation(): UseMutationResult<
  GeneratePromoGraphicResponse,
  Error,
  GeneratePromoGraphicInput
> {
  return useMutation({
    mutationFn: async (input: GeneratePromoGraphicInput): Promise<GeneratePromoGraphicResponse> => {
      // Validate required fields
      if (!input.appName || input.appName.trim().length === 0) {
        throw new Error('App name is required');
      }

      if (!input.appDescription || input.appDescription.trim().length === 0) {
        throw new Error('App description is required');
      }

      // Construct promotional graphic prompt
      let prompt = `Create a professional promotional graphic for an app called "${input.appName}". ${input.appDescription}`;

      // Add image references if provided
      if (input.imageUrls && input.imageUrls.length > 0) {
        const validUrls = input.imageUrls.filter(url => url && url.trim().length > 0);
        if (validUrls.length > 0) {
          prompt += ` Include visual elements inspired by these reference images: ${validUrls.join(', ')}`;
        }
      }

      // Add design guidelines for promotional graphics
      prompt += '. The design should be eye-catching, modern, and suitable for social media or marketing materials. Use vibrant colors, clear typography, and professional layout.';

      // Validate prompt length (API max is 32,000 characters)
      if (prompt.length > 32000) {
        throw new Error('Prompt exceeds maximum length of 32,000 characters');
      }

      // Call the NanoBanana API
      const response = await createImageGeneration({
        body: { prompt },
        headers: {
          'X-CREAO-API-NAME': 'NanoBanana',
          'X-CREAO-API-PATH': '/official-api/gen-img',
          'X-CREAO-API-ID': '68f874c693fecd38dba9b929',
        },
      });

      // Handle API errors
      if (response.error) {
        const errorMessage = getErrorMessage(response.error);
        throw new Error(errorMessage);
      }

      // Validate response data
      if (!response.data) {
        throw new Error('No data returned from image generation API');
      }

      if (!response.data.data || response.data.data.length === 0) {
        throw new Error('No images generated');
      }

      const firstImage = response.data.data[0];
      if (!firstImage.url) {
        throw new Error('Generated image has no URL');
      }

      return {
        imageUrl: firstImage.url,
        created: response.data.created || Date.now() / 1000,
      };
    },
  });
}

/**
 * Helper function to extract meaningful error messages from API errors
 */
function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object') {
    // Handle various error response formats
    if ('message' in error && typeof error.message === 'string') {
      return error.message;
    }
    if ('error' in error && typeof error.error === 'string') {
      return error.error;
    }
    if ('detail' in error && typeof error.detail === 'string') {
      return error.detail;
    }
  }

  return 'Failed to generate promotional graphic';
}
