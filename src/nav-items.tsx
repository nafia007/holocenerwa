import { lazy } from "react";

// Define which routes require authentication
export const protectedRoutes = [
  "/tokenize",
  "/tokenize/submit",
  "/tokenize/erc20",
  "/tokenize/fractional-nft",
  "/tokenize/real-estate-contract",
  "/tokenize/defi-asset",
  "/tokenize/stablecoin",
  "/tokenize/erc4626",
  "/tokenize/erc1155",
  "/tokenize/erc3643",
  "/tokenize/standards-comparison",
  "/tokenize/process",
  "/tokenize/compliance",
  "/tokenize/benefits",
  "/tokenize/calculator",
  "/tokenize/valuation",
  "/tokenize/faq",
  "/tokenize/success-stories",
  "/tokenize/roadmap",
  "/tokenize/my-requests",
  "/marketplace",
  "/marketplace/film-ip",
  "/marketplace/real-estate",
  "/marketplace/art",
  "/marketplace/commodities",
  "/invest/art",
  "/invest/film-ip",
  "/invest/real-estate",
  "/invest/commodities",
  "/revenue",
  "/admin",
];

export const navItems = [
  {
    to: "/",
    page: lazy(() => import("./pages/Index")),
  },
  {
    to: "/tokenize",
    page: lazy(() => import("./pages/tokenize/TokenizeHome")),
  },
  {
    to: "/tokenize/submit",
    page: lazy(() => import("./pages/tokenize/Submit")),
  },
  {
    to: "/tokenize/erc20",
    page: lazy(() => import("./pages/tokenize/ERC20")),
  },
  {
    to: "/tokenize/fractional-nft",
    page: lazy(() => import("./pages/tokenize/FractionalNFT")),
  },
  {
    to: "/tokenize/real-estate-contract",
    page: lazy(() => import("./pages/tokenize/RealEstateContract")),
  },
  {
    to: "/tokenize/defi-asset",
    page: lazy(() => import("./pages/tokenize/DeFiAsset")),
  },
  {
    to: "/tokenize/stablecoin",
    page: lazy(() => import("./pages/tokenize/Stablecoin")),
  },
  {
    to: "/tokenize/erc4626",
    page: lazy(() => import("./pages/tokenize/ERC4626")),
  },
  {
    to: "/tokenize/erc1155",
    page: lazy(() => import("./pages/tokenize/ERC1155")),
  },
  {
    to: "/tokenize/erc3643",
    page: lazy(() => import("./pages/tokenize/ERC3643")),
  },
  {
    to: "/tokenize/standards-comparison",
    page: lazy(() => import("./pages/tokenize/StandardsComparison")),
  },
  {
    to: "/marketplace",
    page: lazy(() => import("./pages/Marketplace")),
  },
  {
    to: "/marketplace/film-ip",
    page: lazy(() => import("./pages/marketplace/FilmIP")),
  },
  {
    to: "/marketplace/real-estate",
    page: lazy(() => import("./pages/marketplace/RealEstate")),
  },
  {
    to: "/marketplace/art",
    page: lazy(() => import("./pages/marketplace/Art")),
  },
  {
    to: "/marketplace/commodities",
    page: lazy(() => import("./pages/marketplace/Commodities")),
  },
  {
    to: "/explore",
    page: lazy(() => import("./pages/explore/Explore")),
  },
  {
    to: "/explore/film-ip",
    page: lazy(() => import("./pages/explore/FilmIP")),
  },
  {
    to: "/explore/real-estate",
    page: lazy(() => import("./pages/explore/RealEstate")),
  },
  {
    to: "/explore/art",
    page: lazy(() => import("./pages/explore/Art")),
  },
  {
    to: "/explore/commodities",
    page: lazy(() => import("./pages/explore/Commodities")),
  },
  {
    to: "/invest/art",
    page: lazy(() => import("./pages/marketplace/Art")),
  },
  {
    to: "/invest/film-ip",
    page: lazy(() => import("./pages/marketplace/FilmIP")),
  },
  {
    to: "/invest/real-estate",
    page: lazy(() => import("./pages/marketplace/RealEstate")),
  },
  {
    to: "/invest/commodities",
    page: lazy(() => import("./pages/marketplace/Commodities")),
  },
  {
    to: "/auth",
    page: lazy(() => import("./pages/Auth")),
  },
  {
    to: "/profile",
    page: lazy(() => import("./pages/Profile")),
  },
  {
    to: "/wallet",
    page: lazy(() => import("./pages/UserWallet")),
  },
  {
    to: "/kyc",
    page: lazy(() => import("./pages/KYC")),
  },
  {
    to: "/learn",
    page: lazy(() => import("./pages/Learn")),
  },
  {
    to: "/tokenize/process",
    page: lazy(() => import("./pages/tokenize/Process")),
  },
  {
    to: "/tokenize/compliance",
    page: lazy(() => import("./pages/tokenize/Compliance")),
  },
  {
    to: "/tokenize/benefits",
    page: lazy(() => import("./pages/tokenize/Benefits")),
  },
  {
    to: "/tokenize/calculator",
    page: lazy(() => import("./pages/tokenize/Calculator")),
  },
  {
    to: "/tokenize/valuation",
    page: lazy(() => import("./pages/tokenize/Valuation")),
  },
  {
    to: "/tokenize/faq",
    page: lazy(() => import("./pages/tokenize/FAQ")),
  },
  {
    to: "/tokenize/success-stories",
    page: lazy(() => import("./pages/tokenize/SuccessStories")),
  },
  {
    to: "/tokenize/roadmap",
    page: lazy(() => import("./pages/tokenize/Roadmap")),
  },
  {
    to: "/analytics",
    page: lazy(() => import("./pages/Analytics")),
  },
  {
    to: "/revenue",
    page: lazy(() => import("./pages/Revenue")),
  },
  {
    to: "/trading",
    page: lazy(() => import("./pages/Trading")),
  },
  {
    to: "/recommendations",
    page: lazy(() => import("./pages/Recommendations")),
  },
  {
    to: "/social",
    page: lazy(() => import("./pages/SocialHub")),
  },
  {
    to: "/admin",
    page: lazy(() => import("./pages/Admin")),
  },
  {
    to: "/features/tokenization",
    page: lazy(() => import("./pages/features/Tokenization")),
  },
  {
    to: "/features/fractional",
    page: lazy(() => import("./pages/features/Fractional")),
  },
  {
    to: "/features/legal",
    page: lazy(() => import("./pages/features/Legal")),
  },
  {
    to: "/features/analytics",
    page: lazy(() => import("./pages/features/Analytics")),
  },
  {
    to: "/features/portfolio",
    page: lazy(() => import("./pages/features/Portfolio")),
  },
  {
    to: "/features/security",
    page: lazy(() => import("./pages/features/Security")),
  },
  {
    to: "/cookies",
    page: lazy(() => import("./pages/Cookies")),
  },
  {
    to: "/privacy",
    page: lazy(() => import("./pages/PrivacyPolicy")),
  },
  {
    to: "/terms",
    page: lazy(() => import("./pages/TermsOfService")),
  },
];
