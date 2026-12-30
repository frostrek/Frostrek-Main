import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface FrostrekEnquirySubmitDetail {
    serviceId: string;
    serviceName: string;
    brief: Record<string, string>;
    project: Record<string, string>;
    contact: Record<string, string>;
    originPage: string;
    originButton: string;
}

export interface FrostrekEnquiryElement extends HTMLElement {
    service?: { id: string; name: string };
    project?: Record<string, string>;
    contact?: Record<string, string>;
    originPage?: string;
    originButton?: string;
    submitting?: boolean;
    submitted?: boolean;
    submitError?: string;
    readonly brief?: Record<string, string>;
    switchTo: (id: string, focus?: boolean) => void;
    choose: (key: 'focus' | 'for' | 'review', value: string) => void;
    setSubmissionState?: (state: {
        submitting?: boolean;
        submitted?: boolean;
        error?: string;
    }) => void;
    resetEnquiry?: () => void;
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
