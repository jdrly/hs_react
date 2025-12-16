/**
 * Dev-only CSS injection for local development
 * Import this file once in any component to load Tailwind styles during dev
 */
if (typeof window !== 'undefined') {
    const isDev =
        window.location?.hostname === 'localhost' ||
        window.location?.hostname?.includes('hslocal.net') ||
        window.location?.port === '3000';

    if (isDev) {
        import('../assets/css/theme.css');
    }
}

export {};

