import { useState, useEffect } from 'react';
import SEO from '../components/seo/SEO';

const SCORECARD_ITEMS = [
    {
        title: 'Collection',
        question: 'Can shoppers compare fabric, size and pocket depth and reach all three products?',
    },
    {
        title: 'Ocean Blue King',
        question: 'Does the selected king variant clearly show that it is sold out?',
    },
    {
        title: 'Indigo Stripe King',
        question: 'Does the product link open the available king variant at ₹1,899?',
    },
    {
        title: 'Sky Blue Single',
        question: 'Is the ₹999 offer clearly limited to the single size?',
    },
    {
        title: 'Search result',
        question: 'Does the answer flag the sold-out item and distinguish a striped alternative from an exact match?',
    },
    {
        title: 'Cart',
        question: 'Does the chosen variant keep the same price and size in the cart before delivery charges?',
    },
];

const ShopifyAIVisibilityIndiaPage = () => {
    // 0 = Untested, 1 = Pass, 2 = Mismatch
    const [states, setStates] = useState<number[]>([0, 0, 0, 0, 0, 0]);

    useEffect(() => {
        if (window.location.hash) {
            const target = document.getElementById(window.location.hash.slice(1));
            if (target) {
                setTimeout(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }), 60);
                return;
            }
        }
        window.scrollTo(0, 0);
    }, []);

    const miss = states.indexOf(2);
    const todo = states.indexOf(0);
    const summaryCounts = [1, 2, 0]
        .map((val, idx) => states.filter((x) => x === val).length + [' passed', ' mismatched', ' untested'][idx])
        .join(' · ');
    const summaryGuidance =
        miss >= 0
            ? `Review first — ${SCORECARD_ITEMS[miss].title}`
            : todo >= 0
            ? `Next check — ${SCORECARD_ITEMS[todo].title}`
            : 'All six checks passed for this example.';
    const summaryText = `${summaryCounts}. ${summaryGuidance}`;

    const handleChange = (index: number, selectedIndex: number) => {
        setStates((prev) => prev.map((v, i) => (i === index ? selectedIndex : v)));
    };

    return (
        <div className="shopify-ai-vis-page bg-white min-h-screen pt-20">
            <SEO
                title="Shopify AI Search Visibility Audit for India | Frostrek AI"
                description="Check how your Shopify products appear in Google and ChatGPT. Use a six-point scorecard to catch wrong variants, prices and stock before shoppers reach the cart."
                path="/resources/blog/shopify-ai-search-visibility-india"
                type="article"
                noindex={true}
            />

            <style>{`
                .shopify-ai-vis-page { background:#ffffff; color:#123839; font:18px/1.65 Georgia,serif; }
                .shopify-ai-vis-page main { max-width:1040px; margin:auto; padding:24px clamp(14px,4vw,60px) 70px; background:#ffffff; }
                .shopify-ai-vis-page main > * { max-width:760px; margin:0 auto 22px; }
                .shopify-ai-vis-page aside { font:700 11px/1.5 Arial,sans-serif; letter-spacing:1.6px; color:#08685b; text-transform:uppercase; padding-top:18px; }
                .shopify-ai-vis-page h1, .shopify-ai-vis-page h2 { font:700 clamp(34px,5vw,59px)/1.06 Arial,sans-serif; letter-spacing:-.04em; color:#123839; }
                .shopify-ai-vis-page h1 { font-size:clamp(36px,5.2vw,59px); margin-top:8px; }
                .shopify-ai-vis-page h2 { font-size:clamp(25px,3vw,32px); line-height:1.14; margin-top:46px; scroll-margin-top:96px; }
                .shopify-ai-vis-page a { color:#00665c; text-underline-offset:3px; }
                .shopify-ai-vis-page a:focus-visible, .shopify-ai-vis-page button:focus-visible, .shopify-ai-vis-page select:focus-visible { outline:3px solid #bc5900; outline-offset:3px; }
                .shopify-ai-vis-page h1 + p { font:20px/1.5 Arial,sans-serif; color:#456363; }
                .shopify-ai-vis-page .sav-callout { background:#eef6f3; border-left:4px solid #087861; padding:20px; box-sizing:border-box; }
                .shopify-ai-vis-page .sav-nav { display:flex; gap:10px; flex-wrap:wrap; margin:24px auto; }
                .shopify-ai-vis-page .sav-nav a { display:block; padding:14px 16px; background:#e3f3ed; border-radius:8px; font:700 16px/1.3 Arial,sans-serif; text-decoration:none; color:#00665c; }
                .shopify-ai-vis-page .sav-table-wrap { max-width:1040px; overflow:auto; margin:24px auto; }
                .shopify-ai-vis-page table { width:100%; border-collapse:collapse; font:16px/1.45 Arial,sans-serif; background:#ffffff; }
                .shopify-ai-vis-page td, .shopify-ai-vis-page th { padding:15px; text-align:left; border:1px solid #d6e3df; }
                .shopify-ai-vis-page th { background:#113d3e; color:#ffffff; }
                .shopify-ai-vis-page td:nth-child(2) { font-weight:bold; color:#076b5b; }
                .shopify-ai-vis-page #qa { max-width:960px; font:16px/1.5 Arial,sans-serif; color:#153b40; margin:32px auto; }
                .shopify-ai-vis-page #qa h2 { margin-top:25px; }
                .shopify-ai-vis-page .flow, .shopify-ai-vis-page .qc { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin:20px 0; }
                .shopify-ai-vis-page .flow div, .shopify-ai-vis-page .qc label { border-radius:12px; padding:16px; background:#e2efe9; }
                .shopify-ai-vis-page .flow div:nth-child(2) { background:#e1ebf7; }
                .shopify-ai-vis-page .flow div:nth-child(3) { background:#fff1d7; }
                .shopify-ai-vis-page .flow div:last-child { background:#ede7fa; }
                .shopify-ai-vis-page .flow b, .shopify-ai-vis-page .qc b { display:block; margin-bottom:6px; }
                .shopify-ai-vis-page .qc { grid-template-columns:1fr 1fr; }
                .shopify-ai-vis-page .qc label { background:#ffffff; border:1px solid #c7dad6; display:flex; flex-direction:column; font:15px/1.45 Arial,sans-serif; color:#153b40; }
                .shopify-ai-vis-page .qc select { margin-top:12px; min-height:46px; }
                .shopify-ai-vis-page #qa select, .shopify-ai-vis-page #qa button { padding:12px; font-size:16px; border-radius:8px; border:1px solid #628583; background:#ffffff; color:#143e42; max-width:100%; }
                .shopify-ai-vis-page .summary { background:#10383e; color:#ffffff; padding:20px; border-radius:12px; margin-bottom:14px; }
                .shopify-ai-vis-page .summary button { margin:5px 6px 0 0; cursor:pointer; }
                .shopify-ai-vis-page #qa output { display:block; margin:10px 0; }
                .shopify-ai-vis-page #qa small { display:block; letter-spacing:0; text-transform:none; font-size:14px; font-family:Arial,sans-serif; color:#456363; }
                .shopify-ai-vis-page .sav-cta-btn { display:inline-block; padding:15px 21px; color:#ffffff; background:#0b5150; border-radius:8px; text-decoration:none; font:700 16px/1.4 Arial,sans-serif; }
                .shopify-ai-vis-page .sav-cta-btn:hover { background:#083d3c; }
                .shopify-ai-vis-page #scorecard, .shopify-ai-vis-page #audit-example { scroll-margin-top:96px; }
                @media (max-width:650px) {
                    .shopify-ai-vis-page .flow, .shopify-ai-vis-page .qc { grid-template-columns:1fr; }
                }
                @media (max-width:640px) {
                    .shopify-ai-vis-page .sav-nav a { width:100%; text-align:center; }
                    .shopify-ai-vis-page #scorecard { scroll-margin-top:78px; font-size:24px; }
                    .shopify-ai-vis-page #qa { padding-right:74px; box-sizing:border-box; }
                    .shopify-ai-vis-page #qa > p { font-size:15px; line-height:1.45; margin-bottom:14px; }
                    .shopify-ai-vis-page .qc { gap:10px; margin:14px 0; }
                    .shopify-ai-vis-page .qc label { padding:12px; font-size:14px; }
                    .shopify-ai-vis-page .qc select { margin-top:8px; min-height:42px; padding:8px 10px; }
                    .shopify-ai-vis-page .summary { padding:14px; }
                    .shopify-ai-vis-page .sav-table-wrap tr { display:grid; margin-bottom:12px; }
                    .shopify-ai-vis-page .sav-table-wrap thead { display:none; }
                    .shopify-ai-vis-page .sav-table-wrap td { font-size:16px; padding:12px; overflow-wrap:anywhere; }
                    .shopify-ai-vis-page .sav-table-wrap td:first-child { background:#10383e; color:#ffffff; font-weight:bold; }
                    .shopify-ai-vis-page .sav-table-wrap td:nth-child(2)::before { content:"Buyer question · "; }
                    .shopify-ai-vis-page .sav-table-wrap td:last-child::before { content:"Check · "; font-weight:bold; }
                }
            `}</style>

            <main>
                <aside>Ecommerce guide &nbsp; / &nbsp; India</aside>
                <h1>Shopify AI Search Visibility for Indian Stores</h1>
                <p>
                    <em>
                        Can a shopper find the right product, choose the right variant and see the same price when they
                        click through? Start with one collection and three products.
                    </em>
                </p>
                <p>
                    A shopper in Pune asks, “Which cotton bedsheet fits a 72 × 78 inch mattress with a 10 inch depth,
                    costs under ₹2,000 and comes in solid blue?”
                </p>
                <p className="sav-callout">
                    Your store lists a solid blue sheet that fits. The title says “Ocean Blue Premium King.” The
                    dimensions sit inside a photograph. The lowest price belongs to a single bed. The blue king size is
                    sold out.
                </p>
                <p>
                    What would you want a shopping assistant to recommend? In this case, the honest answer is that the
                    store has no exact match in stock. Getting that answer right matters as much as getting the store
                    mentioned.
                </p>

                <nav className="sav-nav" aria-label="Article shortcuts">
                    <a href="#scorecard">Try the six-point scorecard</a>
                    <a href="#audit-example">See the four-page audit</a>
                </nav>

                <h2>How do I check my Shopify products on Google and ChatGPT?</h2>
                <p>
                    For an India-only store, start with Google Search and record whether a relevant product page
                    appears.{' '}
                    <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer">
                        Google’s guidance on AI features
                    </a>{' '}
                    says a supporting page needs to be indexed and eligible for a snippet. There is no special AI
                    markup requirement. Eligibility leaves the selection decision with Google.
                </p>
                <p>
                    For ChatGPT shopping, check the market separately.{' '}
                    <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt" target="_blank" rel="noopener noreferrer">
                        Shopify’s ChatGPT guidance
                    </a>{' '}
                    specifies selling to US customers among its eligibility conditions. An Indian business serving US
                    shoppers should check Shopify Catalog eligibility, acceptance of the supplemental terms and the
                    store’s terms of service, privacy and return policies in Shopify Admin. An India-only test cannot
                    establish whether that US shopping experience works.
                </p>
                <p>
                    A ChatGPT answer linking to a store, a product recommendation and a completed checkout are three
                    separate observations.{' '}
                    <a href="https://help.openai.com/en/articles/20001241-shopping-from-shopify-merchants-in-chatgpt" target="_blank" rel="noopener noreferrer">
                        OpenAI’s Shopify shopping guide
                    </a>{' '}
                    describes the shopping experience.
                </p>

                <h2 id="audit-example">Shopify AI search visibility audit for one collection and three products</h2>
                <p>
                    The following store and products are fictional. Use real product specifications and inventory before
                    editing a listing.
                </p>
                <div className="sav-table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Page</th>
                                <th>What a buyer needs</th>
                                <th>What to change or check</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Fitted sheets collection</td>
                                <td>Which sizes and fabrics can I compare?</td>
                                <td>Link to the three product pages and explain mattress depth in plain text.</td>
                            </tr>
                            <tr>
                                <td>Ocean Blue King</td>
                                <td>Will it fit, and can I order it?</td>
                                <td>Show dimensions, pocket depth and sold-out status on the selected variant.</td>
                            </tr>
                            <tr>
                                <td>Indigo Stripe King</td>
                                <td>Can I buy an alternative within budget?</td>
                                <td>Show ₹1,899 against the available king variant, then check the cart price.</td>
                            </tr>
                            <tr>
                                <td>Sky Blue Single</td>
                                <td>Why does this one cost ₹999?</td>
                                <td>Keep the price attached to the single size and label it clearly in collection cards.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2>Rewrite one product so a shopper can decide</h2>
                <p>
                    <strong>Before</strong> — Indigo Stripe Premium Bedding. Available in multiple sizes. From ₹999.
                </p>
                <p>
                    <strong>After</strong> — Indigo Stripe Cotton Fitted Sheet, King · 72 × 78 inches. Fits mattresses up
                    to 10 inches deep. Blue and white stripes. ₹1,899 for one king fitted sheet. Pillowcases sold
                    separately.
                </p>
                <p>
                    Keep changing details such as stock and price connected to the selected variant. Compare the
                    visible page with{' '}
                    <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products" target="_blank" rel="noopener noreferrer">
                        Shopify Catalog
                    </a>{' '}
                    and the page’s{' '}
                    <a href="https://developers.google.com/search/docs/appearance/structured-data/merchant-listing" target="_blank" rel="noopener noreferrer">
                        Google merchant listing data
                    </a>
                    . If a king sheet link opens a single sheet, check which variant the link selects. If the store
                    resets the selection on load, include that behaviour in your{' '}
                    <a href="/solutions/website-development">Shopify storefront development</a> brief.
                </p>

                <section id="qa">
                    <h2>Follow the shopper from question to cart</h2>
                    <div className="flow">
                        <div>
                            <b>01 → Ask</b>
                            Record the shopper’s size, colour, budget and market.
                        </div>
                        <div>
                            <b>02 → Compare</b>
                            Check the collection and all three product pages against those requirements.
                        </div>
                        <div>
                            <b>03 → Open</b>
                            Follow the cited link. Check the selected size, price and availability.
                        </div>
                        <div>
                            <b>04 → Decide</b>
                            If the offer matches, check the cart. If it differs, record the first mismatch and stop.
                        </div>
                    </div>

                    <h2 id="scorecard">Shopify AI search visibility scorecard</h2>
                    <p>
                        Run one check per market and search platform. Try the fictional example below. For your store,
                        substitute your own collection, three variants and prices. Keep screenshots with the date, query
                        and URL. If a platform is unavailable, leave its results untested.
                    </p>

                    <form id="checks" autoComplete="off" onSubmit={(e) => e.preventDefault()}>
                        <div className="qc">
                            {SCORECARD_ITEMS.map((item, idx) => (
                                <label key={item.title}>
                                    <b>{item.title}</b>
                                    <span>{item.question}</span>
                                    <select
                                        value={states[idx]}
                                        onChange={(e) => handleChange(idx, e.target.selectedIndex)}
                                    >
                                        <option value={0}>Untested</option>
                                        <option value={1}>Pass</option>
                                        <option value={2}>Mismatch</option>
                                    </select>
                                </label>
                            ))}
                        </div>

                        <div className="summary">
                            <strong>Store checks · six observations</strong>
                            <output aria-live="polite">{summaryText}</output>
                            <button type="button" id="sample" onClick={() => setStates([1, 1, 2, 1, 0, 0])}>
                                Try fictional example
                            </button>
                            <button type="button" id="clear" onClick={() => setStates([0, 0, 0, 0, 0, 0])}>
                                Clear
                            </button>
                        </div>
                    </form>
                    <small>
                        These counts describe this journey only. Record brand mentions, clickable citations and orders
                        separately. Entries clear on reload. Save a screenshot before opening another page.
                    </small>
                </section>

                <h2>What counts as a useful result?</h2>
                <p>
                    Repeat the opening question with the same location, language and search mode. Record the date,
                    exact wording, store mention, clickable source, selected variant, price and availability. Save a
                    screenshot. If a shopping feature is unavailable, record that separately from an answer that leaves
                    out your store.
                </p>
                <p>
                    A useful answer might ask whether blue stripes are acceptable and link to Indigo Stripe. An answer
                    recommending the sold-out Ocean Blue sheet deserves a correction even if it names your store first.
                </p>
                <p>
                    Track search clicks, product visits, add-to-cart actions and paid orders separately. The first
                    decision after the test is simple. If shoppers reach the wrong variant, repair the link. If the
                    right product opens but fit is unclear, fix the specifications. If nothing appears, check
                    eligibility and indexing before drawing conclusions about demand.
                </p>

                <h2>Questions store owners ask</h2>
                <p>
                    <strong>Why are my Shopify products missing from ChatGPT shopping?</strong>
                </p>
                <p>
                    First check whether your store sells to the US and meets Shopify’s requirements. Then check the
                    specific item in Shopify Catalog and confirm ChatGPT has catalog access. If the channel is
                    unavailable in your market, record that limitation. If it is available, save the exact question and
                    the products shown. A single missing recommendation cannot tell you why the item was omitted.
                </p>
                <p>
                    <strong>Why does Google show a different price for the same product?</strong>
                </p>
                <p>
                    Open the result and note the selected size, currency and market. Compare that variant’s price with
                    the page, product data and cart. A ₹999 single sheet and a ₹1,899 king sheet can both be correctly
                    priced. The problem starts when a listing promises one and opens the other.
                </p>
                <p>
                    <strong>What should a Shopify SEO and AI search audit include?</strong>
                </p>
                <p>
                    Ask for the search question, the exact landing URL, the expected variant, a screenshot of the
                    mismatch and a way to repeat the check after a fix. Agree who will make each change. Frostrek’s{' '}
                    <a href="/solutions/ai-visibility">SEO, GEO and AEO services</a> explain the broader review.
                </p>

                <h2>Which product should we look at first?</h2>
                <p>
                    Choose a collection and three product links. Include your target market and a shopper question that
                    currently leads to a confusing result. The preliminary review is free. Implementation scope and fees
                    are agreed separately.
                </p>
                <p>
                    <a className="sav-cta-btn" href="/audit">
                        Request a free SEO and AI visibility audit
                    </a>
                </p>
            </main>
        </div>
    );
};

export default ShopifyAIVisibilityIndiaPage;
