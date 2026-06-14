/**
 * Messages
 * Centralized user-facing and system messages.
 * Keeps strings out of component JSX for easy maintenance and future i18n.
 */

export const Messages = {
  errors: {
    generic: 'Something went wrong. Please try again.',
    network: 'No internet connection. Please check your network.',
    notFound: 'The requested resource was not found.',
  },
  success: {
    saved: 'Changes saved successfully.',
  },
  loading: {
    default: 'Loading...',
    saving: 'Saving...',
  },
  home: {
    title: 'React Native Seed',
    subtitle: 'Starter template ready.',
  },
} as const;
