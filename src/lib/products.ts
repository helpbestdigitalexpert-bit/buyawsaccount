import type { Product, VariantEntry } from "@/types/product";
import generatedMeta from "@/content/generated-meta.json";

type GeneratedMeta = Record<string, { headline: string; keywords: string[] }>;
const META = generatedMeta as GeneratedMeta;

/**
 * Centralized, strongly-typed product catalog.
 *
 * Every value below (titles, variant names, prices, delivery times, feature
 * bullets, descriptions) is sourced verbatim or near-verbatim from
 * `/content/Untitled document.docx`. Nothing here is invented — see
 * src/content/products/*.md for the full long-form copy these summaries are
 * drawn from, and src/content/generated-meta.json for the extraction trace.
 *
 * Do NOT duplicate this data in individual pages/components — import from
 * here everywhere a product needs to be rendered, linked, or looked up.
 */
export const PRODUCTS: Product[] = [
  {
    id: "aws",
    title: "Buy AWS Account",
    slug: "buy-aws-account",
    provider: "AWS",
    category: "Cloud Infrastructure",
    imageFile: "Buy AWS Account.png",
    shortDescription:
      "At BuyAwcAccount.com, we provide buy AWS account solutions that are secure, verified, and ready for immediate use.",
    headline:
      "Buy AWS Account: Your Complete Guide to Secure, Verified, and Ready-to-Use Amazon Web Services Accounts",
    contentSlug: "buy-aws-account",
    deliveryTime: "Minutes to 24 hours",
    features: [
      "EC2 (Elastic Compute Cloud): resizable virtual machines for any workload",
      "S3 (Simple Storage Service): object storage at any scale, 99.999999999% durability",
      "RDS & Aurora: managed relational databases",
      "Lambda: serverless function execution that scales infinitely",
      "SageMaker & Bedrock: end-to-end machine learning and foundation-model access",
      "IAM & VPC: granular identity, access management, and isolated networking",
    ],
    seo: {
      title: "Buy AWS Account – Verified, Credit-Loaded & Bedrock Enabled",
      description:
        "Buy a verified AWS account with credits, high vCPUs, and Bedrock AI access. Secure, ready-to-use Amazon Web Services accounts delivered in minutes.",
    },
    variants: [
      { id: "free-trial", name: "Free Trail Account", price: 20 },
      { id: "8vcpu", name: "8vCPUs Account", price: 25 },
      { id: "32vcpu", name: "32vCPUs Account", price: 30 },
      { id: "1k-credits", name: "1K Credits Account", price: 300 },
      { id: "5k-credits", name: "5K Credits Account", price: 1050 },
      { id: "10k-credits", name: "10K Credits Account", price: 2500 },
      { id: "25k-credits", name: "25K Credits Account", price: 6000 },
      { id: "100k-credits", name: "100K Credit Account", price: 16000 },
      {
        id: "bedrock-10rpm",
        name: "Bedrock Enabled 10 RPM 5vCPUs",
        price: 70,
      },
      {
        id: "bedrock-50rpm",
        name: "Bedrock Enabled 50 RPM 5vCPUs",
        price: 100,
      },
      {
        id: "bedrock-10krpm",
        name: "Bedrock Enabled 10K RPM 5vCPUs",
        price: 150,
      },
      { id: "kiro-enabled", name: "Kiro Enabled Account", price: 150 },
      {
        id: "256vcpu",
        name: "256vCPUs 10K RPM – 4.6, 4.7, 4.8 Supported",
        price: 3500,
      },
      {
        id: "384vcpu",
        name: "384vCPUs 10K RPM – 4.6, 4.7, 4.8 Supported",
        price: 4500,
      },
      {
        id: "512vcpu",
        name: "512vCPUs 10K RPM – 4.6, 4.7, 4.8 Supported",
        price: 8000,
      },
      {
        id: "1920vcpu",
        name: "1920vCPUs 10K RPM – 4.6, 4.7, 4.8 Supported",
        price: 1100,
      },
      {
        id: "1946vcpu",
        name: "1946vCPUs 10K RPM – 4.6, 4.7, 4.8 Supported",
        price: 12000,
      },
    ],
    relatedSearches: [],
  },
  {
    id: "google-cloud",
    title: "Buy Google Cloud Account",
    slug: "buy-google-cloud-account",
    provider: "Google Cloud",
    category: "Cloud Infrastructure",
    imageFile: "Buy Google Cloud Account.png",
    shortDescription:
      "We provide buy Google Cloud account solutions that are secure, verified, and ready for immediate deployment.",
    headline:
      "Buy Google Cloud Account: Your Ultimate Guide to Secure, Verified, and Ready-to-Use GCP Accounts",
    contentSlug: "buy-google-cloud-account",
    deliveryTime: "5–15 minutes",
    features: [
      "Compute Engine: scalable virtual machines for any workload",
      "Cloud Storage: globally distributed object storage with high durability",
      "BigQuery: serverless, petabyte-scale data analytics",
      "Cloud Run & GKE: tools for containerized workloads",
      "Vertex AI: an end-to-end machine learning platform",
      "Networking, security & identity management tooling",
    ],
    seo: {
      title: "Buy Google Cloud Account – Verified GCP Accounts with Credits",
      description:
        "Buy a verified Google Cloud (GCP) account with credits, Compute Engine, BigQuery, and Vertex AI access. Secure, instant delivery.",
    },
    variants: [
      { id: "payment-random", name: "Payment Required Random", price: 50 },
      { id: "300-10-prepaid", name: "$300 + $10 Prepaid", price: 70 },
      {
        id: "payg-10-required",
        name: "Pay As Go $10 Payment Required",
        price: 55,
      },
      {
        id: "payg-20cad-required",
        name: "Pay As Go 20 CAD Payment Required",
        price: 60,
      },
      { id: "1300-credits", name: "$1300 Credits Account", price: 350 },
      { id: "5000-credits", name: "$5000 Credits Account", price: 1050 },
      { id: "25000-credits", name: "$25,000 Credits Account", price: 5500 },
    ],
    relatedSearches: [],
  },
  {
    id: "digitalocean",
    title: "Buy DigitalOcean Account",
    slug: "buy-digitalocean-account",
    provider: "DigitalOcean",
    category: "Cloud Infrastructure",
    imageFile: "Buy DigitalOcean Account'.png",
    shortDescription:
      "When you buy DigitalOcean account from a reputable provider like BuyAwcAccount.com, you get immediate entry into one of the most developer-friendly cloud ecosystems available.",
    headline:
      "Buy DigitalOcean Account: Your Complete Guide to Secure, Verified, and Ready-to-Use Cloud VPS Accounts",
    contentSlug: "buy-digitalocean-account",
    deliveryTime: "1–6 hours",
    features: [
      "Droplets: Linux-based virtual machines starting at just $4/month",
      "Managed Kubernetes (DOKS) without the management overhead",
      "Managed Databases: PostgreSQL, MySQL, Redis, and MongoDB",
      "App Platform: zero-infrastructure Git deployments",
      "Spaces: S3-compatible object storage",
      "Global CDN integrated with Cloudflare",
    ],
    seo: {
      title: "Buy DigitalOcean Account – Verified VPS Accounts, Fast Delivery",
      description:
        "Buy a verified DigitalOcean account for Droplets, Managed Kubernetes, and App Platform. Clean history, fast delivery within hours.",
    },
    variants: [
      { id: "3-droplet-card", name: "3 Droplet Card Paid", price: 25 },
      { id: "10-droplet-card", name: "10 Droplet Card Paid", price: 30 },
      { id: "3-droplet-paypal", name: "3 Droplet Paypal Paid", price: 30 },
      { id: "10-droplet-paypal", name: "10 Droplet Paypal Paid", price: 35 },
      {
        id: "10-droplet-open25",
        name: "10 Droplet Open 25 Port",
        price: 350,
      },
      {
        id: "25-droplet-open25",
        name: "25 Droplet Open 25 Port",
        price: 700,
      },
      {
        id: "100-droplet-open25",
        name: "100 Droplet Open 25 Port",
        price: 2200,
      },
      {
        id: "500-droplet-open25",
        name: "500 Droplet Open 25 Port",
        price: 9000,
      },
      {
        id: "2000-droplet-open25",
        name: "2000 Droplet Open 25 Port",
        price: 25000,
      },
    ],
    relatedSearches: [],
  },
  {
    id: "aws-marketplace",
    title: "Buy AWS Marketplace Account",
    slug: "buy-aws-marketplace-account",
    provider: "AWS Marketplace",
    category: "Software Marketplace",
    imageFile: "Buy AWS Marketplace Account.png",
    shortDescription:
      "When you buy AWS Marketplace account access through a verified provider like BuyAwcAccount.com, you gain immediate entry to this powerful platform without the typical verification delays or registration hurdles.",
    headline:
      "Buy AWS Marketplace Account: Your Complete Guide to Verified Digital Catalog Access",
    contentSlug: "buy-aws-marketplace-account",
    deliveryTime: "A few hours",
    features: [
      "Streamlined procurement with flexible licensing options",
      "Consolidated billing — all Marketplace charges on one AWS bill",
      "Flexible payment options: hourly, monthly, annual, multi-year, or BYOL",
      "Free trials on many listed products",
      "Centralized cost management with AWS Cost Explorer and Budgets",
    ],
    seo: {
      title: "Buy AWS Marketplace Account – Verified Digital Catalog Access",
      description:
        "Buy a verified AWS Marketplace account for instant access to thousands of third-party software listings with consolidated billing.",
    },
    variants: [
      {
        id: "verified-marketplace",
        name: "Verified Marketplace Account",
        price: 90,
      },
      {
        id: "kyc-verified-marketplace",
        name: "Kyc Verified Marketplace Account",
        price: 750,
      },
    ],
    relatedSearches: [],
  },
  {
    id: "azure",
    title: "Buy Azure Account",
    slug: "buy-azure-account",
    provider: "Azure",
    category: "Cloud Infrastructure",
    imageFile: "Buy Azure Account.png",
    shortDescription:
      "When you buy Azure account from a verified provider like BuyAwcAccount.com, you get immediate access to this ecosystem — no identity verification, no waiting periods, and no friction before your first deployment.",
    headline:
      "Buy Azure Account: Your Ultimate Guide to Secure, Verified, and Ready-to-Use Microsoft Cloud Accounts",
    contentSlug: "buy-azure-account",
    deliveryTime: "Minutes",
    features: [
      "Virtual Machines: Windows and Linux VMs for any workload",
      "Blob Storage: scalable object storage with tiered pricing",
      "SQL Database: fully managed relational database",
      "Azure Kubernetes Service (AKS): managed container orchestration",
      "Active Directory (Entra ID): enterprise identity and access management",
      "Azure OpenAI Service: GPT-4, DALL-E, and Codex model access",
    ],
    seo: {
      title: "Buy Azure Account – Verified Microsoft Cloud Accounts",
      description:
        "Buy a verified Microsoft Azure account with $200 credit. Immediate access to Virtual Machines, AKS, SQL Database, and Azure OpenAI.",
    },
    variants: [
      {
        id: "free-trial-200",
        name: "FreeTrail with $200 Credit",
        price: 25,
      },
      {
        id: "payg-200-credit",
        name: "Pay-As-You-Go with $200 Credit",
        price: 25,
      },
    ],
    relatedSearches: [],
  },
  {
    id: "linode",
    title: "Buy Linode Account",
    slug: "buy-linode-account",
    provider: "Linode",
    category: "Cloud Infrastructure",
    imageFile: "Buy Linode Account.png",
    shortDescription:
      "When you buy Linode account from a trusted provider like BuyAwcAccount.com, you get immediate access to this powerful ecosystem without the usual registration friction, credit card verification issues, or identity roadblocks.",
    headline:
      "Buy Linode Account: Your Complete Guide to Secure, Verified, and Ready-to-Use Cloud VPS Accounts",
    contentSlug: "buy-linode-account",
    deliveryTime: "30–60 minutes",
    features: [
      "Compute Instances: Nanode, Standard, Dedicated CPU, High Memory, and GPU",
      "Managed Kubernetes (LKE): production-ready clusters in minutes",
      "Object Storage: S3-compatible at $0.02/GB per month",
      "Managed Databases: PostgreSQL, MySQL, and MongoDB with automated backups",
      "NodeBalancers: Layer 4 load balancing",
      "Global network across 11 data centers on a 40 Gbps backbone",
    ],
    seo: {
      title: "Buy Linode Account – Verified Akamai Cloud VPS Accounts",
      description:
        "Buy a verified Linode (Akamai) account with account credit. Immediate access to Compute Instances, LKE Kubernetes, and Object Storage.",
    },
    variants: [
      { id: "free-trial-100", name: "Free Trail $100 Credit", price: 25 },
      { id: "open25-port", name: "Open 25 Port", price: 100 },
    ],
    relatedSearches: [],
  },
  {
    id: "amazon-ses",
    title: "Buy Amazon SES Account",
    slug: "buy-amazon-ses-account",
    provider: "Amazon SES",
    category: "Email Sending Service",
    imageFile: "Buy Amazon SES Account.png",
    shortDescription:
      "When you buy Amazon SES account, you gain access to the same delivery infrastructure used by some of the world's largest tech companies.",
    headline:
      "Buy Amazon SES Account: Your Complete Guide to Verified, High-Limit Email Sending Solutions",
    contentSlug: "buy-amazon-ses-account",
    deliveryTime: "1–6 hours",
    features: [
      "Cost-effective: as little as $0.10 per 1,000 emails",
      "High throughput: production accounts can send millions of emails daily",
      "Superior deliverability with Amazon's maintained IP reputation",
      "DKIM authentication and DMARC compliance",
      "Seamless integration via SMTP, API, or CRM/marketing platforms",
    ],
    seo: {
      title: "Buy Amazon SES Account – Verified High-Limit Sending",
      description:
        "Buy a verified Amazon SES account with 50k or 100k sending limits. High deliverability email infrastructure, ready to send.",
    },
    variants: [
      { id: "smtp-50k", name: "SMTP 50k Limits", price: 750 },
      { id: "smtp-100k", name: "SMTP 100k Limits", price: 1250 },
    ],
    relatedSearches: [],
  },
  {
    id: "kamatera",
    title: "Buy Kamatera Account",
    slug: "buy-kamatera-account",
    provider: "Kamatera",
    category: "Cloud Infrastructure",
    imageFile: "Buy Kamatera Account.png",
    shortDescription:
      "When you buy Kamatera account from a reputable provider like BuyAwcAccount.com, you can bypass the standard verification process, gaining immediate access to an infrastructure trusted by enterprise clients like Microsoft, IBM, and Rackspace's partner network.",
    headline:
      "Buy Kamatera Account: Your Complete Guide to Secure, Verified, and Ready-to-Use Cloud VPS Accounts",
    contentSlug: "buy-kamatera-account",
    deliveryTime: "1–12 hours (most within 1–6 hours)",
    features: [
      "Fully customizable cloud servers: set CPU, RAM, and storage independently",
      "21 global data center locations across four continents",
      "SSD-based block storage with high IOPS performance",
      "Managed load balancers with health checks and failover",
      "Private LAN networks and rule-based Cloud Firewall",
      "Full REST API for automation and Infrastructure as Code",
    ],
    seo: {
      title: "Buy Kamatera Account – Verified Custom Cloud Server Accounts",
      description:
        "Buy a verified Kamatera account with free trial credit. Fully customizable cloud servers across 21 global data centers.",
    },
    variants: [
      { id: "free-trial", name: "Free Trail", price: 25 },
      { id: "open25-port", name: "Open 25 Port", price: 50 },
    ],
    relatedSearches: [],
  },
  {
    id: "oracle-cloud",
    title: "Buy Oracle Cloud Account",
    slug: "buy-oracle-cloud-account",
    provider: "Oracle Cloud",
    category: "Cloud Infrastructure",
    imageFile: "Buy Oracle Cloud Account.png",
    shortDescription:
      "When you buy Oracle Cloud account access from a verified provider like BuyAwcAccount.com, you can bypass the verification delays and regional restrictions that often block users, gaining immediate access to one of the most technically sophisticated cloud platforms available.",
    headline:
      "Buy Oracle Cloud Account: Your Complete Guide to Secure, Verified, and Ready-to-Use OCI Accounts",
    contentSlug: "buy-oracle-cloud-account",
    deliveryTime: "1–12 hours",
    features: [
      "Compute instances: VM.Standard, BM.Standard (bare metal), and Ampere ARM",
      "Always Free tier of resources that never expire",
      "Autonomous Database with automatic patching, tuning, and security",
      "10GB of S3-compatible Object Storage, free forever",
      "Oracle Kubernetes Engine (OKE) for containerized applications",
      "Serverless computing via Oracle Functions and API Gateway",
    ],
    seo: {
      title: "Buy Oracle Cloud Account – Verified OCI Accounts",
      description:
        "Buy a verified Oracle Cloud Infrastructure (OCI) account. Immediate access to Autonomous Database, Always Free tier, and Ampere ARM compute.",
    },
    variants: [
      { id: "free-trial-300", name: "Free Trail $300", price: 45 },
      { id: "upgraded-payg", name: "Upgraded Pay As Go", price: 90 },
    ],
    relatedSearches: [],
  },
  {
    id: "ovhcloud",
    title: "Buy OVHcloud Account",
    slug: "buy-ovhcloud-account",
    provider: "OVHcloud",
    category: "Cloud Infrastructure",
    imageFile: "Buy OVHcloud Account.png",
    shortDescription:
      "When you buy OVHcloud account from a trusted provider like BuyAwcAccount.com, you get immediate access to this powerful infrastructure without the verification delays or billing holds that can slow down your projects.",
    headline:
      "Buy OVHcloud Account: Your Complete Guide to Secure, Verified, and Ready-to-Use Cloud Hosting",
    contentSlug: "buy-ovhcloud-account",
    deliveryTime: "2–3 hours",
    features: [
      "Public Cloud: OpenStack-based compute and storage",
      "Dedicated Servers: bare metal with full root access",
      "VPS: affordable, scalable virtual machines",
      "Managed Kubernetes and managed databases",
      "Anti-DDoS protection included by default on all services",
      "Object Storage: S3-compatible storage for backups",
    ],
    seo: {
      title: "Buy OVHcloud Account – Verified European Cloud Hosting",
      description:
        "Buy a verified OVHcloud account for VPS, dedicated servers, and public cloud with built-in anti-DDoS protection and EU data sovereignty.",
    },
    variants: [
      { id: "vcpus34", name: "vCPUs34", price: 30 },
      { id: "open25-port", name: "Open 25 Port", price: 250 },
    ],
    relatedSearches: [],
  },
  {
    id: "upcloud",
    title: "Buy UpCloud Account",
    slug: "buy-upcloud-account",
    provider: "UpCloud",
    category: "Cloud Infrastructure",
    imageFile: "Buy UpCloud Account.png",
    shortDescription:
      "When you buy UpCloud account from a trusted provider like BuyAwcAccount.com, you bypass the standard sign-up process and gain direct access to a platform that consistently outperforms its competitors in benchmarks.",
    headline:
      "Buy UpCloud Account: Your Complete Guide to Secure, Verified, and High-Performance Cloud Hosting",
    contentSlug: "buy-upcloud-account",
    deliveryTime: "1–12 hours (most within 1–6 hours)",
    features: [
      "Cloud Servers: KVM-based VMs with MaxIOPS storage, from €3/month",
      "Object Storage: S3-compatible, available globally",
      "Managed Databases: PostgreSQL, MySQL, Redis, and OpenSearch",
      "Managed Kubernetes (UPKS) without managing the control plane",
      "Load Balancers with SSL termination and health checks",
      "Private SDN and Floating IPs for seamless failover",
    ],
    seo: {
      title: "Buy UpCloud Account – Verified MaxIOPS Cloud Hosting",
      description:
        "Buy a verified UpCloud account with trial credit. High-performance MaxIOPS storage cloud servers, delivered within hours.",
    },
    variants: [{ id: "500-credit", name: "$500 Credit", price: 30 }],
    relatedSearches: [],
  },
];

// Merge in the "most searched keywords" lists extracted from the DOCX
// content so they live in one place instead of being pasted into every
// product entry above.
for (const product of PRODUCTS) {
  product.relatedSearches = META[product.contentSlug]?.keywords ?? [];
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, count = 3): Product[] {
  const others = PRODUCTS.filter((p) => p.slug !== slug);
  return others.slice(0, count);
}

export function getLowestPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.price));
}

export function getHighestPrice(product: Product): number {
  return Math.max(...product.variants.map((v) => v.price));
}

/** Total variant count across every product — a mechanically computed fact, never hardcoded. */
export function getTotalVariantCount(): number {
  return PRODUCTS.reduce((sum, p) => sum + p.variants.length, 0);
}

/** Unique provider names, in catalog order — drives the marketplace filter chips. */
export function getProviderList(): string[] {
  return Array.from(new Set(PRODUCTS.map((p) => p.provider)));
}

/** Every product+variant pair flattened for the "all variants" marketplace grid. */
export function getAllVariantEntries(): VariantEntry[] {
  return PRODUCTS.flatMap((product) => {
    const lowest = getLowestPrice(product);
    return product.variants.map((variant) => ({
      product,
      variant,
      isLowestPrice: variant.price === lowest,
    }));
  });
}
