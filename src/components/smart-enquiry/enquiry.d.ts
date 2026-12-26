import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface FrostrekEnquiryElement extends HTMLElement {
    service?: { id: string; name: string };
    project?: Record<string, string>;
    contact?: Record<string, string>;
    originPage?: string;
    originButton?: string;
    readonly brief?: Record<string, string>;
    switchTo: (id: string, focus?: boolean) => void;
    choose: (key: 'focus' | 'for' | 'review', value: string) => void;
}

export function website(value: string): string;
export function route(path: string, params: URLSearchParams): { id: string | null; shopify: boolean };
export const FrostrekEnquiry: CustomElementConstructor;

declare module 'react' {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace JSX {
        interface IntrinsicElements {
            'frostrek-enquiry': DetailedHTMLProps<
                HTMLAttributes<HTMLElement> & {
                    service?: string;
                    review?: string;
                },
                HTMLElement
            >;
        }
    }
}
