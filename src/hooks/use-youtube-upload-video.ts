import { useMutation, useQueryClient } from '@tanstack/react-query';
import { callMCPTool } from '@/sdk/core/mcp-client';

/**
 * MCP Response wrapper interface - MANDATORY
 * All MCP tools return data wrapped in this format
 */
export interface MCPToolResponse {
  content: Array<{
    type: "text";
    text: string; // JSON string containing actual tool data
  }>;
}

/**
 * Input parameters for YOUTUBE_UPLOAD_VIDEO tool
 */
export interface YouTubeUploadVideoInput {
  /** The title for the video */
  title: string;

  /** Detailed description of the video content, optionally including keywords and context */
  description: string;

  /** List of keyword tags (strings) for the video, used to improve discoverability */
  tags: string[];

  /** YouTube category ID (e.g., '22' for People & Blogs). See YouTube Data API docs for a full list of category IDs */
  categoryId: string;

  /** Privacy status: 'public', 'private' (uploader/specified users only), or 'unlisted' (link accessible, not publicly listed) */
  privacyStatus: 'public' | 'private' | 'unlisted';

  /** Local file path (absolute or relative) of the video to be uploaded */
  videoFilePath: string;
}

/**
 * Output data from YOUTUBE_UPLOAD_VIDEO tool
 */
export interface YouTubeUploadVideoOutput {
  /** Data from the action execution */
  data: {
    /** Details from the YouTube API post-upload, typically including video ID, snippet, and status */
    response_data: {
      /** Video ID (e.g., 'dQw4w9WgXcQ') */
      id?: string;

      /** Video snippet with title, description, etc. */
      snippet?: Record<string, unknown>;

      /** Video status information */
      status?: Record<string, unknown>;

      /** Additional video metadata */
      [key: string]: unknown;
    };
  };

  /** Error if any occurred during the execution of the action */
  error: string | null;

  /** Whether or not the action execution was successful or not */
  successful: boolean;
}

/**
 * React mutation hook for uploading videos to YouTube
 *
 * Uploads a video file to YouTube with the specified metadata including
 * title, description, tags, category, and privacy settings.
 *
 * @returns TanStack Query mutation hook for uploading YouTube videos
 *
 * @example
 * const uploadVideo = useYoutubeUploadVideoMutation();
 *
 * uploadVideo.mutate({
 *   title: 'My Awesome Video Adventure',
 *   description: 'A detailed walkthrough of my latest project',
 *   tags: ['educational', 'python', 'coding tutorial'],
 *   categoryId: '22',
 *   privacyStatus: 'public',
 *   videoFilePath: '/path/to/my_video.mp4'
 * });
 */
export function useYoutubeUploadVideoMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: YouTubeUploadVideoInput) => {
      if (!params) {
        throw new Error('Parameters are required for this MCP tool call');
      }

      // Validate required fields
      if (!params.title || params.title.trim() === '') {
        throw new Error('Title is required for video upload');
      }
      if (!params.description || params.description.trim() === '') {
        throw new Error('Description is required for video upload');
      }
      if (!params.tags || params.tags.length === 0) {
        throw new Error('At least one tag is required for video upload');
      }
      if (!params.categoryId) {
        throw new Error('Category ID is required for video upload');
      }
      if (!params.privacyStatus) {
        throw new Error('Privacy status is required for video upload');
      }
      if (!params.videoFilePath || params.videoFilePath.trim() === '') {
        throw new Error('Video file path is required for video upload');
      }

      // CRITICAL: Use MCPToolResponse and parse JSON response
      const mcpResponse = await callMCPTool<MCPToolResponse, YouTubeUploadVideoInput>(
        '68770d542dee48ccb69d7bcd',
        'YOUTUBE_UPLOAD_VIDEO',
        params
      );

      if (!mcpResponse.content?.[0]?.text) {
        throw new Error('Invalid MCP response format: missing content[0].text');
      }

      try {
        const toolData: YouTubeUploadVideoOutput = JSON.parse(mcpResponse.content[0].text);

        // Check if the action was successful
        if (!toolData.successful) {
          throw new Error(toolData.error || 'YouTube video upload failed');
        }

        return toolData;
      } catch (parseError) {
        if (parseError instanceof SyntaxError) {
          throw new Error(`Failed to parse MCP response JSON: ${parseError.message}`);
        }
        throw parseError;
      }
    },
    onSuccess: () => {
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['youtube-videos'] });
      queryClient.invalidateQueries({ queryKey: ['youtube-channel-videos'] });
      queryClient.invalidateQueries({ queryKey: ['youtube-video-details'] });
    },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
