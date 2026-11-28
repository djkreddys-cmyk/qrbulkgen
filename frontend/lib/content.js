export const siteUrl = "https://www.qrbulkgen.com";

export const pricingCurrency = "INR";

const rupeeFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: pricingCurrency,
  maximumFractionDigits: 0,
});

export function formatPlanPrice(price) {
  if (price === null) return "Contact Sales";
  return price === 0 ? "Free" : rupeeFormat.format(price);
}

const scaleEnquiry = "Hi, I'd like to learn about the QRBulkGen Scale plan.";

export const pricingTiers = [
  {
    name: "Starter",
    monthlyPrice: 0,
    billing: "For testing workflows and shipping quick campaigns",
    ctaLabel: "Create Free Account",
    ctaHref: "/login",
    summary: "Best for solo founders validating QR use cases before scaling.",
    features: [
      "Unlimited single QR generation",
      "Core styles, colors, and logo support",
      "Unlimited CSV bulk generation and ZIP export for your first 3 months",
      "Bulk dashboard visibility",
      "Public feedback and rating flows",
    ],
  },
  {
    name: "Growth",
    monthlyPrice: 299,
    termPrices: { 3: 799, 6: 1299, 12: 1999 },
    billing: "For active operations teams running weekly campaigns",
    ctaLabel: "Start Growth",
    ctaHref: "/login",
    summary: "Ideal for marketing teams, packaging workflows, and recurring bulk jobs.",
    features: [
      "Bulk CSV generation with ZIP delivery",
      "Job history, monitoring, and artifacts",
      "Feedback, rating, gallery, and PDF QR types",
      "Shared mobile monitoring for teams",
    ],
    featured: true,
  },
  {
    name: "Scale",
    monthlyPrice: null,
    billing: "For larger catalogs, events, and fulfillment programs",
    ctaLabel: "Contact Sales",
    ctaHref: `https://wa.me/917036797909?text=${encodeURIComponent(scaleEnquiry)}`,
    summary: "Built for operations that need high confidence, faster support, and predictable output.",
    features: [
      "Priority support and launch help",
      "Higher throughput and larger batch windows",
      "Launch review for campaigns and data imports",
      "Advanced rollout planning for teams",
    ],
  },
];

export const homepageStats = [
  {
    id: "types",
    label: "QR types available",
    value: "18+",
    title: "Cover direct payloads, tracked experiences, and business workflows from one generator.",
    body:
      "The product supports direct QR payloads like URL, Text, Email, Phone, and WiFi, plus richer tracked flows like Rating, Feedback, PDF, and Image Gallery.",
    bullets: ["18+ supported QR paths", "Structured forms by QR type", "One styling layer across every flow"],
  },
  {
    id: "formats",
    label: "Formats supported",
    value: "PNG, SVG, ZIP",
    title: "Move from preview to production file formats without leaving the product.",
    body:
      "Single generation supports instant image downloads while bulk workflows package finished rows into ZIP artifacts for vendors, packaging teams, and campaign operators.",
    bullets: ["Single downloads in PNG and SVG", "Bulk artifact delivery as ZIP", "Mobile share support for finished outputs"],
  },
  {
    id: "public",
    label: "Public experiences",
    value: "Ratings, feedback, gallery, PDF",
    title: "Turn scans into response, learning, and content experiences.",
    body:
      "QRBulkGen is not limited to redirects. Teams can launch scan destinations that capture ratings, collect feedback, open PDFs, or show image galleries with expiry-aware handling.",
    bullets: ["Scan-aware rating flows", "Feedback question summaries", "Hosted content pages with expiry support"],
  },
  {
    id: "history",
    label: "Shared history",
    value: "Web + mobile sync",
    title: "Use one account across devices without losing job visibility.",
    body:
      "The same backend job history powers the web dashboard and the mobile app, which means teams can create on desktop and monitor or share results from phone.",
    bullets: ["Shared dashboard across devices", "Job analysis in web and mobile", "Single account session continuity"],
  },
  {
    id: "bulk",
    label: "Bulk workflow",
    value: "CSV queue + ZIP delivery",
    title: "Handle volume with a real queue-based pipeline, not manual repetition.",
    body:
      "Bulk QR generation validates uploads, queues jobs, processes rows in the worker, and returns finished ZIP artifacts with status, counts, and analysis available later.",
    bullets: ["CSV validation before queueing", "Worker-backed processing pipeline", "Completed ZIP delivery with history"],
  },
  {
    id: "analysis",
    label: "Analysis reports",
    value: "Per-job + QR type insights",
    title: "See more than output counts with analysis built into the operating system.",
    body:
      "Dashboard reporting includes per-job generation metrics, QR-type performance, scan tracking, rating summaries, and feedback analysis so teams can improve what they ship.",
    bullets: ["Per-job analysis expansions", "QR-type report breakdowns", "Engagement metrics for tracked experiences"],
  },
];

export const landingPages = [
  {
    slug: "bulk-qr-codes",
    href: "/bulk-qr-codes",
    title: "Bulk QR Code Generator",
    description:
      "Generate thousands of branded QR codes from CSV with ZIP delivery, row-level tracking, and production-ready job history.",
    heroKicker: "Bulk production",
    heroTitle: "Run bulk QR campaigns without spreadsheet chaos.",
    heroBody:
      "Upload CSV files, queue jobs, track progress, and download finished ZIP artifacts when the worker completes. Perfect for product labeling, print vendors, and campaign operations.",
    bullets: [
      "Queue CSV jobs with counts, statuses, and artifact tracking",
      "Use one consistent style system across single and bulk generation",
      "Handle feedback, ratings, PDFs, image galleries, and more in one workflow",
    ],
    workflowTitle: "Bulk runs need an operations-grade handoff, not a one-time generator.",
    workflowBody:
      "Teams using bulk QR codes usually care about vendor handoff, inventory labeling, or campaign rollout deadlines. The real value is not just creating files. It is validating rows, watching queue progress, and downloading one production-ready ZIP at the end.",
    workflowPoints: [
      "Validate CSV structure before queueing work",
      "Watch status changes while the worker processes rows",
      "Download finished ZIP artifacts only when the batch is truly ready",
    ],
    faqs: [
      {
        question: "What does a bulk CSV need?",
        answer:
          "Each QR type has its own required columns, and every file includes a filename column so generated outputs stay organized.",
      },
      {
        question: "Can I monitor jobs after upload?",
        answer:
          "Yes. Dashboard and mobile bulk monitoring show queued, processing, completed, and failed states with counts.",
      },
    ],
  },
  {
    slug: "barcode-generator",
    href: "/barcode-generator",
    title: "Barcode Generator",
    description:
      "Generate barcodes for inventory, packaging, retail, asset tracking, shipping labels, and product operations from a workflow built for production use.",
    heroKicker: "Barcode workflow",
    heroTitle: "Create barcodes for inventory, products, and operational labeling.",
    heroBody:
      "Barcode generation is a natural next step for teams already using QR workflows. Use this page to position QRBulkGen for product labels, warehouse operations, asset tags, retail shelves, and shipping processes that still rely on scannable barcode standards.",
    bullets: [
      "Support inventory, SKU, asset, and product barcode workflows",
      "Pair barcode generation with packaging, labeling, and print handoff needs",
      "Position the platform beyond QR-only use cases for operations teams",
    ],
    workflowTitle: "Barcode generation belongs in the same operational system as QR and label workflows.",
    workflowBody:
      "Most teams do not think in separate tools for QR, barcode, and labels. They think in terms of outputs they need to print and use in the real world. Adding barcode coverage helps QRBulkGen fit packaging, warehouse, and retail workflows more naturally.",
    workflowPoints: [
      "Use barcode pages to target inventory, retail, and warehouse search intent",
      "Pair barcode messaging with existing packaging and label SEO pages",
      "Guide visitors into the product even before the full barcode engine ships",
    ],
    faqs: [
      {
        question: "Who needs a barcode generator page?",
        answer:
          "Operations, warehouse, retail, fulfillment, packaging, and internal asset teams often search specifically for barcode generation rather than QR generation.",
      },
      {
        question: "Can barcode and QR workflows live together?",
        answer:
          "Yes. Many product, packaging, and inventory workflows need both barcodes and QR codes, often on the same label or print run.",
      },
    ],
  },
  {
    slug: "qr-code-generator-for-labels",
    href: "/qr-code-generator-for-labels",
    title: "QR Code Generator for Labels",
    description:
      "Create label-ready QR codes for inventory, packaging, bins, shelves, equipment, and product tags with a bulk workflow built for printing.",
    heroKicker: "Labels use case",
    heroTitle: "Generate QR codes for labels without rebuilding the same sheet by hand.",
    heroBody:
      "Create scannable QR labels for inventory, warehouse bins, product packaging, classroom stations, restaurant tables, and internal asset tracking. Use one workflow for batch generation, styling, and print-ready output.",
    bullets: [
      "Build label runs for shelves, boxes, SKUs, tables, and internal assets",
      "Keep naming and exports organized for print vendors or in-house teams",
      "Use one design system across every label batch instead of styling row by row",
    ],
    workflowTitle: "Label production is only useful when the files are easy to print and sort.",
    workflowBody:
      "Teams making QR labels usually need more than a basic generator. They need repeatable naming, consistent styling, and one artifact they can hand to a print shop or use on their own label sheets without confusion.",
    workflowPoints: [
      "Prepare rows for each label or item you need to print",
      "Generate the full batch with consistent colors, logos, and styling",
      "Export organized assets for packaging, warehouse, or classroom use",
    ],
    faqs: [
      {
        question: "What kinds of labels can this page support?",
        answer:
          "Teams use the workflow for inventory labels, product packaging, warehouse bins, classroom stations, restaurant tables, and equipment tags.",
      },
      {
        question: "Can I make many label QR codes at once?",
        answer:
          "Yes. QRBulkGen supports bulk generation so operators can create large label runs instead of making every QR code individually.",
      },
    ],
  },
  {
    slug: "label-generator",
    href: "/label-generator",
    title: "Label Generator",
    description:
      "Create label-ready assets for inventory, products, shipping, packaging, asset tags, and printable operations workflows with QR, barcode, and text fields.",
    heroKicker: "Label builder",
    heroTitle: "Generate labels for products, inventory, packaging, and operations.",
    heroBody:
      "A label generator is more than a QR tool. Teams need a workflow that can eventually combine QR codes, barcodes, names, SKUs, batch numbers, pricing, and printable layouts into one production-ready label experience.",
    bullets: [
      "Position label generation for inventory, asset tags, and product packaging",
      "Support print-ready workflows instead of one-off image creation",
      "Connect QR, barcode, and text-based fields under one label story",
    ],
    workflowTitle: "Label generation should match how teams actually prepare items for print and use.",
    workflowBody:
      "When people search for a label generator, they usually want something practical: printable outputs, consistent naming, repeatable templates, and the ability to include scannable codes plus supporting text. That complements QRBulkGen's current strengths well.",
    workflowPoints: [
      "Use label-focused pages for higher-intent operational search traffic",
      "Bridge from QR workflows into packaging, stock, and product labeling",
      "Set up the product story for future printable label templates and exports",
    ],
    faqs: [
      {
        question: "What kinds of labels fit this page?",
        answer:
          "It fits product labels, stock labels, warehouse tags, packaging inserts, asset tags, shelf labels, and shipping-related workflows.",
      },
      {
        question: "Can a label include both QR and barcode content?",
        answer:
          "Yes. In many real-world workflows, teams need labels that combine barcodes, QR codes, titles, SKUs, prices, or internal identifiers.",
      },
    ],
  },
  {
    slug: "create-qr-codes-from-csv",
    href: "/create-qr-codes-from-csv",
    title: "Create QR Codes from CSV",
    description:
      "Upload spreadsheet data, map required fields, and generate QR codes from CSV for print runs, campaigns, events, and operations workflows.",
    heroKicker: "CSV import workflow",
    heroTitle: "Turn spreadsheet rows into production-ready QR code batches.",
    heroBody:
      "If your QR workflow starts in Excel or Google Sheets, this is the route that matters. Import CSV data, validate the file, process rows through the queue, and download finished QR artifacts when the batch is ready.",
    bullets: [
      "Use CSV data for inventory, attendee lists, product records, and campaign segmentation",
      "Validate required columns before a long print or launch workflow begins",
      "Download one finished ZIP artifact instead of collecting files manually",
    ],
    workflowTitle: "CSV-based QR generation works best when validation happens before production.",
    workflowBody:
      "Spreadsheet imports save time only when the workflow catches issues early. A useful CSV QR system verifies fields before queueing work, shows job status while the worker processes rows, and keeps the finished artifact organized for handoff.",
    workflowPoints: [
      "Prepare spreadsheet data with the required columns for your QR type",
      "Upload once and monitor queued, processing, completed, or failed states",
      "Download the completed ZIP when the batch is fully packaged",
    ],
    faqs: [
      {
        question: "Can I create QR codes directly from spreadsheet data?",
        answer:
          "Yes. Export your spreadsheet as CSV, include the required fields for the selected QR type, and QRBulkGen can process the rows as one job.",
      },
      {
        question: "Why use CSV instead of single generation?",
        answer:
          "CSV generation is better for repeatable batches like packaging, inventory, event check-in assets, and segmented campaigns where many rows share one visual system.",
      },
    ],
  },
  {
    slug: "bulk-barcode-generator",
    href: "/bulk-barcode-generator",
    title: "Bulk Barcode Generator",
    description:
      "Create barcodes in bulk for inventory lists, product catalogs, warehouse bins, retail operations, and printable labeling workflows.",
    heroKicker: "Bulk barcode workflow",
    heroTitle: "Generate bulk barcodes from spreadsheet-style operational data.",
    heroBody:
      "Bulk barcode generation speaks directly to inventory and retail teams that work from SKUs, stock sheets, asset lists, and warehouse exports. This page gives QRBulkGen a search presence around production-scale barcode jobs and print-ready handoff.",
    bullets: [
      "Target teams working from spreadsheets, SKU exports, and product catalogs",
      "Align barcode messaging with bulk imports and print operations",
      "Expand the platform story beyond QR-only batch generation",
    ],
    workflowTitle: "Bulk barcode generation should feel operational from import to export.",
    workflowBody:
      "The core value of a bulk barcode workflow is not the image itself. It is the ability to move rows of operational data into organized output that can be printed, sorted, and shared with warehouse or packaging teams.",
    workflowPoints: [
      "Use CSV-style messaging to attract spreadsheet-driven teams",
      "Support inventory, catalog, and warehouse bulk use cases in SEO",
      "Connect barcode demand to the existing batch-generation product story",
    ],
    faqs: [
      {
        question: "Why create a bulk barcode page separately from QR?",
        answer:
          "Because many users search specifically for bulk barcode generation when they are solving inventory, retail, or packaging tasks and may not search for QR at all.",
      },
      {
        question: "What workflows would this page target?",
        answer:
          "Product catalogs, warehouse bins, internal assets, stock systems, SKU lists, packaging runs, and retail label operations.",
      },
    ],
  },
  {
    slug: "print-multiple-qr-codes-on-one-page",
    href: "/print-multiple-qr-codes-on-one-page",
    title: "Print Multiple QR Codes on One Page",
    description:
      "Prepare multiple QR codes for one print run with organized exports for label sheets, inserts, event cards, table tents, and operations handoff.",
    heroKicker: "Print workflow",
    heroTitle: "Create multiple QR codes for a single print-ready page or sheet.",
    heroBody:
      "Use QRBulkGen when you need more than a download button. Generate multiple QR codes for one print workflow, keep file naming clean, and hand off organized assets for labels, inserts, menus, badges, or classroom sheets.",
    bullets: [
      "Prepare batches for label sheets, cards, menus, inserts, and print vendors",
      "Avoid the one-by-one export process that slows down production",
      "Keep the same visual treatment across every code in the print run",
    ],
    workflowTitle: "Printing multiple QR codes should feel like a batch workflow, not repetitive design work.",
    workflowBody:
      "The practical challenge is not making one QR code. It is assembling enough outputs for a reliable print run and keeping everything easy to review before production. Batch generation helps teams move from data to print handoff with less manual work.",
    workflowPoints: [
      "Collect the items you want to print into one repeatable batch",
      "Generate matching QR outputs for a unified print sheet or asset set",
      "Review and deliver organized files to the printer or internal team",
    ],
    faqs: [
      {
        question: "Can I use this workflow for label sheets or cards?",
        answer:
          "Yes. Teams use it for label sheets, product inserts, event badges, menus, classroom handouts, and other print runs that need many QR codes together.",
      },
      {
        question: "Does this help with large print jobs?",
        answer:
          "Yes. Bulk QR generation is designed for larger jobs where keeping outputs consistent and organized matters more than making one QR code at a time.",
      },
    ],
  },
  {
    slug: "private-qr-code-generator",
    href: "/private-qr-code-generator",
    title: "Private QR Code Generator",
    description:
      "Use a privacy-friendly QR workflow for internal operations, controlled rollouts, and teams that want clear ownership over generated assets and exports.",
    heroKicker: "Privacy-friendly workflow",
    heroTitle: "Choose a QR workflow built for privacy-conscious teams.",
    heroBody:
      "Some teams care as much about operational control as they do about QR styling. QRBulkGen supports a structured workflow for internal campaigns, private assets, packaging runs, and team-owned exports without forcing a throwaway consumer flow.",
    bullets: [
      "Use one controlled workflow for internal labels, support assets, and campaign handoff",
      "Keep generation, job history, and exports inside the same product experience",
      "Support teams that value operational clarity before they ship files externally",
    ],
    workflowTitle: "Privacy-friendly QR generation is really about control, traceability, and predictable handoff.",
    workflowBody:
      "When teams search for a private QR code generator, they usually want a workflow that feels owned and reviewable. That means consistent generation, clear job history, organized exports, and less dependence on ad-hoc tools or disconnected handoffs.",
    workflowPoints: [
      "Generate assets inside one account-based workflow",
      "Review job history before sharing final files with stakeholders",
      "Use predictable exports for internal operations or client delivery",
    ],
    faqs: [
      {
        question: "Who is this privacy-focused page for?",
        answer:
          "It is aimed at teams handling internal operations, packaging assets, support materials, or controlled campaign launches where clear ownership of outputs matters.",
      },
      {
        question: "Is this only for one-off QR generation?",
        answer:
          "No. Privacy-conscious teams often need both single and bulk generation, so QRBulkGen supports polished one-off assets as well as CSV-based batches.",
      },
    ],
  },
  {
    slug: "bulk-qr-codes-for-inventory",
    href: "/bulk-qr-codes-for-inventory",
    title: "Bulk QR Codes for Inventory",
    description:
      "Generate bulk QR codes for inventory labels, bins, shelves, stock counts, warehouse workflows, and internal asset tracking from one CSV-based workflow.",
    heroKicker: "Inventory workflow",
    heroTitle: "Create bulk QR codes for inventory without slowing down warehouse operations.",
    heroBody:
      "Generate large batches of QR codes for shelves, pallets, bins, stock locations, and asset tags. QRBulkGen helps inventory teams move from spreadsheet rows to organized exports without manually building every label.",
    bullets: [
      "Create repeatable QR batches for bins, racks, SKUs, and location labels",
      "Use CSV imports when inventory lists are too large for manual creation",
      "Keep outputs organized for warehouse printing and operations handoff",
    ],
    workflowTitle: "Inventory QR generation needs predictable output, not one-off design work.",
    workflowBody:
      "Warehouse and operations teams need large, clean QR batches they can trust. The workflow should validate row data, keep filenames organized, and return assets that are easy to print, sort, and reuse during inventory updates.",
    workflowPoints: [
      "Prepare inventory data once for bins, shelves, or SKUs",
      "Generate the full batch through the queued bulk workflow",
      "Download organized exports for warehouse or fulfillment teams",
    ],
    faqs: [
      {
        question: "What inventory use cases fit this page?",
        answer:
          "Teams use it for warehouse bins, shelf labels, stock locations, product IDs, internal asset tracking, and fulfillment operations.",
      },
      {
        question: "Why use bulk QR codes for inventory?",
        answer:
          "Bulk generation is faster and more reliable when you need many labels that share one style system and need to be printed or delivered together.",
      },
    ],
  },
  {
    slug: "qr-codes-for-product-packaging",
    href: "/qr-codes-for-product-packaging",
    title: "QR Codes for Product Packaging",
    description:
      "Create packaging QR codes for inserts, labels, setup guides, support flows, warranties, promotions, and post-purchase product experiences.",
    heroKicker: "Packaging use case",
    heroTitle: "Connect product packaging to setup, support, and post-purchase experiences.",
    heroBody:
      "Use QRBulkGen to create QR codes for packaging inserts, product boxes, manuals, warranty activation, onboarding flows, and promotional campaigns. Keep branded outputs consistent across product lines and print runs.",
    bullets: [
      "Generate packaging QR codes for support docs, setup guides, and campaign destinations",
      "Keep branding consistent across inserts, cartons, labels, and product families",
      "Scale from one packaging test to bulk production when the workflow is ready",
    ],
    workflowTitle: "Packaging QR codes work best when operations and customer experience stay connected.",
    workflowBody:
      "A packaging QR code is not just a link on a box. It is part of the product experience. Teams need dependable output for print runs, plus flexible destinations for onboarding, support, galleries, PDFs, ratings, or campaign follow-up.",
    workflowPoints: [
      "Align packaging design with a branded QR style system",
      "Generate inserts and product-linked codes in one repeatable workflow",
      "Route scans into support, setup, feedback, or campaign experiences",
    ],
    faqs: [
      {
        question: "What can packaging QR codes link to?",
        answer:
          "Teams often link packaging scans to setup guides, support pages, warranty registration, product galleries, PDFs, ratings, or post-purchase feedback.",
      },
      {
        question: "Can I create packaging QR codes in bulk?",
        answer:
          "Yes. QRBulkGen supports bulk generation for packaging runs that need many outputs with the same branding and organized file delivery.",
      },
    ],
  },
  {
    slug: "qr-codes-for-classrooms",
    href: "/qr-codes-for-classrooms",
    title: "QR Codes for Classrooms",
    description:
      "Generate QR codes for classroom stations, worksheets, learning centers, assignments, reading corners, and student resource sheets.",
    heroKicker: "Education use case",
    heroTitle: "Make classroom QR code sets for stations, lessons, and student resources.",
    heroBody:
      "Teachers and schools can use QRBulkGen to create QR codes for learning centers, assignments, classroom signs, lab tables, resource sheets, and printed activities. Generate one code fast or batch an entire classroom set at once.",
    bullets: [
      "Create QR sheets for stations, activities, and student resources",
      "Build printable classroom sets instead of recreating codes for every worksheet",
      "Reuse one simple workflow for lessons, labs, and subject-based activities",
    ],
    workflowTitle: "Education teams need simple batch creation they can print and use immediately.",
    workflowBody:
      "Classroom QR codes are often prepared in groups: one lesson, one worksheet packet, one station rotation, or one resource wall. A batch workflow helps teachers spend less time rebuilding assets and more time preparing instruction.",
    workflowPoints: [
      "Collect the lesson links, text, or files you want students to access",
      "Generate one classroom set with matching design and sizing",
      "Print and distribute sheets, cards, or station materials quickly",
    ],
    faqs: [
      {
        question: "What classroom materials can use QR codes?",
        answer:
          "Teams use them for worksheets, station cards, reading centers, lab activities, classroom posters, assignment sheets, and student help resources.",
      },
      {
        question: "Is QRBulkGen only for businesses?",
        answer:
          "No. It also fits classroom and school workflows where teachers need multiple QR codes for printed activities and student-friendly materials.",
      },
    ],
  },
  {
    slug: "qr-codes-for-restaurant-tables",
    href: "/qr-codes-for-restaurant-tables",
    title: "QR Codes for Restaurant Tables",
    description:
      "Generate QR codes for restaurant tables, menus, feedback forms, promotions, table service flows, and location-specific dining experiences.",
    heroKicker: "Restaurant use case",
    heroTitle: "Create QR codes for restaurant tables, menus, and guest feedback.",
    heroBody:
      "Restaurants and cafes can use QRBulkGen to create table-specific QR codes for menus, ordering, payments, promotions, and review capture. Build one table set or generate a full location rollout in bulk.",
    bullets: [
      "Generate table QR codes for menus, payments, specials, and review flows",
      "Create multiple table-specific codes for one dining room or multi-location rollout",
      "Use the same styling system across every table, menu card, or tent card",
    ],
    workflowTitle: "Dining room QR workflows are easier when the full table set is created together.",
    workflowBody:
      "Restaurant teams often need one QR code per table, section, room, or promotion. The workflow should make those batches easy to build, simple to print, and consistent enough that each table looks like part of the same guest experience.",
    workflowPoints: [
      "Prepare the table, menu, or promotion data for the location",
      "Generate the full set of table QR codes in one branded run",
      "Print and deploy the finished assets across the dining room",
    ],
    faqs: [
      {
        question: "Can each restaurant table have its own QR code?",
        answer:
          "Yes. Teams often generate one QR code per table so each surface can route to the right menu, service flow, or feedback experience.",
      },
      {
        question: "Can this help with multiple locations?",
        answer:
          "Yes. Bulk generation is helpful when restaurant groups need organized exports for different rooms, sections, or locations.",
      },
    ],
  },
  {
    slug: "product-label-generator",
    href: "/product-label-generator",
    title: "Product Label Generator",
    description:
      "Create product labels for packaging, shelves, retail, warehouse stock, SKU tags, and post-purchase product experiences with scannable codes and printable layouts.",
    heroKicker: "Product labeling",
    heroTitle: "Build product labels that connect packaging, stock, and customer experience.",
    heroBody:
      "A product label generator helps teams create labels that can include SKU data, names, scannable QR codes, barcode-ready positioning, support links, and printable layouts. This page strengthens QRBulkGen for ecommerce, retail, and packaged goods use cases.",
    bullets: [
      "Position the platform for retail, ecommerce, packaging, and shelf workflows",
      "Support labels that may combine branding, SKU data, QR, and barcodes",
      "Tie product labels to packaging pages and inventory SEO routes",
    ],
    workflowTitle: "Product labels sit at the intersection of packaging, inventory, and brand.",
    workflowBody:
      "Teams creating product labels need more than a generic code generator. They care about packaging consistency, warehouse readability, and what happens when a customer scans the code later. That makes product labeling a strong SEO and product expansion path for QRBulkGen.",
    workflowPoints: [
      "Use this page to capture product-label search demand",
      "Link brand, packaging, and operations workflows in one story",
      "Prepare the site for future product-label templates and print exports",
    ],
    faqs: [
      {
        question: "Who would use a product label generator page?",
        answer:
          "Retail brands, ecommerce teams, warehouse operators, fulfillment teams, and packaging managers looking for printable scannable labels.",
      },
      {
        question: "What can product labels include?",
        answer:
          "They often include names, SKUs, internal identifiers, branding, QR codes, barcodes, setup links, support links, or post-purchase experience links.",
      },
    ],
  },
  {
    slug: "single-qr-codes",
    href: "/single-qr-codes",
    title: "Single QR Code Generator",
    description:
      "Generate single QR codes with live preview, color control, error correction, logo support, and instant download.",
    heroKicker: "Single generation",
    heroTitle: "Create one polished QR in seconds.",
    heroBody:
      "For one-off labels, demos, landing pages, product inserts, and quick campaign assets, QRBulkGen gives you instant preview and production-safe output.",
    bullets: [
      "Live preview before download",
      "Color, dot style, corner style, and logo support",
      "PNG and SVG delivery from the same workflow",
    ],
    workflowTitle: "Single QR generation should feel instant, but still polished.",
    workflowBody:
      "The single flow is for teams that need one strong QR now: a package insert, quick event asset, support link, or campaign test. The product should help you preview, style, and download in one pass without sacrificing consistency.",
    workflowPoints: [
      "See the design before you export anything",
      "Keep styling controls simple enough for fast iteration",
      "Move from one-off use cases into bulk only when the workflow proves itself",
    ],
    faqs: [
      {
        question: "Is this only for URLs?",
        answer:
          "No. Single QR supports URLs, text, contact cards, event data, WiFi payloads, social links, ratings, feedback, and more.",
      },
      {
        question: "Can I use this before I need bulk?",
        answer:
          "Yes. Many teams start with single QR creation, then graduate to CSV-based bulk generation once the workflow is proven.",
      },
    ],
  },
  {
    slug: "qr-codes-for-marketing",
    href: "/qr-codes-for-marketing",
    title: "QR Codes for Marketing Campaigns",
    description:
      "Launch campaign-ready QR codes for packaging, posters, flyers, direct mail, and conversion-focused landing experiences.",
    heroKicker: "Marketing use case",
    heroTitle: "Turn every print touchpoint into a measurable campaign.",
    heroBody:
      "Use QR codes for offers, product launches, event registrations, loyalty flows, and post-purchase engagement. Keep the creative strong while operations stay clean.",
    bullets: [
      "Design-consistent outputs for print and digital campaigns",
      "Feedback and rating experiences for post-campaign insight",
      "Blog, landing page, and pricing links for funnel continuity",
    ],
    workflowTitle: "Marketing QR campaigns work best when the destination feels intentional.",
    workflowBody:
      "Great campaign QR codes do more than open a random page. They continue the message, preserve the offer context, and support response capture after the campaign lands. That means the generator, landing flow, and reporting need to work together.",
    workflowPoints: [
      "Keep scan destinations aligned with the CTA on print",
      "Use feedback and rating to measure response, not just scans",
      "Connect campaign QR pages to the wider pricing and content funnel",
    ],
    faqs: [
      {
        question: "Can marketers use branded QR codes?",
        answer:
          "Yes. The styling system supports foreground/background colors, dot styles, corner styling, and optional logos.",
      },
      {
        question: "Can we link to campaign-specific pages?",
        answer:
          "Yes. Use the single generator for one-off campaigns or bulk CSV jobs for large print runs and segmented destinations.",
      },
    ],
  },
  {
    slug: "qr-codes-for-events",
    href: "/qr-codes-for-events",
    title: "QR Codes for Events and Tickets",
    description:
      "Create event, ticket, registration, and on-site engagement QR codes for high-volume check-in and attendee communication.",
    heroKicker: "Events use case",
    heroTitle: "Move attendees from invite to check-in with one scan.",
    heroBody:
      "Generate event QR codes for invites, schedules, maps, booth engagement, session feedback, and sponsor activations from a single operational system.",
    bullets: [
      "Use event QR type for schedule details and venue context",
      "Bulk-generate attendee assets with CSV imports",
      "Collect feedback after sessions or activations",
    ],
    workflowTitle: "Event teams need QR coverage before, during, and after the event.",
    workflowBody:
      "A useful event QR system supports registration, schedules, wayfinding, booth engagement, and post-session feedback. The workflow has to stay clear for operators while still feeling smooth for attendees who scan in fast-moving environments.",
    workflowPoints: [
      "Use one setup for attendee-facing details and operator-facing bulk output",
      "Generate event assets in batches when guest lists grow",
      "Capture feedback while sessions and activations are still fresh",
    ],
    faqs: [
      {
        question: "Can this support large attendee lists?",
        answer:
          "Yes. Bulk CSV generation and ZIP outputs are built for repeated high-volume jobs, with job states visible in dashboard and mobile.",
      },
      {
        question: "Can attendees leave feedback after an event?",
        answer:
          "Yes. Public feedback and rating flows are already supported so post-event response capture is part of the same platform.",
      },
    ],
  },
  {
    slug: "qr-codes-for-inventory-packaging",
    href: "/qr-codes-for-inventory-packaging",
    title: "QR Codes for Inventory and Packaging",
    description:
      "Create scannable labels for product packaging, inventory control, warehouse workflows, and post-purchase experiences.",
    heroKicker: "Operations use case",
    heroTitle: "Keep packaging, inventory, and product experience connected.",
    heroBody:
      "From warehouse bin labels to customer-facing inserts, QRBulkGen lets operations teams generate clean outputs at scale and keep artifact delivery organized.",
    bullets: [
      "Generate product-linked QR codes in bulk",
      "Track ZIP outputs and row-level job items",
      "Use PDF, gallery, and support content after purchase",
    ],
    workflowTitle: "Packaging and inventory workflows need reliability more than gimmicks.",
    workflowBody:
      "For packaging inserts, warehouse labels, and product-linked experiences, teams need clean naming, predictable output, and a simple way to route scans into the right support content after purchase. That is where a real queue and artifact history matter.",
    workflowPoints: [
      "Keep SKU-scale batches organized with downloadable artifacts",
      "Support support-doc, gallery, and feedback flows after purchase",
      "Make warehouse and brand teams work from the same operational output",
    ],
    faqs: [
      {
        question: "Can operations teams reuse one style across many SKUs?",
        answer:
          "Yes. Bulk jobs reuse the same visual settings, helping brands maintain consistency across packaging runs and warehouse labeling.",
      },
      {
        question: "Can files be reviewed after generation?",
        answer:
          "Yes. Dashboard history and artifacts keep output status visible, and completed jobs can be downloaded later.",
      },
    ],
  },
];

export const blogPosts = [
  {
    slug: "bulk-qr-code-generator-guide",
    title: "Bulk QR Code Generator Guide for Operations Teams",
    description:
      "A practical guide to preparing CSV files, styling outputs, monitoring job states, and downloading finished QR ZIP artifacts.",
    category: "Bulk QR",
    date: "March 25, 2026",
    readTime: "7 min read",
    relatedLandingHref: "/bulk-qr-codes",
    sections: [
      {
        heading: "Why bulk QR generation breaks down in spreadsheets alone",
        paragraphs: [
          "The hard part of large QR campaigns is not generating one code. It is making hundreds or thousands of outputs consistent, downloadable, and traceable when something fails.",
          "A strong bulk workflow needs required-column validation, queue states, artifact packaging, and row-level visibility for issues. That is the difference between a demo and an operational tool.",
        ],
      },
      {
        heading: "What a production-safe CSV workflow should include",
        paragraphs: [
          "At minimum, every row should have the fields required for its QR type and a filename column so downstream downloads stay organized.",
          "The system should validate the file before queueing, capture total requested rows, and expose completion or failure counts so teams know when a print or packaging run is ready.",
        ],
        bullets: [
          "Validate required columns before queueing",
          "Keep a filename column for asset naming",
          "Track queued, processing, completed, and failed states",
          "Package the final result into one ZIP artifact",
        ],
      },
      {
        heading: "How QRBulkGen fits the workflow",
        paragraphs: [
          "QRBulkGen uploads the CSV, persists a bulk job, hands processing to a worker, and records counts plus artifacts for the finished run.",
          "That means the operator can move on to other tasks while the generation pipeline handles packaging and ZIP delivery in the background.",
        ],
      },
    ],
  },
  {
    slug: "qr-codes-for-marketing-campaigns",
    title: "How Marketing Teams Use QR Codes Without Killing Conversion",
    description:
      "Plan campaign QR experiences that feel intentional, branded, and measurable instead of rushed and generic.",
    category: "Marketing",
    date: "March 25, 2026",
    readTime: "6 min read",
    relatedLandingHref: "/qr-codes-for-marketing",
    sections: [
      {
        heading: "The real marketing goal is not the scan",
        paragraphs: [
          "A scan is only the handoff. The job of the QR code is to move someone into a useful next action: claim an offer, see product proof, register for an event, or leave feedback.",
          "That means campaign teams need better destination planning and stronger visual consistency than most free QR tools provide.",
        ],
      },
      {
        heading: "What strong campaign QR execution looks like",
        paragraphs: [
          "The visual should align with the campaign, the call to action should be clear, and the destination should continue the message instead of feeling disconnected.",
        ],
        bullets: [
          "Use styling that feels on-brand, not default",
          "Pair every QR code with a clear CTA",
          "Keep scan destinations fast and mobile-friendly",
          "Capture rating or feedback where it supports post-campaign learning",
        ],
      },
      {
        heading: "Where QR codes create the most lift",
        paragraphs: [
          "Print inserts, event signage, menus, product packaging, direct mail, and in-store promos all become stronger when the scan resolves to a useful, campaign-specific experience.",
        ],
      },
    ],
  },
  {
    slug: "event-qr-codes-check-in-feedback",
    title: "Event QR Codes for Check-In, Schedules, and Feedback",
    description:
      "Use one QR system for event registration, schedules, venue details, and post-session feedback without stitching tools together.",
    category: "Events",
    date: "March 25, 2026",
    readTime: "5 min read",
    relatedLandingHref: "/qr-codes-for-events",
    sections: [
      {
        heading: "Events need more than ticket scans",
        paragraphs: [
          "Modern event teams use QR codes before, during, and after the event. Registration links, booth engagement, session maps, and attendee feedback all fit naturally into the same motion.",
        ],
      },
      {
        heading: "Why bulk matters for events",
        paragraphs: [
          "Once attendee counts rise, teams need CSV workflows so assets can be prepared in batches, monitored reliably, and downloaded in one organized package.",
        ],
      },
      {
        heading: "Add feedback at the end, not as an afterthought",
        paragraphs: [
          "Feedback and rating QR flows are valuable immediately after sessions or activations, when context is still fresh. Building them into the same system shortens the turnaround from event to learning.",
        ],
      },
    ],
  },
  {
    slug: "inventory-packaging-qr-operations",
    title: "Using QR Codes for Inventory and Packaging Operations",
    description:
      "A playbook for packaging inserts, warehouse labels, product lookups, and post-purchase support content.",
    category: "Operations",
    date: "March 25, 2026",
    readTime: "6 min read",
    relatedLandingHref: "/qr-codes-for-inventory-packaging",
    sections: [
      {
        heading: "Packaging QR codes connect operations and customer experience",
        paragraphs: [
          "Packaging is one of the few surfaces owned by both operations and brand. A QR code on that surface can route to setup guides, product registration, support docs, warranties, or campaigns.",
        ],
      },
      {
        heading: "Operational detail still matters",
        paragraphs: [
          "If the asset naming is inconsistent, if counts are unknown, or if failed rows are hard to inspect, warehouse and vendor teams lose time quickly. Bulk generation needs job discipline.",
        ],
      },
      {
        heading: "Think beyond a single destination",
        paragraphs: [
          "Gallery, PDF, feedback, and rating flows open new post-purchase experiences. That lets the same packaging system support onboarding, product education, and customer insight.",
        ],
      },
    ],
  },
  {
    slug: "single-vs-bulk-qr-generator",
    title: "When to Use Single QR Generation vs Bulk CSV Generation",
    description:
      "Choose the right workflow based on campaign size, operational complexity, and turnaround needs.",
    category: "Workflow",
    date: "March 25, 2026",
    readTime: "5 min read",
    relatedLandingHref: "/single-qr-codes",
    sections: [
      {
        heading: "Use single generation when speed matters most",
        paragraphs: [
          "Single generation is best when a marketer, operator, or founder needs one polished output now. It gives instant preview, download, and style changes before the file is shared or printed.",
        ],
      },
      {
        heading: "Use bulk when consistency matters more than immediacy",
        paragraphs: [
          "CSV generation wins when the same visual system needs to be applied to many rows at once. Instead of repeating the same manual setup, teams queue one job and monitor status until delivery.",
        ],
      },
      {
        heading: "A healthy product should support both",
        paragraphs: [
          "Most teams need both flows. One-off generation handles urgent work and experiments, while bulk generation supports launches, warehouse runs, and event-scale output.",
        ],
      },
    ],
  },
  {
    slug: "feedback-rating-qr-codes",
    title: "Why Feedback and Rating QR Codes Belong in the Core Product",
    description:
      "Feedback collection becomes more useful when it is part of the same QR system as generation, packaging, and campaign delivery.",
    category: "Feedback",
    date: "March 25, 2026",
    readTime: "6 min read",
    relatedLandingHref: "/qr-codes-for-marketing",
    sections: [
      {
        heading: "The QR code should not stop at the destination",
        paragraphs: [
          "A QR scan can do more than open a page. It can ask for a rating, gather qualitative response, or guide someone into a more structured post-purchase workflow.",
        ],
      },
      {
        heading: "Why integrated flows matter",
        paragraphs: [
          "When feedback and rating live in a separate tool, teams lose context. When they live in the same generator platform, operators know which assets created which responses and can improve faster.",
        ],
      },
      {
        heading: "Use cases where this matters most",
        paragraphs: [],
        bullets: [
          "Events collecting session feedback",
          "Packaging inserts collecting post-purchase ratings",
          "Marketing campaigns measuring sentiment after activation",
          "Service businesses routing scans into quick response capture",
        ],
      },
    ],
  },
];

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug) || null;
}

export function getLandingPage(slug) {
  return landingPages.find((page) => page.slug === slug) || null;
}
