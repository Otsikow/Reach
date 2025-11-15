import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { createImageGeneration } from '@/sdk/api-clients/NanoBanana';

/**
 * Input parameters for generating images with Nana Banana
 */
export interface GenerateImageInput {
  /** Text description of the desired image (max 32,000 characters) */
  prompt: string;
  /** Image aspect ratio */
  aspectRatio?: '1:1' | '16:9' | '9:16' | '4:5';
  /** Image generation style */
  style?: 'realistic' | 'artistic' | 'minimalist' | 'vibrant' | 'professional';
}

/**
 * Response from image generation
 */
export interface GenerateImageResponse {
  /** URL of the generated image */
  imageUrl: string;
  /** Unix timestamp (in seconds) when the image was created */
  created: number;
  /** Image metadata */
  metadata: {
    prompt: string;
    aspectRatio?: string;
    style?: string;
  };
}

/**
 * React Query mutation hook for generating AI images using NanaBanana API
 *
 * Supports customizable aspect ratios and artistic styles for flexible image generation.
 *
 * @returns Mutation result with loading states, error handling, and image data
 *
 * @example
 * ```tsx
 * const { mutate, isPending, error, data } = useNanaBanana();
 *
 * mutate({
 *   prompt: "A futuristic cityscape at sunset",
 *   aspectRatio: '16:9',
 *   style: 'vibrant'
 * }, {
 *   onSuccess: (data) => {
 *     console.log("Generated image:", data.imageUrl);
 *   }
 * });
 * ```
 */
export function useNanaBanana(): UseMutationResult<
  GenerateImageResponse,
  Error,
  GenerateImageInput
> {
  return useMutation({
    mutationFn: async (input: GenerateImageInput): Promise<GenerateImageResponse> => {
      // Validate required fields
      if (!input.prompt || input.prompt.trim().length === 0) {
        throw new Error('Prompt is required for image generation');
      }

      // Validate prompt length (API max is 32,000 characters)
      if (input.prompt.length > 32000) {
        throw new Error('Prompt exceeds maximum length of 32,000 characters');
      }

      // Build enhanced prompt with style and aspect ratio guidance
      let enhancedPrompt = input.prompt;

      // Add style modifiers to prompt
      if (input.style) {
        const stylePrompts: Record<string, string> = {
          realistic: 'photorealistic, highly detailed, natural lighting',
          artistic: 'artistic interpretation, creative style, expressive',
          minimalist: 'minimalist design, clean lines, simple composition',
          vibrant: 'vibrant colors, high saturation, energetic, bold',
          professional: 'professional quality, polished, corporate aesthetic',
        };

        const styleModifier = stylePrompts[input.style];
        if (styleModifier) {
          enhancedPrompt = `${enhancedPrompt}. Style: ${styleModifier}`;
        }
      }

      // Add aspect ratio guidance to prompt
      if (input.aspectRatio) {
        const aspectRatioDescriptions: Record<string, string> = {
          '1:1': 'square composition (1:1 aspect ratio)',
          '16:9': 'landscape orientation, widescreen format (16:9 aspect ratio)',
          '9:16': 'portrait orientation, vertical format (9:16 aspect ratio)',
          '4:5': 'social media format, vertical (4:5 aspect ratio)',
        };

        const aspectRatioDesc = aspectRatioDescriptions[input.aspectRatio];
        if (aspectRatioDesc) {
          enhancedPrompt = `${enhancedPrompt}. Format: ${aspectRatioDesc}`;
        }
      }

      // Validate final prompt length
      if (enhancedPrompt.length > 32000) {
        throw new Error('Enhanced prompt exceeds maximum length of 32,000 characters');
      }

      try {
        // Call the NanoBanana API
        const response = await createImageGeneration({
          body: { prompt: enhancedPrompt },
          headers: {
            'X-CREAO-API-NAME': 'NanoBanana',
            'X-CREAO-API-PATH': '/official-api/gen-img',
            'X-CREAO-API-ID': '68f874c693fecd38dba9b929',
          },
        });

        // Handle API errors
        if (response.error) {
          const errorMessage = extractErrorMessage(response.error);
          throw new Error(errorMessage);
        }

        // Validate response data
        if (!response.data) {
          throw new Error('No data returned from image generation API');
        }

        if (!response.data.data || response.data.data.length === 0) {
          throw new Error('No images generated - API returned empty result');
        }

        const firstImage = response.data.data[0];
        if (!firstImage?.url) {
          throw new Error('Generated image has no URL');
        }

        return {
          imageUrl: firstImage.url,
          created: response.data.created || Math.floor(Date.now() / 1000),
          metadata: {
            prompt: input.prompt,
            aspectRatio: input.aspectRatio,
            style: input.style,
          },
        };
      } catch (error) {
        // Re-throw Error instances
        if (error instanceof Error) {
          throw error;
        }

        // Handle unexpected error types
        throw new Error(
          `Image generation failed: ${error && typeof error === 'object' && 'message' in error ? error.message : 'Unknown error'}`
        );
      }
    },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

/**
 * Helper function to extract meaningful error messages from API errors
 * Handles various error response formats from the NanoBanana API
 */
function extractErrorMessage(error: unknown): string {
  if (!error) {
    return 'Image generation failed with unknown error';
  }

  if (typeof error === 'string') {
    return error;
  }

  if (typeof error === 'object') {
    // Try common error message fields
    const errorObj = error as Record<string, unknown>;

    if ('message' in errorObj && typeof errorObj.message === 'string') {
      return errorObj.message;
    }

    if ('error' in errorObj && typeof errorObj.error === 'string') {
      return errorObj.error;
    }

    if ('detail' in errorObj && typeof errorObj.detail === 'string') {
      return errorObj.detail;
    }

    // Try to stringify if none of the above worked
    try {
      return JSON.stringify(error);
    } catch {
      return 'Image generation failed with unreadable error';
    }
  }

  return 'Image generation failed';
}
