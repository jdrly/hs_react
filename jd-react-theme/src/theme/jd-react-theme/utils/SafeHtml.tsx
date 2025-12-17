import parse, { domToReact, Element, DOMNode } from 'html-react-parser';
import DOMPurify from 'isomorphic-dompurify';
import PropTypes from 'prop-types';

interface SafeHtmlProps {
    html: string;
    className?: string;
}

/**
 * Safely render HTML strings as React elements
 * - Sanitizes HTML with DOMPurify to prevent XSS
 * - Converts HTML to React elements with html-react-parser
 * - Transforms <pre> tags to styled code blocks
 */
export function SafeHtml({ html, className = '' }: SafeHtmlProps) {
    const cleanHtml = DOMPurify.sanitize(html, {
        USE_PROFILES: { html: true },
    });

    const reactElements = parse(cleanHtml, {
        replace: (domNode: DOMNode) => {
            if (domNode instanceof Element && domNode.name === 'pre') {
                return (
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">
                        {domToReact(domNode.children as DOMNode[])}
                    </code>
                );
            }
        },
    });

    return <div className={className}>{reactElements}</div>;
}

SafeHtml.propTypes = {
    html: PropTypes.string.isRequired,
    className: PropTypes.string,
};
