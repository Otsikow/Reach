import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { createChatCompletion } from '@/sdk/api-clients/OpenAIGPTChat';

/**
 * Input parameters for enhancing video descriptions
 */
export interface EnhanceVideoDescriptionInput {
  /** The basic video description to enhance */
  description: string;
  /** Target platform (e.g., 'YouTube', 'TikTok', 'Instagram') - optional */
  targetPlatform?: string;
}

/**
 * Output from video description enhancement
 */
export interface EnhanceVideoDescriptionOutput {
  /** The enhanced video description */
  enhancedDescription: string;
  /** Token usage information */
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

/**
 * Input parameters for improving email content
 */
export interface ImproveEmailContentInput {
  /** The email subject line */
  subject: string;
  /** The email body content */
  body: string;
  /** Desired tone (e.g., 'professional', 'friendly', 'persuasive') - optional */
  tone?: string;
  /** Type of email (e.g., 'sales', 'support', 'marketing', 'personal') - optional */
  emailType?: string;
}

/**
 * Output from email content improvement
 */
export interface ImproveEmailContentOutput {
  /** The improved email subject line */
  improvedSubject: string;
  /** The improved email body */
  improvedBody: string;
  /** Token usage information */
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

/**
 * React mutation hook for enhancing video descriptions using OpenAI GPT
 *
 * Takes a basic video description and transforms it into a more engaging,
 * professional description optimized for the target platform.
 *
 * @returns TanStack Query mutation hook for enhancing video descriptions
 *
 * @example
 * const enhanceDescription = useEnhanceVideoDescriptionMutation();
 *
 * enhanceDescription.mutate({
 *   description: 'A video about coding tutorials',
 *   targetPlatform: 'YouTube'
 * }, {
 *   onSuccess: (data) => {
 *     console.log('Enhanced description:', data.enhancedDescription);
 *   }
 * });
 */
export function useEnhanceVideoDescriptionMutation(): UseMutationResult<
  EnhanceVideoDescriptionOutput,
  Error,
  EnhanceVideoDescriptionInput
> {
  return useMutation({
    mutationFn: async (input: EnhanceVideoDescriptionInput): Promise<EnhanceVideoDescriptionOutput> => {
      // Validate input
      if (!input.description || input.description.trim() === '') {
        throw new Error('Video description is required');
      }

      // Build system prompt
      const systemPrompt = input.targetPlatform
        ? `You are an expert content creator specializing in ${input.targetPlatform} video descriptions. Transform basic video descriptions into engaging, professional descriptions that maximize viewer engagement and discoverability.`
        : 'You are an expert content creator. Transform basic video descriptions into engaging, professional descriptions that maximize viewer engagement and discoverability.';

      // Build user prompt
      const userPrompt = input.targetPlatform
        ? `Enhance this video description for ${input.targetPlatform}:\n\n${input.description}\n\nProvide an enhanced version that is engaging, professional, includes relevant keywords, and follows ${input.targetPlatform} best practices. Return only the enhanced description without any additional commentary.`
        : `Enhance this video description:\n\n${input.description}\n\nProvide an enhanced version that is engaging, professional, and includes relevant keywords. Return only the enhanced description without any additional commentary.`;

      // Call OpenAI API
      const response = await createChatCompletion({
        body: {
          model: 'MaaS_4.1',
          messages: [
            {
              role: 'system',
              content: systemPrompt,
            },
            {
              role: 'user',
              content: userPrompt,
            },
          ],
        },
        headers: {
          'X-CREAO-API-NAME': 'OpenAIGPTChat',
          'X-CREAO-API-PATH': '/v1/ai/zWwyutGgvEGWwzSa/chat/completions',
          'X-CREAO-API-ID': '688a0b64dc79a2533460892c',
        },
      });

      // Handle errors
      if (response.error) {
        throw new Error(
          `Failed to enhance video description: ${JSON.stringify(response.error)}`
        );
      }

      // Validate response data
      if (!response.data) {
        throw new Error('No data returned from OpenAI API');
      }

      if (!response.data.choices || response.data.choices.length === 0) {
        throw new Error('No completion choices returned from OpenAI API');
      }

      const enhancedDescription = response.data.choices[0].message.content;

      if (!enhancedDescription || enhancedDescription.trim() === '') {
        throw new Error('Empty enhanced description returned from OpenAI API');
      }

      return {
        enhancedDescription: enhancedDescription.trim(),
        usage: {
          promptTokens: response.data.usage.prompt_tokens,
          completionTokens: response.data.usage.completion_tokens,
          totalTokens: response.data.usage.total_tokens,
        },
      };
    },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

/**
 * React mutation hook for improving email content using OpenAI GPT
 *
 * Takes an email subject and body, then improves the writing quality,
 * tone, and persuasiveness based on the specified parameters.
 *
 * @returns TanStack Query mutation hook for improving email content
 *
 * @example
 * const improveEmail = useImproveEmailContentMutation();
 *
 * improveEmail.mutate({
 *   subject: 'Product Update',
 *   body: 'We have new features available.',
 *   tone: 'professional',
 *   emailType: 'marketing'
 * }, {
 *   onSuccess: (data) => {
 *     console.log('Improved subject:', data.improvedSubject);
 *     console.log('Improved body:', data.improvedBody);
 *   }
 * });
 */
export function useImproveEmailContentMutation(): UseMutationResult<
  ImproveEmailContentOutput,
  Error,
  ImproveEmailContentInput
> {
  return useMutation({
    mutationFn: async (input: ImproveEmailContentInput): Promise<ImproveEmailContentOutput> => {
      // Validate input
      if (!input.subject || input.subject.trim() === '') {
        throw new Error('Email subject is required');
      }

      if (!input.body || input.body.trim() === '') {
        throw new Error('Email body is required');
      }

      // Build system prompt
      let systemPrompt = 'You are an expert email copywriter. Improve email content to enhance writing quality, clarity, and effectiveness.';

      if (input.tone && input.emailType) {
        systemPrompt = `You are an expert email copywriter specializing in ${input.emailType} emails with a ${input.tone} tone. Improve email content to enhance writing quality, clarity, and effectiveness while maintaining the specified tone and email type.`;
      } else if (input.tone) {
        systemPrompt = `You are an expert email copywriter. Improve email content to enhance writing quality, clarity, and effectiveness while maintaining a ${input.tone} tone.`;
      } else if (input.emailType) {
        systemPrompt = `You are an expert email copywriter specializing in ${input.emailType} emails. Improve email content to enhance writing quality, clarity, and effectiveness.`;
      }

      // Build user prompt
      const userPrompt = `Improve this email:

Subject: ${input.subject}

Body:
${input.body}

${input.tone ? `Tone: ${input.tone}\n` : ''}${input.emailType ? `Email Type: ${input.emailType}\n` : ''}
Provide an improved version with:
1. An enhanced subject line that is compelling and clear
2. An improved email body with better writing quality, structure, and persuasiveness

Format your response EXACTLY as follows:
SUBJECT: [improved subject line]

BODY:
[improved email body]

Do not include any additional commentary or explanations.`;

      // Call OpenAI API
      const response = await createChatCompletion({
        body: {
          model: 'MaaS_4.1',
          messages: [
            {
              role: 'system',
              content: systemPrompt,
            },
            {
              role: 'user',
              content: userPrompt,
            },
          ],
        },
        headers: {
          'X-CREAO-API-NAME': 'OpenAIGPTChat',
          'X-CREAO-API-PATH': '/v1/ai/zWwyutGgvEGWwzSa/chat/completions',
          'X-CREAO-API-ID': '688a0b64dc79a2533460892c',
        },
      });

      // Handle errors
      if (response.error) {
        throw new Error(
          `Failed to improve email content: ${JSON.stringify(response.error)}`
        );
      }

      // Validate response data
      if (!response.data) {
        throw new Error('No data returned from OpenAI API');
      }

      if (!response.data.choices || response.data.choices.length === 0) {
        throw new Error('No completion choices returned from OpenAI API');
      }

      const improvedContent = response.data.choices[0].message.content;

      if (!improvedContent || improvedContent.trim() === '') {
        throw new Error('Empty improved content returned from OpenAI API');
      }

      // Parse the response to extract subject and body
      const subjectMatch = improvedContent.match(/SUBJECT:\s*(.+?)(?:\n|$)/i);
      const bodyMatch = improvedContent.match(/BODY:\s*([\s\S]+?)$/i);

      if (!subjectMatch || !bodyMatch) {
        throw new Error(
          'Failed to parse improved email content. Expected format: SUBJECT: ... BODY: ...'
        );
      }

      const improvedSubject = subjectMatch[1].trim();
      const improvedBody = bodyMatch[1].trim();

      if (!improvedSubject || !improvedBody) {
        throw new Error('Parsed subject or body is empty');
      }

      return {
        improvedSubject,
        improvedBody,
        usage: {
          promptTokens: response.data.usage.prompt_tokens,
          completionTokens: response.data.usage.completion_tokens,
          totalTokens: response.data.usage.total_tokens,
        },
      };
    },
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
