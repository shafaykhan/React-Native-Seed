/**
 * Navigation Routes
 * Single source of truth for all screen names.
 * Always reference these constants — never use raw strings.
 */

export const Routes = {
  Home: 'Home',
} as const;

export type RouteNames = (typeof Routes)[keyof typeof Routes];
