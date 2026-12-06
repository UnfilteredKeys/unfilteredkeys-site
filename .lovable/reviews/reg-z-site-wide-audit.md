# Regulation Z site-wide audit

No site-wide matches have been changed. The separately requested edits to `/va-loan-texas` and `/killeen-va-loan` are already applied and verified.

## Scope

- Reviewed pages, blog posts, components, metadata, and public text files.
- Excluded interactive calculator inputs, calculations, and results as requested.
- Payment examples below include mortgage/PITI, down-payment, tax, insurance, HOA, utility, rent, and BAH amounts when they match the requested wording. Purchase prices, loan limits, and student-loan balances alone are not listed as payment examples.
- No matches were found for “no money down,” “100% financing,” “monthly payment of,” or a numeric APR.

## Matches (132 entries across 30 pages or source groups)

### /austin-tx-mortgage

- **specific interest-rate example** — `src/pages/AustinMortgage.tsx:49`
  > Builder incentives in suburbs — some at 2.99% buydown rates
- **down-payment phrase, dollar payment example** — `src/pages/AustinMortgage.tsx:73`
  > Austin's price range makes zero-down physician programs especially valuable — the down payment on a $700,000 Bouldin Creek home is real money not to spend.
- **down-payment phrase** — `src/pages/AustinMortgage.tsx:74`
  > Zero down payment for eligible veterans, active duty, and surviving spouses
- **monthly-payment phrase, dollar payment example** — `src/pages/AustinMortgage.tsx:80`
  > On a $550,000 Austin home that adds $825 to $1,008 per month — a number that surprises most California transplants who underestimate how much property taxes offset the no-state-income-tax advantage in the first years of ownership.
- **monthly-payment phrase, dollar payment example** — `src/pages/AustinMortgage.tsx:85`
  > On a $325,000 Kyle home this adds $569 to $677 per month.
- **down-payment phrase** — `src/pages/AustinMortgage.tsx:96`
  > Physician loan buyers at Dell Medical or Ascension Seton can get into Zilker or Bouldin Creek at zero down.
- **down-payment phrase** — `src/pages/AustinMortgage.tsx:307`
  > The VA Loan Calculator shows your zero-down payment with the funding fee built in.

### /bah-calculator-killeen-tx (legacy file; redirects to /calculators/bah-housing-budget)

- **dollar payment example** — `src/pages/BahCalculatorKilleenTx.tsx:22`
  > E-5 with dependents receives $1,695/month.
- **dollar payment example** — `src/pages/BahCalculatorKilleenTx.tsx:22`
  > E-6 receives $2,070.
- **dollar payment example** — `src/pages/BahCalculatorKilleenTx.tsx:22`
  > O-3 receives $2,481.
- **dollar payment example** — `src/pages/BahCalculatorKilleenTx.tsx:23`
  > At a $225,000 VA loan, estimated PITI including Bell County property taxes runs approximately $1,843/month.
- **dollar payment example** — `src/pages/BahCalculatorKilleenTx.tsx:23`
  > E-5 has a small gap of about $148.

### /blog/va-loan-denied-manual-underwrite

- **dollar payment example** — `src/content/posts.ts:263`
  > **Your new payment isn't a big jump.** If you're paying $1,800 in rent and your new house payment is close to that, you've basically been proving you can do this for months already.

### /blog/va-loan-military-allotment

- **dollar payment example** — `src/content/posts.ts:31`
  > The $900 That Cost Me a Loan, and Why I'd Handle It the Same Way Again
- **dollar payment example** — `src/content/posts.ts:32`
  > Military Allotments & VA Loans: The $900 That Cost Me a Loan | Keys by Shalanda
- **dollar payment example** — `src/content/posts.ts:33`
  > A $900 allotment on one service member's LES changed everything in underwriting.
- **dollar payment example** — `src/content/posts.ts:35`
  > $900 a month.
- **dollar payment example** — `src/content/posts.ts:40`
  > This one's about a buyer, a $900 line on his pay statement, and why the details matter more than people think.
- **dollar payment example** — `src/content/posts.ts:56`
  > **$900.**
- **dollar payment example** — `src/content/posts.ts:108`
  > So when they see $900 going out every month, the question is simple: **Is this a debt?**
- **dollar payment example** — `src/content/posts.ts:112`
  > An unverified $900 payment can't be assumed away.
- **dollar payment example** — `src/content/posts.ts:121`
  > Adding $900 a month can push a borderline file over the line.
- **dollar payment example** — `src/content/posts.ts:122`
  > $900 less every month is $10,800 a year the underwriter now sees as spoken for.
- **dollar payment example** — `src/content/posts.ts:147`
  > So that $900 had to be counted as a debt, because it couldn't be proven that it wasn't one.
- **dollar payment example** — `src/content/posts.ts:171`
  > That $900 was already on the record, and the underwriter needed an explanation for it.
- **dollar payment example** — `src/content/posts.ts:213`
  > I read every line upfront, because I'd rather find the $900 on day one than have your buyer stuck on day 30.

### /calculators/va-entitlement (page copy outside the tool)

- **down-payment phrase** — `src/pages/VaEntitlementCalculator.tsx:60`
  > Estimate remaining VA entitlement, zero-down capacity, and an entitlement-based down payment using the 2026 Texas county loan limit and your COE.
- **down-payment phrase** — `src/pages/VaEntitlementCalculator.tsx:74`
  > Use the entitlement figures from your Certificate of Eligibility to estimate remaining guaranty, zero-down capacity, and whether an entitlement-based down payment may be required for another Texas home.

### /copperas-cove-va-loan

- **dollar payment examples**
  - Payment table header: “Est. PITI ($220K VA)”
  - E-5: “$1,695” BAH; “~$1,800” PITI; “−$105 gap”
  - E-6: “$2,070” BAH; “~$1,800” PITI; “+$270 covered”
  - E-7: “$2,214” BAH; “~$1,800” PITI; “+$414 covered”
  - O-3: “$2,481” BAH; “~$1,800” PITI; “+$681 covered”
  - O-4: “$2,724” BAH; “~$1,800” PITI; “+$924 covered”
  - Note: “PITI estimate based on 2026 rates, Coryell County property tax ~1.80%, standard homeowners insurance.”
- **down-payment phrase** — `src/pages/CopperasCoveVALoan.tsx:38`
  > Some addresses qualify for USDA 0% down financing.
- **dollar payment example** — `src/pages/CopperasCoveVALoan.tsx:49`
  > On a $220K home that's roughly $293–$357/month in escrow.
- **down-payment phrase** — `src/pages/CopperasCoveVALoan.tsx:95`
  > Copperas Cove sits at Fort Hood's west gate — the most affordable city in the corridor and one of the few Texas markets where VA buyers can compete with zero down and still come in under $250K.
- **dollar payment example** — `src/pages/CopperasCoveVALoan.tsx:143`
  > At $220K with a VA loan your PITI is roughly the same — except one builds equity.
- **dollar payment example** — `src/pages/CopperasCoveVALoan.tsx:143`
  > Renting a 3BR in Copperas Cove runs $1,300–$1,600/month.

### /dallas-tx-mortgage

- **down-payment phrase** — `src/pages/DallasMortgage.tsx:40`
  > Dallas County · zero down below this
- **down-payment phrase** — `src/pages/DallasMortgage.tsx:67`
  > Zero down payment for eligible veterans, active duty, and surviving spouses
- **monthly-payment phrase, dollar payment example** — `src/pages/DallasMortgage.tsx:74`
  > On a $425,000 DFW home that adds $708 to $885 per month.
- **down-payment phrase** — `src/pages/DallasMortgage.tsx:281`
  > The VA Loan Calculator shows your zero-down payment with the funding fee built in.

### /el-paso-va-loan

- **dollar payment examples**
  - Payment table header: “Est. PITI ($250K VA)”
  - E-5: “$1,629” BAH; “~$1,950” PITI; “−$321 gap”
  - E-6: “$1,809” BAH; “~$1,950” PITI; “−$141 gap”
  - E-7: “$2,100” BAH; “~$1,950” PITI; “+$150 covered”
  - O-3: “$2,250” BAH; “~$1,950” PITI; “+$300 covered”
  - O-4: “$2,550” BAH; “~$1,950” PITI; “+$600 covered”
  - Note: “PITI estimate based on 2026 rates, El Paso County property tax 2.45%, standard homeowners insurance.”
- **dollar payment example** — `src/pages/ElPasoVALoan.tsx:41`
  > New Mexico property taxes run ~0.85% vs El Paso County's 2.45% — on a $250K home that's $177/month in savings.
- **dollar payment example** — `src/pages/ElPasoVALoan.tsx:46`
  > On a $250K home that's roughly $510/month in escrow.

### /el-paso-va-loan (meta description)

- **down-payment phrase** — `src/lib/seoData.ts:62`
  > 0% down, no PMI.

### /first-time-buyers

- **down-payment phrase** — `src/pages/FirstTimeBuyers.tsx:154`
  > Some buyers may qualify with a modest down payment, and eligible veterans or rural buyers may have zero-down options.

### /georgetown-tx-mortgage

- **down-payment phrase** — `src/pages/GeorgetownMortgage.tsx:64`
  > Zero down for eligible veterans, active duty, and surviving spouses
- **down-payment phrase** — `src/pages/GeorgetownMortgage.tsx:66`
  > Zero down payment for eligible properties
- **specific interest-rate example** — `src/pages/GeorgetownMortgage.tsx:69`
  > What is real: 1,000+ active listings, 6.3 months of supply, 61% of listings with price reductions, and builders offering rate buydowns to the high 4s.
- **monthly-payment phrase, dollar payment example** — `src/pages/GeorgetownMortgage.tsx:70`
  > On a $405,000 home that difference can be $100 to $200 per month.
- **monthly-payment phrase, dollar payment example** — `src/pages/GeorgetownMortgage.tsx:75`
  > Sun City Texas HOA fees run approximately $150 to $200 per month and cover access to all amenity centers, fitness facilities, pools, and community programming.
- **down-payment phrase** — `src/pages/GeorgetownMortgage.tsx:82`
  > Zero down, no PMI, and the VA loan limit of $833,150 covers the entire Sun City price range.
- **specific interest-rate example** — `src/pages/GeorgetownMortgage.tsx:232`
  > A rate buydown to 4.99% through DHI Mortgage or Lennar Mortgage sounds great until you realize their overlays may not fit your file.
- **down-payment phrase** — `src/pages/GeorgetownMortgage.tsx:295`
  > The VA Loan Calculator models your zero-down monthly payment with the funding fee built in.

### /guide

- **down-payment phrase** — `src/pages/Guide.tsx:628`
  > Zero-down financing does not always mean zero cash needed.

### /houston-tx-mortgage

- **down-payment phrase** — `src/pages/HoustonMortgage.tsx:38`
  > Harris County · zero down below this
- **down-payment phrase** — `src/pages/HoustonMortgage.tsx:54`
  > Zero down payment for eligible veterans, active duty, and surviving spouses
- **monthly-payment phrase, dollar payment example** — `src/pages/HoustonMortgage.tsx:70`
  > On a $330,000 home that adds $550 to $688 per month to your payment.
- **down-payment phrase** — `src/pages/HoustonMortgage.tsx:301`
  > The VA Loan Calculator shows your zero-down payment with the funding fee built in.
- **monthly-payment phrase** — `src/pages/HoustonMortgage.tsx:316`
  > Flood insurance can add hundreds per month.

### /killeen-va-loan

- **down-payment phrase** — `src/pages/KilleenVaLoan.tsx:31`
  > Some addresses qualify for USDA 0% down financing.
- **dollar payment example** — `src/pages/KilleenVaLoan.tsx:40`
  > Electric bills on a standard 3BR run $250–$350/month in July–August.
- **dollar payment example** — `src/pages/KilleenVaLoan.tsx:48`
  > On a $225K home that's roughly $348–$413/month in escrow.
- **dollar payment example** — `src/pages/KilleenVaLoan.tsx:58`
  > On a $225,000 purchase that's $7,875 down.
- **dollar payment example** — `src/pages/KilleenVaLoan.tsx:126`
  > At $225K with a VA loan your PITI is roughly the same — except one builds equity and one doesn't.
- **dollar payment example** — `src/pages/KilleenVaLoan.tsx:126`
  > Renting a 3BR near Fort Hood runs $1,400–$1,800/month.
- **down-payment phrase** — `src/pages/KilleenVaLoan.tsx:484`
  > VA loans already require zero down payment, so standard DPA programs are rarely needed.

### /partners/demo

- **down-payment phrase** — `src/pages/partners/Demo.tsx:225`
  > VA-eligible buyers purchase with 0% down — no PMI ever.
- **specific interest-rate example** — `src/pages/partners/Demo.tsx:330`
  > Rate reduced by 1% in year one.

### /partners/demo (meta description)

- **down-payment phrase** — `src/lib/seoData.ts:184`
  > 0% down, no PMI, 21-day average close.

### /partners/julie-james

- **specific interest-rate example** — `src/pages/partners/JulieJames.tsx:448`
  > Rate reduced by 1% in year one.

### /pcs-to-portfolio

- **down-payment phrase** — `src/pages/PcsToPortfolio.tsx:63`
  > This is what makes large VA loans with zero down possible.
- **down-payment phrase** — `src/pages/PcsToPortfolio.tsx:64`
  > Entitlement is partially used — but what remains may still be enough for a second zero-down purchase at the next station.
- **dollar payment example** — `src/pages/PcsToPortfolio.tsx:69`
  > Down payment: $0
- **down-payment phrase** — `src/pages/PcsToPortfolio.tsx:69`
  > VA loan, zero down.
- **dollar payment example** — `src/pages/PcsToPortfolio.tsx:70`
  > Down payment: $0
- **down-payment phrase** — `src/pages/PcsToPortfolio.tsx:70`
  > Second VA purchase — often zero down again.
- **down-payment phrase** — `src/pages/PcsToPortfolio.tsx:72`
  > 3–5 properties purchased with zero down across multiple duty stations.
- **down-payment phrase** — `src/pages/PcsToPortfolio.tsx:132`
  > You bought with zero down.
- **down-payment phrase** — `src/pages/PcsToPortfolio.tsx:147`
  > In many cases you can purchase again at the next duty station — zero down, active VA loan still on property one.

### /pcs-to-portfolio (meta description)

- **down-payment phrase** — `src/lib/seoData.ts:97`
  > Military wealth-building strategy using VA loans — zero down, multiple properties, one duty station at a time.

### /physician-loan-austin-tx

- **dollar payment example** — `src/pages/PhysicianLoanAustinTx.tsx:47`
  > On a $700K Austin home, conventional PMI would run $300–$500/month.
- **down-payment phrase** — `src/pages/PhysicianLoanAustinTx.tsx:47`
  > Zero — even at 0% down.
- **down-payment phrase, dollar payment example** — `src/pages/PhysicianLoanAustinTx.tsx:48`
  > 0% down up to $1M, 5% down up to $1.5M, 10% down up to $2M — depending on the lender and your profile.
- **monthly-payment phrase, dollar payment example** — `src/pages/PhysicianLoanAustinTx.tsx:55`
  > $400–$600/mo
- **down-payment phrase, dollar payment example** — `src/pages/PhysicianLoanAustinTx.tsx:55`
  > saved by eliminating PMI on a $700K home at 0% down
- **dollar payment example** — `src/pages/PhysicianLoanAustinTx.tsx:128`
  > At these price points, the no-PMI benefit alone saves $400–$600/month compared to a conventional loan at 5% down.
- **down-payment phrase** — `src/pages/PhysicianLoanAustinTx.tsx:163`
  > Most qualify with a signed residency contract, student debt excluded from DTI, and 0% down up to $1M.
- **dollar payment example** — `src/pages/PhysicianLoanAustinTx.tsx:172`
  > At these price points, PMI elimination is worth $400–$600/month.

### /physician-loan-dallas-tx

- **dollar payment example** — `src/pages/PhysicianLoanDallasTx.tsx:41`
  > On a $750K Dallas home, conventional PMI runs $350–$550/month.
- **down-payment phrase** — `src/pages/PhysicianLoanDallasTx.tsx:41`
  > Zero — even at 0% down.
- **down-payment phrase, dollar payment example** — `src/pages/PhysicianLoanDallasTx.tsx:42`
  > 0% down up to $1M, 5% down up to $1.5M, 10% down up to $2M — depending on lender and your file.
- **dollar payment example** — `src/pages/PhysicianLoanDallasTx.tsx:122`
  > At these price points, eliminating PMI saves $350–$550/month compared to conventional financing at 5% down.
- **down-payment phrase** — `src/pages/PhysicianLoanDallasTx.tsx:157`
  > Physician loans for Dallas buyers at this stage allow 0% down up to $1M with student debt excluded from DTI.

### /physician-loan-houston-tx

- **dollar payment example** — `src/pages/PhysicianLoanHoustonTx.tsx:41`
  > On a $650K Houston home, conventional PMI runs $300–$500/month.
- **down-payment phrase** — `src/pages/PhysicianLoanHoustonTx.tsx:41`
  > Zero — even at 0% down.
- **down-payment phrase, dollar payment example** — `src/pages/PhysicianLoanHoustonTx.tsx:42`
  > 0% down up to $1M, 5% down up to $1.5M, 10% down up to $2M — depending on lender and your profile.
- **dollar payment example** — `src/pages/PhysicianLoanHoustonTx.tsx:43`
  > Many TMC-adjacent Houston neighborhoods require flood insurance that adds $150–$400/month to your payment.
- **down-payment phrase, dollar payment example** — `src/pages/PhysicianLoanHoustonTx.tsx:157`
  > Physician mortgage loans in Houston at this stage use your executed offer letter to qualify, exclude student debt from DTI, and close with 0% down up to $1M.
- **dollar payment example** — `src/pages/PhysicianLoanHoustonTx.tsx:175`
  > Flood insurance in Harris County can add $150–$400/month to your real payment — we build that into your budget from day one, not as a closing table surprise.

### /physician-loan-san-antonio-tx

- **dollar payment example** — `src/pages/PhysicianLoanSanAntonioTx.tsx:41`
  > On a $550K San Antonio home, conventional PMI would run $250–$450/month.
- **down-payment phrase** — `src/pages/PhysicianLoanSanAntonioTx.tsx:41`
  > Zero — even at 0% down.
- **down-payment phrase, dollar payment example** — `src/pages/PhysicianLoanSanAntonioTx.tsx:42`
  > 0% down up to $1M, 5% down up to $1.5M, 10% down up to $2M — depending on lender and your profile.
- **dollar payment example** — `src/pages/PhysicianLoanSanAntonioTx.tsx:122`
  > At these price points, eliminating PMI saves $250–$450/month compared to conventional financing at 5% down.
- **down-payment phrase** — `src/pages/PhysicianLoanSanAntonioTx.tsx:166`
  > Physician loans at this stage qualify on your signed residency or attending contract, student debt excluded from DTI, 0% down up to $1M.

### /round-rock-tx-mortgage

- **down-payment phrase** — `src/pages/RoundRockMortgage.tsx:78`
  > Zero down for eligible veterans, active duty, and surviving spouses
- **monthly-payment phrase, dollar payment example** — `src/pages/RoundRockMortgage.tsx:94`
  > On a $390,000 home that adds roughly $568 to $617 per month to your payment.
- **down-payment phrase** — `src/pages/RoundRockMortgage.tsx:109`
  > Zero down, no PMI, and a $833,150 county loan limit covers every Round Rock price point.
- **down-payment phrase** — `src/pages/RoundRockMortgage.tsx:373`
  > The VA Loan Calculator shows your zero-down monthly payment with the VA funding fee built in.

### /san-antonio-tx-mortgage

- **down-payment phrase** — `src/pages/SanAntonioMortgage.tsx:49`
  > Zero down below this — no cap above
- **down-payment phrase** — `src/pages/SanAntonioMortgage.tsx:97`
  > Zero down payment — no exceptions, no minimums
- **monthly-payment phrase, dollar payment example** — `src/pages/SanAntonioMortgage.tsx:145`
  > On a $300,000 home this is $500 to $600 per month in property taxes alone — a number many buyers underestimate when budgeting from the monthly mortgage payment.
- **dollar payment example** — `src/pages/SanAntonioMortgage.tsx:147`
  > An E-6 with dependents at $2,094/month can comfortably support a VA loan in the $260,000 to $310,000 range at current rates.
- **down-payment phrase, dollar payment example** — `src/pages/SanAntonioMortgage.tsx:156`
  > An E-6 with dependents at $2,094/month BAH can comfortably qualify for a VA loan in the $260,000 to $310,000 range at current rates with zero down payment.
- **down-payment phrase** — `src/pages/SanAntonioMortgage.tsx:161`
  > If you're at JBSA for three or more years and your BAH supports a payment, buying beats renting — especially with VA financing at zero down and no PMI.
- **down-payment phrase** — `src/pages/SanAntonioMortgage.tsx:395`
  > The VA Loan Calculator models your zero-down monthly payment with the funding fee built in.

### /temple-tx-mortgage

- **down-payment phrase** — `src/pages/TempleTexasMortgage.tsx:97`
  > Zero down payment for eligible veterans, active duty, and surviving spouses
- **down-payment phrase** — `src/pages/TempleTexasMortgage.tsx:133`
  > Zero down payment for eligible properties
- **monthly-payment phrase, dollar payment example** — `src/pages/TempleTexasMortgage.tsx:146`
  > On a $274,000 Temple home that adds roughly $423 to $480 per month to your payment.
- **down-payment phrase, dollar payment example** — `src/pages/TempleTexasMortgage.tsx:173`
  > The median home price of $274,000 in Temple and $320,000 in Belton means physician loan buyers can often get into a home with zero down payment and no PMI at a payment that's competitive with renting.
- **down-payment phrase** — `src/pages/TempleTexasMortgage.tsx:201`
  > Some addresses in Troy north of Temple and in rural Bell County edges qualify for USDA zero-down financing.
- **down-payment phrase** — `src/pages/TempleTexasMortgage.tsx:332`
  > VA loan: zero down, no PMI, $832,750 limit
- **down-payment phrase** — `src/pages/TempleTexasMortgage.tsx:400`
  > The VA Loan Calculator shows your zero-down payment with the VA funding fee built in.

### /va-loan-calculator-texas (legacy file; redirects to /calculators/texas-mortgage-payment)

- **down-payment phrase, dollar payment example** — `src/pages/VaLoanCalculatorTexas.tsx:21`
  > Two reasons: zero down payment means you're financing the full purchase price but avoiding PMI, which on a conventional loan runs $100–$200/month.

### /va-loan-faq-texas

- **down-payment phrase, dollar payment example** — `src/pages/VaLoanFaqTexas.tsx:68`
  > If you have reduced entitlement (because of a prior VA loan still open), the standard 2025 conforming limit is $806,500 in most Texas counties, which caps the zero-down portion of a second-tier loan.
- **down-payment phrase** — `src/pages/VaLoanFaqTexas.tsx:89`
  > This is one of the strongest wealth-building plays in the VA toolkit: zero down on a fourplex, rent the other three units, and let tenants pay the mortgage.

### /va-loan-texas

- **down-payment phrase** — `src/pages/VALoanTexas.tsx:371`
  > Zero down is only the headline.

### LoanPrograms.tsx (not routed; /loan-programs redirects to /buy)

- **down-payment phrase** — `src/pages/LoanPrograms.tsx:26`
  > 0% down payment
- **monthly-payment phrase** — `src/pages/LoanPrograms.tsx:29`
  > This alone saves hundreds per month vs. FHA
- **down-payment phrase** — `src/pages/LoanPrograms.tsx:59`
  > Zero down for eligible areas — and more of Texas qualifies than most people think.
- **down-payment phrase** — `src/pages/LoanPrograms.tsx:61`
  > 0% down payment
- **down-payment phrase** — `src/pages/LoanPrograms.tsx:69`
  > Buyers in rural or suburban Texas who meet income limits and want 0% down without VA eligibility.
- **down-payment phrase** — `src/pages/LoanPrograms.tsx:78`
  > As low as 3% down
- **down-payment phrase** — `src/pages/LoanPrograms.tsx:80`
  > As low as 3% with HomeReady or Home Possible programs (income limits apply).
- **down-payment phrase** — `src/pages/LoanPrograms.tsx:114`
  > As low as 0–5% depending on loan amount and lender program.

## Approval boundary

No replacement wording has been applied to any item in this report. Approval is required before editing these matches.
