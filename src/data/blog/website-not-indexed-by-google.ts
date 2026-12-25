// Generated from the SEO team's Word document. Edit the copy here.
import { servicePhotos } from "@/data/photos";
import type { BlogPost } from "@/types/blog";

export const websiteNotIndexed: BlogPost = {
  slug: "website-not-indexed-by-google",
  metaTitle: "Website Not Indexed by Google? 9 Fixes That Work (2027)",
  metaDescription: "Is your website not indexed by Google? Learn the 9 most common causes, how to check in Search Console, and how to get your pages indexed faster.",
  excerpt: "Why Google isn’t showing your pages, how to check your indexing in Search Console, and 9 fixes that get your site indexed again.",
  category: {
    name: "SEO & Search",
    slug: "seo-search"
  },
  subCategory: {
    name: "Website Indexing",
    slug: "website-indexing"
  },
  keywords: [
    "website not indexed by Google",
    "Google indexing issues",
    "why is my website not showing on Google",
    "how to get a website indexed",
    "crawled currently not indexed",
    "discovered currently not indexed",
    "noindex tag",
    "robots.txt blocking",
    "Google Search Console indexing",
    "request indexing"
  ],
  publishedAt: "2026-12-25",
  updatedAt: "2026-12-25",
  title: "Why Is My Website Not Indexed by Google? 9 Fixes That Work in 2027",
  cover: servicePhotos["website-indexing"],
  intro: [
    {
      type: "paragraph",
      text: "You built the site. You published the pages. You search for your business name, and nothing shows up. That’s a [website indexing problem](/services/seo-search/website-indexing), and it’s more common than most people think. The good news is that it’s usually fixable. In many cases, the cause is one small setting or one missing step."
    },
    {
      type: "paragraph",
      text: "This guide explains what indexing is, how to check if your site has a problem, and the most common reasons Google isn’t showing your pages."
    }
  ],
  sections: [
    {
      id: "what-does-indexed-mean",
      title: "What does “indexed” mean?",
      blocks: [
        {
          type: "paragraph",
          text: "Google works in three steps. First, it discovers your pages by crawling. Then it reads and stores them ([indexing](/services/seo-search/website-indexing)). Finally, it decides where to show them in search results (ranking). If a page isn’t indexed, it can’t appear in search at all. No ranking, no traffic, no leads. It doesn’t matter how good the content is. So before you worry about keywords or backlinks, make sure your pages are actually in Google’s index."
        }
      ]
    },
    {
      id: "how-to-check-if-your-website-is-indexed",
      title: "How to check if your website is indexed",
      blocks: [
        {
          type: "paragraph",
          text: "There are two quick ways to check."
        },
        {
          type: "paragraph",
          text: "**Use the site: search.** Type site:yourdomain.com into Google. If results appear, at least some of your pages are indexed. If nothing appears, Google doesn’t have your site yet. This is a rough check, not an exact count."
        },
        {
          type: "paragraph",
          text: "**Use Google Search Console.** This is the better method and it’s free. Open the URL Inspection tool, paste a page address and Google tells you if the page is indexed and, if not, why. The Pages report under Indexing shows every URL on your site and its status."
        },
        {
          type: "paragraph",
          text: "If you haven’t set up a Search Console yet, do that first. Almost every fix below depends on it."
        }
      ]
    },
    {
      id: "9-reasons-your-website-is-not-indexed",
      title: "9 reasons your website is not indexed",
      blocks: [
        {
          type: "heading",
          text: "1. The site is brand new"
        },
        {
          type: "paragraph",
          text: "Google needs time to find new sites. It can take a few days, and sometimes a few weeks. To speed things up, submit your sitemap in Search Console and request indexing for your most important pages. Then add a few links from other sites, like your social profiles or [business listings](/services/seo-search/gbp-optimization), so Google has paths to follow."
        },
        {
          type: "heading",
          text: "2. A no index tag is blocking the page"
        },
        {
          type: "paragraph",
          text: "A noindex tag tells Google not to show a page. It’s meant for pages like thank-you screens or admin areas. But it’s often left on by mistake, especially when a site was built on a staging server."
        },
        {
          type: "paragraph",
          text: "Check the page’s source code for a line that says noindex. In WordPress, also check Settings, then Reading, and make sure “Discourage search engines from indexing this site” is unticked. [Search Console](/services/seo-search/google-search-console) will label this as Excluded by the ‘noindex’ tag."
        },
        {
          type: "heading",
          text: "3. Robots.txt is blocking Google"
        },
        {
          type: "paragraph",
          text: "The robots.txt file tells search bots which parts of your site they can visit. One wrong line can block your whole site."
        },
        {
          type: "paragraph",
          text: "Open yourdomain.com/robots.txt and look for Disallow: /. If that line is under User-agent: *, you’re telling every crawler to stay out. Remove or narrow the rule, then ask Google to recrawl."
        },
        {
          type: "heading",
          text: "4. Your sitemap is missing or broken"
        },
        {
          type: "paragraph",
          text: "A sitemap is a list of the pages you want Google to find. It isn’t required, but it helps a lot, especially on new or large sites. Make sure your sitemap exists, loads without errors, and only lists pages you actually want indexed. Then submit it under Sitemaps in Search Console. Avoid listing redirected, deleted or nonindexed pages. It sends mixed signals."
        },
        {
          type: "heading",
          text: "5. Discovered, currently not indexed"
        },
        {
          type: "paragraph",
          text: "This status means Google knows the page exists but hasn’t crawled it yet. Common causes are a weak site, slow server response or too few internal links. Here’s what helps. Link to the page from your homepage or main menu. Improve your site speed. Remove low-value pages that waste Google’s attention. Then request indexing again."
        },
        {
          type: "heading",
          text: "6. Crawled, currently not indexed"
        },
        {
          type: "paragraph",
          text: "This one is more frustrating. Google visited the page and decided not to keep it. Usually, that’s a quality issue. The content may be thin, copied, too similar to another page, or not useful enough. Make the page better. Add original information, clearer answers and real examples. Check it isn’t a near-duplicate of something else on your site. Then request indexing."
        },
        {
          type: "heading",
          text: "7. Duplicate content and canonical problems"
        },
        {
          type: "paragraph",
          text: "If several pages are almost identical, Google picks one and ignores the rest. A canonical tag tells Google which version you prefer. If it points to the wrong page, your real page can get dropped. In Search Console, look for Duplicate without user-selected canonical or Alternate pages with proper canonical tag. Check that each important page’s canonical points to itself. This also covers www vs non-www and http vs https versions of your site. Pick one and redirect the others."
        },
        {
          type: "heading",
          text: "8. Errors on the page itself"
        },
        {
          type: "paragraph",
          text: "Google can’t index pages that return errors. Watch for:"
        },
        {
          type: "list",
          ordered: false,
          items: [
            "404 errors (page not found)",
            "Server errors (5xx)",
            "Soft 404s, where a page looks empty but says it’s fine",
            "Redirect loops or long redirect chains"
          ]
        },
        {
          type: "paragraph",
          text: "Fix the broken pages or redirect them to the right place. If your server is often slow or down, talk to your hosting provider."
        },
        {
          type: "heading",
          text: "9. Poor site quality or manual action"
        },
        {
          type: "paragraph",
          text: "Sometimes the issue is bigger. If your site has very little useful content, lots of spam, or has been hacked, Google may choose not to index much of it. Check the Manual Actions and Security Issues reports in Search Console. If there’s a penalty or malware warning, fix it and submit a reconsideration request."
        }
      ]
    },
    {
      id: "how-to-get-your-pages-indexed-faster",
      title: "How to get your pages indexed faster",
      blocks: [
        {
          type: "paragraph",
          text: "Once you’ve fixed the cause, speed things up with these steps."
        },
        {
          type: "list",
          ordered: false,
          items: [
            "**Request indexing.** Use the URL Inspection tool and click Request Indexing on your key pages. Don’t spam it. One request per page is enough.",
            "**Submit your sitemap.** Keep it updated whenever you add or remove pages.",
            "**Improve internal linking.** Link to new pages from existing ones, especially from pages that already get traffic. Pages with no links pointing to them are hard to find.",
            "**Earn a few external links.** Even a handful of links from real sites helps Google find and trust your pages.",
            "**Publish useful content.** Original, helpful pages get indexed and stay indexed.",
            "**Keep your site fast.** Slow pages get crawled less often."
          ]
        }
      ]
    },
    {
      id: "how-long-does-indexing-take",
      title: "How long does indexing take?",
      blocks: [
        {
          type: "paragraph",
          text: "It varies. A page on a well-established site can be indexed within hours or days. A new site can take a few weeks. If a page is still missing after about a month, and you’ve checked everything above, it’s time to look deeper at quality and technical issues. No one can promise instant indexing. Be wary of anyone who does."
        }
      ]
    },
    {
      id: "a-quick-indexing-checklist",
      title: "A quick indexing checklist",
      blocks: [
        {
          type: "paragraph",
          text: "Use this list before you dig into anything complicated."
        },
        {
          type: "list",
          ordered: false,
          items: [
            "Search Console is set up and verified",
            "The page returns a normal 200 status",
            "No noindex tag on the page",
            "Robots.txt isn’t blocking it",
            "The page is in your sitemap",
            "At least one internal link points to it",
            "The canonical tag points to itself",
            "The content is original and useful",
            "The page loads quickly on mobile"
          ]
        },
        {
          type: "paragraph",
          text: "Most indexing problems show up in one of these nine places."
        }
      ]
    },
    {
      id: "why-indexing-matters-for-ai-search-too",
      title: "Why indexing matters for AI search too",
      blocks: [
        {
          type: "paragraph",
          text: "There’s another reason to get this right. AI tools like Google’s AI Overviews and others often rely on search indexes to find fresh information. If your page isn’t indexed, it’s harder for it to be used as a source in [AI answers](/blog/what-is-aeo-answer-engine-optimization). So indexing isn’t only an SEO basic anymore. It supports your visibility in [AEO](/services/seo-search/aeo) and [GEO](/services/seo-search/geo) as well."
        }
      ]
    },
    {
      id: "should-you-get-professional-help",
      title: "Should you get professional help?",
      blocks: [
        {
          type: "paragraph",
          text: "If you’ve worked through the checklist and your pages still aren’t indexed, there may be a deeper technical issue. Things like JavaScript rendering problems, faulty redirects, crawl budget waste or site-wide quality signals can be hard to spot without experience."
        },
        {
          type: "paragraph",
          text: "At Uptime Marketing, our SEO team audits indexing, crawling and technical health, then fixes what’s holding your site back. [A technical audit](/services/seo-search/seo) is often the quickest way to find the real cause."
        }
      ]
    }
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      question: "Why is my website not showing on Google?",
      answer: "The most common reasons are that the site is new, a noindex tag or robots.txt file is blocking it, the sitemap is missing, or Google found the content low in quality. Search Console will tell you which one applies."
    },
    {
      question: "How do I check if my website is indexed?",
      answer: "Search site:yourdomain.com in [Google](/services/seo-search/seo) for a quick look. For a precise answer on any page, use the URL Inspection tool in Google Search Console."
    },
    {
      question: "How long does it take Google to index a new website?",
      answer: "Usually a few days to a few weeks. Submitting a sitemap and linking to your site from other places can help."
    },
    {
      question: "What does “crawled, currently not indexed” mean?",
      answer: "Google visited the page but chose not to add it to its index. This is usually about content quality or duplicate content. Improve the page and request indexing again."
    },
    {
      question: "What does “discovered, currently not indexed” mean?",
      answer: "Google knows the URL exists but hasn’t visited it yet. Better internal linking and faster site performance often help."
    },
    {
      question: "Can I force Google to index my page?",
      answer: "No. You can request indexing, but Google makes the final call. The best approach is to make the page useful, easy to find and technically clean."
    }
  ],
  closingSections: [
    {
      id: "final-thoughts",
      title: "Final thoughts",
      blocks: [
        {
          type: "paragraph",
          text: "If your website isn’t indexed, don’t panic. Start with Search Console, find the status Google gives you, and work through the causes above one by one. Most fixes are simple once you know where to look. Getting indexed is the first step. After that, you can focus on ranking, traffic and growth. Need a hand? [Talk to Uptime Marketing](/) about a free indexing and technical SEO review."
        }
      ]
    }
  ]
};
