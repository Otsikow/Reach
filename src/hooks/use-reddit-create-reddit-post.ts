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
 * Input parameters for REDDIT_CREATE_REDDIT_POST tool
 */
export interface RedditCreatePostInput {
  /** The name of the subreddit (without the 'r/' prefix) where the post will be submitted */
  subreddit: string;

  /** The title of the post. Must be 300 characters or less */
  title: string;

  /** The ID of the flair to apply to the post. Use the 'REDDIT_GET_USER_FLAIR' action to find available flair IDs */
  flair_id: string;

  /** The type of the post. Use 'self' for a text-based post or 'link' for a post that links to an external URL */
  kind: "link" | "self";

  /** The markdown-formatted text content for a 'self' post. Required if `kind` is 'self' */
  text?: string;

  /** The URL for a 'link' post. Required if `kind` is 'link' */
  url?: string;
}

/**
 * Output data from REDDIT_CREATE_REDDIT_POST tool
 */
export interface RedditCreatePostOutput {
  /** Data from the action execution */
  data: {
    /** The unique identifier (fullname) of the newly created post (e.g., 't3_1abcdef') */
    id: string;

    /** The permalink URL of the newly created post */
    url: string;
  };

  /** Error if any occurred during the execution of the action */
  error: string | null;

  /** Whether or not the action execution was successful or not */
  successful: boolean;
}

/**
 * React mutation hook for creating Reddit posts
 *
 * Creates a new post on Reddit in the specified subreddit.
 * Supports both text posts ('self') and link posts ('link').
 *
 * @returns TanStack Query mutation hook for creating Reddit posts
 *
 * @example
 * const createPost = useRedditCreateRedditPostMutation();
 *
 * createPost.mutate({
 *   subreddit: 'learnpython',
 *   title: 'My New Project!',
 *   flair_id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
 *   kind: 'link',
 *   url: 'https://www.example.com/project'
 * });
 */
export function useRedditCreateRedditPostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: RedditCreatePostInput) => {
      if (!params) {
        throw new Error('Parameters are required for this MCP tool call');
      }

      // Validate required fields based on post type
      if (params.kind === 'link' && !params.url) {
        throw new Error('URL is required for link posts');
      }
      if (params.kind === 'self' && !params.text) {
        throw new Error('Text is required for self posts');
      }

      // CRITICAL: Use MCPToolResponse and parse JSON response
      const mcpResponse = await callMCPTool<MCPToolResponse, RedditCreatePostInput>(
        '6878f9b97df7dc701c215ca3',
        'REDDIT_CREATE_REDDIT_POST',
        params
      );

      if (!mcpResponse.content?.[0]?.text) {
        throw new Error('Invalid MCP response format: missing content[0].text');
      }

      try {
        const toolData: RedditCreatePostOutput = JSON.parse(mcpResponse.content[0].text);

        // Check if the action was successful
        if (!toolData.successful) {
          throw new Error(toolData.error || 'Reddit post creation failed');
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
      queryClient.invalidateQueries({ queryKey: ['reddit-posts'] });
      queryClient.invalidateQueries({ queryKey: ['reddit-retrieve-post'] });
    },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
