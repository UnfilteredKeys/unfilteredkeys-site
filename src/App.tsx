import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";
import ScrollToTop from "./components/ScrollToTop";
import SiteLayout from "./components/SiteLayout";
import Index from "./pages/Index";

const ThankYou = lazy(() => import("./pages/ThankYou"));
const Guide = lazy(() => import("./pages/Guide"));
const PlaybookPage = lazy(() => import("@/pages/Playbook"));
const BuyAHomePage = lazy(() => import("@/pages/BuyAHome"));
const RefinancePage = lazy(() => import("@/pages/Refinance"));
const AboutPage = lazy(() => import("@/pages/About"));
const CalculatorsPage = lazy(() => import("@/pages/calculators"));
const TexasMortgagePaymentCalculatorPage = lazy(() => import("@/pages/TexasMortgagePaymentCalculator"));
const HomebuyingBudgetCalculatorPage = lazy(() => import("@/pages/HomebuyingBudgetCalculator"));
const FhaVsConventionalCalculatorPage = lazy(() => import("@/pages/FhaVsConventionalCalculator"));
const TemporaryBuydownCalculatorPage = lazy(() => import("@/pages/TemporaryBuydownCalculator"));
const VALoanTexasPage = lazy(() => import("@/pages/VALoanTexas"));
const VaLoanFaqTexasPage = lazy(() => import("@/pages/VaLoanFaqTexas"));
const PhysicianLoanTexasPage = lazy(() => import("@/pages/PhysicianLoanTexas"));
const PhysicianLoanAustinTxPage = lazy(() => import("@/pages/PhysicianLoanAustinTx"));
const PhysicianLoanSanAntonioTxPage = lazy(() => import("@/pages/PhysicianLoanSanAntonioTx"));
const PhysicianLoanDallasTxPage = lazy(() => import("@/pages/PhysicianLoanDallasTx"));
const PhysicianLoanHoustonTxPage = lazy(() => import("@/pages/PhysicianLoanHoustonTx"));
const ConstructionRenovationTexasPage = lazy(() => import("@/pages/ConstructionRenovationTexas"));
const PcsToPortfolioPage = lazy(() => import("@/pages/PcsToPortfolio"));
const KilleenVaLoanPage = lazy(() => import("@/pages/KilleenVaLoan"));
const HoustonVaLoanPage = lazy(() => import("@/pages/HoustonVaLoan"));
const AgentsPage = lazy(() => import("@/pages/Agents"));
const AccessibilityPage = lazy(() => import("@/pages/Accessibility"));
const CopperasCoveVALoanPage = lazy(() => import("@/pages/CopperasCoveVALoan"));
const ElPasoVALoanPage = lazy(() => import("@/pages/ElPasoVALoan"));
const FirstTimeBuyersPage = lazy(() => import("@/pages/FirstTimeBuyers"));
const InvestorsPage = lazy(() => import("@/pages/Investors"));
const BuildersDevelopersPage = lazy(() => import("@/pages/BuildersDevelopers"));
const SelfEmployedMortgagesTexasPage = lazy(() => import("@/pages/SelfEmployedMortgagesTexas"));
const BridgeLoansPage = lazy(() => import("@/pages/BridgeLoans"));
const CommercialRealEstateFinancingPage = lazy(() => import("@/pages/CommercialRealEstateFinancing"));
const AssistedLivingFinancingPage = lazy(() => import("@/pages/AssistedLivingFinancing"));
const FhaLoanTexasPage = lazy(() => import("@/pages/FhaLoanTexas"));
const ConventionalLoanTexasPage = lazy(() => import("@/pages/ConventionalLoanTexas"));
const DownPaymentAssistanceTexasPage = lazy(() => import("@/pages/DownPaymentAssistanceTexas"));
const TempleTexasMortgagePage = lazy(() => import("@/pages/TempleTexasMortgage"));
const RoundRockMortgagePage = lazy(() => import("@/pages/RoundRockMortgage"));
const GeorgetownMortgagePage = lazy(() => import("@/pages/GeorgetownMortgage"));
const SanAntonioMortgagePage = lazy(() => import("@/pages/SanAntonioMortgage"));
const HoustonMortgagePage = lazy(() => import("@/pages/HoustonMortgage"));
const DallasMortgagePage = lazy(() => import("@/pages/DallasMortgage"));
const AustinMortgagePage = lazy(() => import("@/pages/AustinMortgage"));
const VaAppraisalChecklistPage = lazy(() => import("@/pages/VaAppraisalChecklist"));
const VaFundingFeeCalculatorPage = lazy(() => import("@/pages/VaFundingFeeCalculator"));
const VaEntitlementCalculatorPage = lazy(() => import("@/pages/VaEntitlementCalculator"));
const BahHousingBudgetCalculatorPage = lazy(() => import("@/pages/BahHousingBudgetCalculator"));
const RentalPortfolioPlannerPage = lazy(() => import("@/pages/RentalPortfolioPlanner"));
const MortgageReviewPage = lazy(() => import("@/pages/MortgageReview"));
const SecondLookPage = lazy(() => import("@/pages/SecondLook"));
const MovingAbroadTexasHomePage = lazy(() => import("@/pages/MovingAbroadTexasHome"));
const MovingAbroadPlannerPage = lazy(() => import("@/pages/MovingAbroadPlanner"));
const BlogIndexPage = lazy(() => import("@/pages/blog/BlogIndex"));
const BlogPostPage = lazy(() => import("@/pages/blog/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

export const AppShell = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

export const AppRoutes = () => (
  <>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
          <Routes>
            <Route element={<SiteLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/mortgage-review" element={<MortgageReviewPage />} />
            <Route path="/second-look" element={<SecondLookPage />} />
            <Route path="/moving-abroad-texas-home" element={<MovingAbroadTexasHomePage />} />
            <Route path="/moving-abroad-planner" element={<MovingAbroadPlannerPage />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/playbook" element={<PlaybookPage />} />
            <Route path="/buy" element={<BuyAHomePage />} />
            <Route path="/refinance" element={<RefinancePage />} />
            <Route path="/loan-programs" element={<Navigate to="/buy" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogIndexPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/calculators" element={<CalculatorsPage />} />
            <Route path="/calculators/texas-mortgage-payment" element={<TexasMortgagePaymentCalculatorPage />} />
            <Route path="/calculators/homebuying-budget" element={<HomebuyingBudgetCalculatorPage />} />
            <Route path="/calculators/fha-vs-conventional" element={<FhaVsConventionalCalculatorPage />} />
            <Route path="/calculators/temporary-buydown" element={<TemporaryBuydownCalculatorPage />} />
            <Route path="/calculators/va-funding-fee" element={<VaFundingFeeCalculatorPage />} />
            <Route path="/calculators/va-entitlement" element={<VaEntitlementCalculatorPage />} />
            <Route path="/calculators/bah-housing-budget" element={<BahHousingBudgetCalculatorPage />} />
            <Route path="/calculators/rental-portfolio-planner" element={<RentalPortfolioPlannerPage />} />
            <Route path="/va-loan-texas" element={<VALoanTexasPage />} />
            <Route path="/va-loan-faq-texas" element={<VaLoanFaqTexasPage />} />
            <Route path="/physician-loan-texas" element={<PhysicianLoanTexasPage />} />
            <Route path="/physician-loan-austin-tx" element={<PhysicianLoanAustinTxPage />} />
            <Route path="/physician-loan-san-antonio-tx" element={<PhysicianLoanSanAntonioTxPage />} />
            <Route path="/physician-loan-dallas-tx" element={<PhysicianLoanDallasTxPage />} />
            <Route path="/physician-loan-houston-tx" element={<PhysicianLoanHoustonTxPage />} />
            <Route path="/construction-renovation-loans-texas" element={<ConstructionRenovationTexasPage />} />
            <Route path="/pcs-to-portfolio" element={<PcsToPortfolioPage />} />
            <Route path="/killeen-va-loan" element={<KilleenVaLoanPage />} />
            <Route path="/houston-va-loan" element={<HoustonVaLoanPage />} />
            <Route path="/agents" element={<AgentsPage />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
              <Route path="/copperas-cove-va-loan" element={<CopperasCoveVALoanPage />} />
              <Route path="/el-paso-va-loan" element={<ElPasoVALoanPage />} />
            <Route path="/first-time-buyers" element={<FirstTimeBuyersPage />} />
            <Route path="/investors" element={<InvestorsPage />} />
            <Route path="/builders-developers" element={<BuildersDevelopersPage />} />
            <Route path="/self-employed-mortgages-texas" element={<SelfEmployedMortgagesTexasPage />} />
            <Route path="/bridge-loans" element={<BridgeLoansPage />} />
            <Route path="/commercial-real-estate-financing" element={<CommercialRealEstateFinancingPage />} />
            <Route path="/assisted-living-financing" element={<AssistedLivingFinancingPage />} />
            <Route path="/fha-loan-texas" element={<FhaLoanTexasPage />} />
            <Route path="/conventional-loan-texas" element={<ConventionalLoanTexasPage />} />
            <Route path="/down-payment-assistance-texas" element={<DownPaymentAssistanceTexasPage />} />
            <Route path="/temple-tx-mortgage" element={<TempleTexasMortgagePage />} />
            <Route path="/round-rock-tx-mortgage" element={<RoundRockMortgagePage />} />
            <Route path="/georgetown-tx-mortgage" element={<GeorgetownMortgagePage />} />
            <Route path="/san-antonio-tx-mortgage" element={<SanAntonioMortgagePage />} />
            <Route path="/houston-tx-mortgage" element={<HoustonMortgagePage />} />
            <Route path="/dallas-tx-mortgage" element={<DallasMortgagePage />} />
            <Route path="/austin-tx-mortgage" element={<AustinMortgagePage />} />
            <Route path="/va-appraisal-checklist" element={<VaAppraisalChecklistPage />} />
            <Route path="/va-funding-fee-calculator" element={<Navigate to="/calculators/va-funding-fee" replace />} />
            <Route path="/bah-calculator-killeen-tx" element={<Navigate to="/calculators/bah-housing-budget" replace />} />
            <Route path="/va-loan-calculator-texas" element={<Navigate to="/calculators/texas-mortgage-payment" replace />} />
            <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
  </>
);

const App = () => (
  <AppShell>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppShell>
);

export default App;
