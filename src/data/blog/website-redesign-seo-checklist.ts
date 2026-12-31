// Generated from the SEO team's Word document. Edit the copy here.
import { servicePhotos } from "@/data/photos";
import type { BlogPost } from "@/types/blog";

export const websiteRedesignSeoChecklist: BlogPost = {
  slug: "website-redesign-seo-checklist",
  metaTitle: "Website Redesign Without Losing SEO | Uptime Marketing",
  metaDescription: "Plan a website redesign that protects your Google traffic, with a checklist for content, redirects, speed, launch and monitoring.",
  excerpt: "A stage-by-stage checklist for redesigning your website without losing Google traffic, from baseline data and redirect maps to launch day and monitoring.",
  category: {
    name: "SEO & Search",
    slug: "seo-search"
  },
  subCategory: {
    name: "SEO",
    slug: "seo"
  },
  keywords: [
    "website redesign SEO",
    "website redesign without losing SEO",
    "website redesign checklist",
    "redirect map",
    "301 redirects",
    "site migration SEO",
    "Core Web Vitals"
  ],
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  title: "Website Redesign Without Losing SEO: A Complete Checklist",
  cover: servicePhotos["seo"],
  intro: [
    {
      type: "paragraph",
      text: "A new website should bring more enquiries, not fewer. Yet a redesign can remove pages, change addresses and weaken content that [search engines](/services/seo-search/seo) and customers relied on. The damage often goes unnoticed until enquiries slow down. Most of this risk can be managed. The key is to treat search as part of the project from the first meeting, not as a task for the week after launch. This checklist follows the project from planning to monitoring."
    }
  ],
  sections: [
    {
      id: "why-a-redesign-can-affect-search-traffic",
      title: "Why a redesign can affect search traffic",
      blocks: [
        {
          type: "paragraph",
          text: "Search engines understand your site through its pages, content, links and technical signals. A redesign can change all of them at once."
        },
        {
          type: "paragraph",
          text: "Common causes of lost traffic include:"
        },
        {
          type: "list",
          ordered: false,
          items: [
            "old page addresses that now return errors",
            "useful text removed to make layouts look cleaner",
            "page titles replaced with generic defaults",
            "a test setting that blocks search engines after launch",
            "slower pages caused by heavy images and scripts",
            "internal links that no longer point to important pages"
          ]
        },
        {
          type: "paragraph",
          text: "Some movement after major changes is normal. Good preparation reduces the avoidable losses and helps you find problems quickly."
        }
      ]
    },
    {
      id: "stage-1-set-clear-goals",
      title: "Stage 1: Set clear goals",
      blocks: [
        {
          type: "paragraph",
          text: "Start by writing down why you are redesigning. “It looks dated” is a valid concern, but it is not a measurable goal. Better goals might be to increase qualified enquiries, make booking easier on mobiles or let staff update pages without a developer. Agree how each will be measured. Name one person who makes final decisions. Projects with many reviewers and no owner tend to drift."
        }
      ]
    },
    {
      id: "stage-2-record-what-you-have-now",
      title: "Stage 2: Record what you have now",
      blocks: [
        {
          type: "paragraph",
          text: "You cannot protect what you have not listed. Before anything changes, gather a baseline."
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Crawl the current site and export every page address.",
            "Download query and page data from [Google Search Console](/services/seo-search/google-search-console).",
            "Export traffic and conversion figures from your analytics.",
            "Note pages that receive links from other websites.",
            "Save current page titles, descriptions and headings.",
            "Take a full backup of the site and database."
          ]
        },
        {
          type: "paragraph",
          text: "Use at least twelve months of data if you have it, so seasonal patterns are visible. A page that looks quiet in December may be vital in spring."
        }
      ]
    },
    {
      id: "stage-3-audit-your-content",
      title: "Stage 3: Audit your content",
      blocks: [
        {
          type: "paragraph",
          text: "Give every existing page one of four labels."
        },
        {
          type: "table",
          head: [
            "Decision",
            "When to use it",
            "What to do"
          ],
          rows: [
            [
              "Keep",
              "It performs well and is accurate",
              "Move it with its substance intact"
            ],
            [
              "Improve",
              "It is useful but weak or dated",
              "Rewrite while keeping its purpose"
            ],
            [
              "Merge",
              "Several pages cover the same topic",
              "Combine them and redirect the old ones"
            ],
            [
              "Remove",
              "It has no value and no replacement",
              "Retire it deliberately"
            ]
          ]
        },
        {
          type: "paragraph",
          text: "Be careful with removal. A plain page may answer a question that brings steady, relevant visitors. Check the data before deciding."
        }
      ]
    },
    {
      id: "stage-4-plan-the-structure-and-addresses",
      title: "Stage 4: Plan the structure and addresses",
      blocks: [
        {
          type: "paragraph",
          text: "Organise the site around what visitors want to do. Services, evidence, pricing information and contact details should be easy to find. Keep existing page addresses wherever you can. An unchanged address needs no redirect and carries less risk. Change one only when there is a clear benefit."
        },
        {
          type: "heading",
          text: "Build a redirect map"
        },
        {
          type: "paragraph",
          text: "For every address that will change, record the old version and its closest new equivalent. Google recommends [permanent server-side redirects, such as 301 or 308](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), where possible."
        },
        {
          type: "list",
          ordered: false,
          items: [
            "Send each old page directly to its new one.",
            "Avoid chains where one redirect leads to another.",
            "Do not send every removed page to the homepage.",
            "Keep redirects for at least a year, and longer if you can."
          ]
        },
        {
          type: "paragraph",
          text: "Where possible, avoid changing your domain, platform, structure and content all at the same moment. If something goes wrong, you will struggle to identify the cause."
        }
      ]
    },
    {
      id: "stage-5-design-for-real-visitors",
      title: "Stage 5: Design for real visitors",
      blocks: [
        {
          type: "paragraph",
          text: "[Design the mobile layout early](/services/design-creative/ui-ux-design). Small screens force useful decisions about what matters most. A visitor should understand within moments what you do, where you work and how to take the next step. Put a clear call to action near the top and repeat it where it makes sense."
        },
        {
          type: "paragraph",
          text: "Accessibility belongs here too. Use readable text sizes and strong colour contrast. Label form fields. Make menus work with a keyboard. Describe meaningful images with alternative text. These choices help many people, including those using a phone in bright sunlight."
        }
      ]
    },
    {
      id: "stage-6-write-content-before-polishing-layouts",
      title: "Stage 6: Write content before polishing layouts",
      blocks: [
        {
          type: "paragraph",
          text: "Placeholder text hides problems. Real headings, service descriptions and questions reveal what each page needs."
        },
        {
          type: "paragraph",
          text: "Each important page should answer:"
        },
        {
          type: "list",
          ordered: false,
          items: [
            "What is offered?",
            "Who is it for?",
            "Why should someone trust you?",
            "What happens next?"
          ]
        },
        {
          type: "paragraph",
          text: "Keep the substance that already works. Use one clear main heading, descriptive subheadings and natural language. Write a distinct title and meta description for each page."
        },
        {
          type: "paragraph",
          text: "Remove every trace of template content. Sample addresses, example phone numbers and unfinished links damage trust instantly. Test every email link, phone number and social icon."
        }
      ]
    },
    {
      id: "stage-7-build-for-speed",
      title: "Stage 7: Build for speed",
      blocks: [
        {
          type: "paragraph",
          text: "Attractive design and fast loading can work together if performance is planned. Google’s Core Web Vitals set targets for a good experience."
        },
        {
          type: "table",
          head: [
            "Measure",
            "What it covers",
            "Good target"
          ],
          rows: [
            [
              "Largest Contentful Paint",
              "Main content loading",
              "Within 2.5 seconds"
            ],
            [
              "Interaction to Next Paint",
              "Responsiveness",
              "Under 200 milliseconds"
            ],
            [
              "Cumulative Layout Shift",
              "Visual stability",
              "Under 0.1"
            ]
          ]
        },
        {
          type: "paragraph",
          text: "Resize and compress images. Set their dimensions so the page does not jump. Question every third-party script, animation and pop-up. Test on an ordinary phone over mobile data, not only on a powerful office computer."
        }
      ]
    },
    {
      id: "stage-8-test-on-a-private-staging-site",
      title: "Stage 8: Test on a private staging site",
      blocks: [
        {
          type: "paragraph",
          text: "Build and review the new site in a protected area that search engines cannot index. A password is the most dependable barrier."
        },
        {
          type: "paragraph",
          text: "Work through this list before launch:"
        },
        {
          type: "list",
          ordered: false,
          items: [
            "every page loads and displays correctly on common screen sizes",
            "forms deliver to the right inbox",
            "phone, email and WhatsApp links work",
            "redirects reach the correct destinations",
            "titles, descriptions and headings are in place",
            "canonical tags point to the live addresses",
            "structured data matches the visible content",
            "analytics and conversion tracking record test actions",
            "privacy and cookie notices are accurate"
          ]
        },
        {
          type: "paragraph",
          text: "Ask someone who was not involved to complete a real task, such as requesting a quote. Watch where they hesitate."
        }
      ]
    },
    {
      id: "stage-9-launch-carefully",
      title: "Stage 9: Launch carefully",
      blocks: [
        {
          type: "paragraph",
          text: "Choose a quieter time when the people who can fix problems are available. Avoid Friday afternoons and busy sales periods."
        },
        {
          type: "paragraph",
          text: "On launch day:"
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Publish the site and apply the redirect map.",
            "Remove password protection and any “noindex” settings.",
            "Check that the robots.txt file does not block important pages.",
            "Submit the new [XML](/services/seo-search/website-indexing) sitemap in Search Console.",
            "Test the most valuable pages and forms by hand.",
            "Confirm that analytics is receiving data."
          ]
        },
        {
          type: "paragraph",
          text: "Keep the backup and a clear plan for rolling back if a serious fault appears."
        }
      ]
    },
    {
      id: "stage-10-monitor-the-results",
      title: "Stage 10: Monitor the results",
      blocks: [
        {
          type: "paragraph",
          text: "Check the site daily during the first week, then weekly for at least two months. Look for [indexing errors](/blog/website-not-indexed-by-google), missing pages, sudden falls in particular queries and drops in form submissions."
        },
        {
          type: "paragraph",
          text: "[Google](/) notes that fluctuation is expected after a move and that a medium-sized site can take a few weeks or more to settle. Do not rewrite everything after two quiet days. Investigate specific pages first. Compare like with like. Set the new figures against the same period last year as well as the previous month, so holidays do not mislead you."
        }
      ]
    },
    {
      id: "what-to-do-if-traffic-drops",
      title: "What to do if traffic drops",
      blocks: [
        {
          type: "paragraph",
          text: "Work through the likely causes in order. Confirm that pages can be indexed. Find errors and missing redirects. Compare the old and new content on the worst affected pages. Review internal links and speed. Check whether tracking itself has broken, because a missing analytics tag can look like a traffic collapse."
        },
        {
          type: "paragraph",
          text: "If the fall affects only a few topics, restore the useful information those pages lost."
        }
      ]
    },
    {
      id: "questions-to-ask-your-web-partner",
      title: "Questions to ask your web partner",
      blocks: [
        {
          type: "list",
          ordered: false,
          items: [
            "Who is responsible for SEO during the redesign?",
            "Will you provide a redirect map before launch?",
            "How will you protect the staging site?",
            "Which speed targets are included?",
            "What monitoring happens after launch?",
            "Who owns the domain, hosting accounts and content?"
          ]
        },
        {
          type: "paragraph",
          text: "Clear answers in writing prevent many disputes."
        }
      ]
    },
    {
      id: "how-to-brief-a-website-redesign",
      title: "How to brief a website redesign",
      blocks: [
        {
          type: "paragraph",
          text: "A clear brief saves time, money and argument. It also makes quotes easier to compare, because every supplier is pricing the same job. It does not need to be long or technical."
        },
        {
          type: "paragraph",
          text: "Include the following:"
        },
        {
          type: "list",
          ordered: false,
          items: [
            "**Your business:** what you sell, where you work and who your best customers are.",
            "**The problem:** what the current site fails to do, with examples.",
            "**Goals:** the actions you want visitors to take and how you will count them.",
            "**Pages and features:** separate what is essential from what can wait.",
            "**Existing results:** which pages and searches bring enquiries today.",
            "**Content:** who will write, photograph and approve it.",
            "**Budget and timing:** a realistic range and any fixed dates.",
            "**Aftercare:** who will handle updates, security and backups."
          ]
        },
        {
          type: "paragraph",
          text: "State plainly that protecting search traffic is part of the work. Ask for the redirect map, the staging review and the post-launch checks to appear in the proposal, not as assumptions."
        },
        {
          type: "heading",
          text: "Agree ownership before work starts"
        },
        {
          type: "paragraph",
          text: "Your business should control its domain name, hosting account, analytics and [Search Console](/services/seo-search/gbp-optimization) access. A supplier can be given permission to work in them without owning them. Also confirm who holds the rights to the design, code, images and text. These details are easy to settle at the start and difficult to resolve after a relationship ends."
        },
        {
          type: "heading",
          text: "Phase features that can wait"
        },
        {
          type: "paragraph",
          text: "Not everything has to launch on day one. A customer portal, a new booking system or a large resource library may each deserve their own stage. Launching a smaller, well-tested site first gives you real visitor behaviour to learn from. It also reduces the number of things that can fail at once."
        },
        {
          type: "paragraph",
          text: "Phasing only works if the first release is complete in itself. Visitors should never meet empty pages, “coming soon” notices or buttons that do nothing."
        }
      ]
    }
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      question: "Will my rankings drop after a redesign?",
      answer: "They may fluctuate. Keeping addresses and useful content, redirecting changed pages and testing carefully lowers the risk, but no one can promise an exact result."
    },
    {
      question: "How long should a redesign take?",
      answer: "It depends on the number of pages, features and reviewers. Content preparation is often the slowest part, so start it early."
    },
    {
      question: "Do I need a redirect if I only change the design?",
      answer: "No, not for pages whose addresses stay the same. You should still check content, titles, links and speed."
    }
  ],
  closingSections: [
    {
      id: "plan-your-redesign-with-search-in-mind",
      title: "Plan your redesign with search in mind",
      blocks: [
        {
          type: "paragraph",
          text: "Uptime Marketing works across development, design and search. If you are [planning a new website](/services/development/web-app-development), [request a free consultation](/contact) or call [+44 7511 243974](tel:+447511243974) before work begins."
        }
      ]
    }
  ]
};
