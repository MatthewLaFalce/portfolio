import { InlineCode, SmartLink } from "@/once-ui/components";

const person = {
  firstName: "Matthew",
  lastName: "LaFalce",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Senior Software Engineer",
  avatar: "/images/avatar.jpg",
  location: "America/New_York", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English"], // optional: Leave the array empty if you don't want to display languages
};

const home = {
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Senior Software Engineer</>,
  subline: <>I&apos;m {person.firstName}, a {person.role} at <InlineCode>WinePOS</InlineCode> and founder of<br /> <InlineCode>OnTap Software Solutions</InlineCode>, specializing in API integration and cloud infrastructure.</>
};

const about = {
  label: "About",
  title: "About me",
  description: `Meet ${person.name}, ${person.role} from Howell, NJ`,
  icon: "lego",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Accomplished Senior Software Engineer specializing in API integration and cloud
        infrastructure management. Successfully led the design of a centralized authentication
        platform, enhancing security and user satisfaction. Proven ability to optimize ETL
        pipelines while fostering team collaboration, driving significant improvements in
        operational efficiency and data accuracy.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "OnTap Software Solutions",
        timeframe: "Jan 2025 - Present",
        role: "Owner & Lead Software Engineer",
        achievements: [
          <>
            Founded a software consulting company specializing in custom web application
            development, API integration, and cloud infrastructure management, delivering tailored
            solutions to clients across various industries.
          </>,
          <>
            Designed and implemented a scalable web application (<strong>Ruby on Rails</strong>) for
            a local restaurant to manage their VIP membership program, resulting in a 30% increase
            in customer engagement and repeat business.
          </>,
          <>
            Managed the deployment and maintenance of a secure server infrastructure on Hetzner
            Cloud for a local virtual tour company,{" "}
            <SmartLink href="https://www.fishbowlmedia.co/">Fish Bowl Media</SmartLink>, ensuring
            high availability and optimal performance for their online services.
          </>,
          <>
            Developed and marketed multiple high-performance website templates for small businesses
            using <strong>Astro</strong> and <strong>React</strong>, enabling clients to establish a
            professional online presence with minimal setup time and cost.
          </>,
        ],
        images: [],
      },
      {
        company: "WinePOS by Innovative Computer Solutions",
        timeframe: "Jan 2024 - Present",
        role: "Senior Software Engineer",
        achievements: [
          <>
            Built an AI-powered troubleshooting workflow using Claude Code and a custom MCP server
            (<strong>Go</strong>) to dynamically connect to hundreds of merchant PostgreSQL
            databases, enabling rapid diagnosis and resolution of production issues across the
            fleet.
          </>,
          <>
            Built AI purchasing and sales advisors (<strong>Go</strong>, AWS Bedrock) that turn
            plain-language requests into purchase orders, with full Langfuse tracing of tool calls
            and token usage.
          </>,
          <>
            Created the team&apos;s internal Claude Code plugin marketplace, packaging a structured AI
            dev lifecycle, automated PR review and release tooling used across engineering.
          </>,
          <>
            Designed a serverless replacement for a legacy gift card API (
            <strong>TypeScript, AWS Lambda, DynamoDB, CDK</strong>) that integrators switch to by
            changing only credentials and hostname, verified by contract tests against the old
            system. Added a wine clubs service with membership billing.
          </>,
          <>
            Built data delivery pipelines (<strong>Ruby on Rails</strong>, <strong>Go</strong>) that
            ship sales extracts to partners over SFTP with S3 archiving, backed by new reporting
            endpoints in the merchant reporting API.
          </>,
          <>
            Led the upgrade of the company&apos;s invoice processing system (Ruby on Rails) by adding
            AI capabilities (Python) to extract and validate data from invoices, improving accuracy
            and reducing manual review time by 40%.
          </>,
          <>
            Spearheaded the design and launch of a centralized authentication platform (
            <strong>Ruby on Rails</strong>) and data gateway (<strong>Go</strong>), unifying access
            to 800+ merchant databases (<strong>PostgreSQL</strong>), strengthening security, and
            streamlining data management.
          </>,
          <>
            Led enterprise-wide integration with DoorDash to deliver real-time catalog and inventory
            synchronization, adding webhooks to our <strong>Java</strong> client to push inventory
            and pricing updates, and custom endpoints to our <strong>Go</strong> API so DoorDash
            can retrieve the latest catalog and inventory data for our merchants.
          </>,
          <>
            Directed the redesign of the company&apos;s mobile application (
            <strong>React Native, TypeScript</strong>), modernizing the user experience and
            significantly improving performance.
          </>,
          <>
            Designed and maintained scalable infrastructure (<strong>Docker, AWS, Kamal</strong>),
            ensuring real-time data availability for merchants operating across distributed
            locations.
          </>,
          <>
            Oversaw upgrades to the e-commerce order importing platform (
            <strong>Ruby on Rails</strong>), enabling seamless third-party integrations, real-time
            imports, and improved order fulfillment efficiency.
          </>,
        ],
        images: [],
      },
      {
        company: "WinePOS by Innovative Computer Solutions",
        timeframe: "Jan 2022 - Jan 2024",
        role: "Software Engineer",
        achievements: [
          <>
            Reimplemented the company&apos;s ETL pipeline, reducing maintenance tasks by 50% and
            added a user-friendly interface, allowing non-technical employees to manage data
            integration through configurable mappings, scheduling, and error handling.
          </>,
          <>
            Developed and deployed a SevenFifty integration to ingest monthly pricing data from
            hundreds of vendors, enhancing merchants&apos; ability to navigate catalogs and streamline
            ordering through intelligent cross-vendor price comparisons.
          </>,
          <>
            Developed a robust dashboard for merchants using the Datacap payment gateway, leveraging
            the Datacap Reporting API and local sales data to identify discrepancies and provide
            actionable insights into customer payment behavior (card type, cash, gift card, etc.).
          </>,
        ],
        images: [],
      },
      {
        company: "WinePOS by Innovative Computer Solutions",
        timeframe: "Jan 2020 - Jan 2022",
        role: "Software Developer",
        achievements: [
          <>
            Integrated with third-party APIs, including Postmates and Salesforce, to enhance
            platform capabilities and automate workflows.
          </>,
          <>
            Developed robust API connectors and data synchronization processes, enabling seamless
            communication between multiple systems, improving operational efficiency and expanding
            business opportunities.
          </>,
          <>
            Assisted in maintaining several legacy codebases and optimizing existing features to
            improve user satisfaction.
          </>,
        ],
        images: [],
      },
      {
        company: "WinePOS by Innovative Computer Solutions",
        timeframe: "Sep 2018 - Jan 2020",
        role: "Junior Software Developer",
        achievements: [
          <>
            Designed, built, and deployed a web service that automates invoice processing by parsing
            data from PDFs into a standardized JSON data structure.
          </>,
          <>
            Integrated this platform with the company&apos;s core system, enabling merchants to import
            invoices and update their inventory.
          </>,
          <>
            Redesigned the UI for the company&apos;s legacy Android application to improve the user
            experience.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Monmouth University",
        description: (
          <>
            BS in Computer Science with a Concentration in Applied Computing (2014 - 2018) — West
            Long Branch, NJ
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Programming & Frameworks",
        description: <>Go, JavaScript/TypeScript, React, Astro, Python, Ruby on Rails, Java</>,
        images: [],
      },
      {
        title: "Cloud & Infrastructure",
        description: (
          <>
            AWS (Lambda, DynamoDB, CDK, Bedrock), Digital Ocean, Hetzner, Docker, Chef, Kamal,
            CI/CD, Jenkins, GitHub Actions, Capistrano
          </>
        ),
        images: [],
      },
      {
        title: "Databases & APIs",
        description: <>PostgreSQL, MySQL, REST, GraphQL</>,
        images: [],
      },
      {
        title: "AI Tooling",
        description: <>MCP servers, Claude Code, AWS Bedrock, Langfuse (LLM observability)</>,
        images: [],
      },
      {
        title: "System Design & Practices",
        description: (
          <>
            Agile, Microservices, distributed systems, scalability, clean code, design patterns
          </>
        ),
        images: [],
      },
      {
        title: "Leadership & Collaboration",
        description: (
          <>
            Technical mentorship, code reviews, architecture decisions, cross-functional teamwork
          </>
        ),
        images: [],
      },
    ],
  },
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/MatthewLaFalce",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/matthew-lafalce/",
  },
];

const blog = {
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  icon: "coffee",
  username: "matthewlafalce", // Your username on Dev.to
};

export { person, home, about, social, blog };