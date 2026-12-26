export type SmartServiceId =
    | 'website-development'
    | 'ai-visibility'
    | 'seo-geo-aeo'
    | 'custom-software-ai-integration'
    | 'custom-software'
    | 'llm-model-training'
    | 'llm-training'
    | 'ai-consulting'
    | 'ai-agents'
    | 'llm-evaluation-rlhf';

export type CanonicalSmartServiceId =
    | 'website-development'
    | 'ai-visibility'
    | 'custom-software-ai-integration'
    | 'llm-model-training'
    | 'ai-consulting'
    | 'ai-agents'
    | 'llm-evaluation-rlhf';

export interface WebsiteBriefPrefill {
    websiteType?: string;
    existingWebsite?: string;
    features?: string[];
    location?: string;
}

const ALIAS_MAP: Record<string, CanonicalSmartServiceId> = {
    'website-development': 'website-development',
    'ai-visibility': 'ai-visibility',
    'seo-geo-aeo': 'ai-visibility',
    'custom-software-ai-integration': 'custom-software-ai-integration',
    'custom-software': 'custom-software-ai-integration',
    'llm-model-training': 'llm-model-training',
    'llm-training': 'llm-model-training',
    'ai-consulting': 'ai-consulting',
    'ai-agents': 'ai-agents',
    'llm-evaluation-rlhf': 'llm-evaluation-rlhf',
};

export const servicesList: CanonicalSmartServiceId[] = [
    'website-development',
    'ai-visibility',
    'custom-software-ai-integration',
    'llm-model-training',
    'ai-consulting',
    'ai-agents',
    'llm-evaluation-rlhf',
];

export function normalizeSmartServiceId(id?: string | null): CanonicalSmartServiceId | undefined {
    if (!id) return undefined;
    return ALIAS_MAP[id];
}
