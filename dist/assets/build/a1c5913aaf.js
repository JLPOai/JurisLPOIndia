
(function(){
'use strict';
var U = function(id,w){return 'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w='+(w||900)+'&q=70';};
function img(id,alt,w,mark,extra){
  return '<div class="media '+(extra||'')+'" data-mark="'+(mark||'§')+'"><img src="'+U(id,w)+'" alt="'+alt+'" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"></div>';
}
var IMG = {
  justice:'1589829545856-d10d557cf95f',
  books:'1505664194779-8beaceb93744',
  signing:'1450101499163-c8848c66ca85',
  handshake:'1521791055366-0d553872125f',
  meeting:'1556761175-5973dc0f32e7',
  tower:'1486406146926-c627a92ad1ab',
  office:'1497366216548-37526070297c',
  finance:'1554224155-6726b3ff858f',
  stocks:'1611974789855-9c2a0a7236a3',
  startup:'1553877522-43269d4ea984',
  team:'1522071820081-009f0129c71c',
  desk:'1454165804606-c3d57bc86b40'
};

var SITE='https://jurisconsultants.in';
var PAY = {"AREAS": [{"slug": "corporate-transaction-advisory", "n": "01", "cat": "corporate", "mark": "I", "title": "Corporate Transaction & Advisory", "imgk": "handshake", "short": "Corporate transaction advice for joint ventures, share deals and cross-border investment into and out of India.", "intro": "Corporate transaction advisory covers how a deal is structured, documented and closed so that it works legally, commercially and for tax. Our corporate lawyers in New Delhi advise Indian promoters, private equity investors and US and other foreign companies on joint ventures, share purchase agreements, inbound FDI and outbound investment. Each transaction is reviewed against the Companies Act, 2013, FEMA, 1999 and the Competition Act, 2002 before documents are signed. Lawyers, chartered accountants and company secretaries work on one file, from term sheet and due diligence to closing filings with the MCA and the RBI.", "offer": ["Inbound & Outbound Investment Structuring (FDI / ODI)", "Financial & Corporate Restructuring and Takeovers", "Joint Ventures & Foreign Collaborations", "Transaction Documentation, Drafting & Negotiation", "FEMA & RBI Approvals for Cross-Border Deals", "Supply & Distribution Agreements", "Trade Arrangements & Technology Transfer", "Mortgage & Lease Deeds", "Assignment & Licence Agreements", "Franchising Agreements", "Services, Management & Operating Agreements", "Manufacturing & Supply Agreements", "Sale, Purchase, Lease & Hire of Assets", "Loan & Facility Agreements", "Software Licensing Agreements"], "laws": ["Companies Act, 2013", "FEMA, 1999", "Competition Act, 2002", "Indian Contract Act, 1872"], "faq": [["What is inbound and outbound structuring?", "Inbound structuring is how a foreign company sets up or invests in India, through a subsidiary, joint venture, branch or asset purchase. Outbound structuring is how an Indian company invests, acquires or sets up operations abroad, for example in the US or Singapore. We check tax treaties, FEMA and RBI rules and repatriation routes before recommending a structure."], ["Do you draft cross-border joint venture agreements?", "Yes. We draft and negotiate joint venture and shareholders’ agreements for Indian and foreign partners, covering governance, exit rights, deadlock resolution and IP ownership, in line with India’s FDI policy and any sector approvals."], ["How long does a typical restructuring take?", "A straightforward internal restructuring in India is usually documented and filed within 6 to 10 weeks of instructions being final. Restructurings that need NCLT, RBI or CCI approval take longer, and we give you a timeline for each approval at the start."]], "personas": ["Foreign & US Companies Entering India", "Promoters & Family Businesses", "Private Equity & Investors", "Manufacturing & Distribution Groups"], "mt": "Corporate Transaction Advisory Services India | Juris Consultants", "md": "Corporate transaction lawyers in New Delhi for joint ventures, share purchases and FDI into India for Indian and US companies, from term sheet to closing.", "h1": "Corporate Transaction & Advisory Services in India", "prod": "corporate-transaction-advisory", "kw": "corporate transaction lawyers in india", "expert": "shashank", "related": ["investor-funding-advisory", "legal-documentation"], "cta": "Book a Corporate Advisory Consultation", "group": "Corporate & Legal Advisory"}, {"slug": "company-law-secretarial-compliances", "n": "02", "cat": "corporate", "mark": "II", "title": "Company Law & Secretarial Compliances", "imgk": "desk", "short": "Company law and secretarial compliance: incorporation, ROC filings and board governance under the Companies Act.", "intro": "Company law and secretarial compliance means keeping a company's incorporation, board decisions and annual ROC filings in line with the Companies Act, 2013 and the Secretarial Standards. Our company secretaries and corporate lawyers in New Delhi handle private and public company incorporation, LLP and Section 8 registration, conversions, and the registration of foreign companies with a place of business in India. We file AOC-4, MGT-7, DIR-3 KYC and event-based forms on the MCA portal, maintain statutory registers and minutes, and represent companies before the ROC, Regional Director and NCLT. Indian subsidiaries of US and other foreign groups use us as their outsourced company secretarial team. Our company secretarial services in India cover incorporation, board and general meetings, statutory registers, annual ROC filings and secretarial audit, for Indian companies and for foreign-owned subsidiaries, including those of US parent companies.", "offer": ["Advice on Company Law & Allied Corporate Laws", "Private & Public Company Incorporation", "Conversion of Private to Public Company & Vice Versa", "Section 8 Companies, Trusts, Societies & NGOs", "LLP & Partnership Firm Registration", "Foreign Company Registration (Place of Business in India)", "Petitions & Approvals before the NCLT, Regional Director & ROC", "Annual ROC Filings: AOC-4, MGT-7 & DIR-3 KYC", "Secretarial Compliance & Secretarial Audit under the Companies Act, 2013"], "laws": ["Companies Act, 2013", "LLP Act, 2008", "MCA21 V3 filings", "Secretarial Standards (SS-1, SS-2)"], "faq": [["What is the difference between a private and public company for compliance purposes?", "A public company has heavier compliance under the Companies Act, 2013, including independent directors, wider disclosures and stricter related-party rules. A private company enjoys several exemptions. We advise which structure suits your fundraising and governance plans before incorporation."], ["Can a foreign company register a place of business in India without incorporating a subsidiary?", "Yes. A foreign company can open a branch, liaison or project office in India under FEMA rules, with RBI approval through an authorised dealer bank. Each route allows different activities, and we match the route to what you plan to do in India."], ["What ongoing secretarial compliances does a private company need each year?", "Every private company in India must hold board meetings and an AGM, keep statutory registers, file Form AOC-4 and Form MGT-7 or MGT-7A with the ROC, and complete DIR-3 KYC for each director. Changes in directors, charges or share capital need event-based filings. We run all of this on one annual compliance calendar."]], "personas": ["Startups & First-Time Founders", "Foreign Companies Entering India", "NGOs, Trusts & Societies", "Established Private & Public Companies"], "mt": "Company Law & ROC Compliance Services India | Juris Consultants", "md": "Company law and secretarial compliance in India: incorporation, ROC and MCA filings, board meetings and registers for Indian firms and foreign subsidiaries.", "h1": "Company Law & Secretarial Compliance Services in India", "prod": "company-law-secretarial-compliance", "kw": "company secretarial services in india", "expert": "ritu", "related": ["startup-compliance", "startup-incorporation"], "cta": "Get Your Compliance Checklist", "group": "Corporate & Legal Advisory"}, {"slug": "litigation-dispute-resolution", "n": "03", "cat": "disputes", "mark": "III", "title": "Litigation & Dispute Resolution", "imgk": "books", "short": "Commercial litigation and arbitration before Indian courts, the NCLT and arbitral tribunals.", "intro": "Commercial litigation and dispute resolution in India covers court cases, tribunal proceedings and arbitration arising from business relationships. Our litigation lawyers in New Delhi represent companies before the Supreme Court, the Delhi High Court and other High Courts, commercial courts, the NCLT and NCLAT, and in domestic and international arbitration. We handle contract and recovery claims, shareholder and partnership disputes, employment, franchise, construction and real estate disputes, and the enforcement of foreign arbitral awards under the Arbitration and Conciliation Act, 1996. For US and other foreign clients, we coordinate with their home counsel and report in plain terms on risk, cost and timelines.", "offer": ["Commercial Suits under the Commercial Courts Act", "Debt Recovery & Money Suits", "Employment & Labour Disputes", "Partnership & Shareholder Disputes", "Contract Disputes & Breach of Contract", "Construction & Infrastructure Disputes", "Franchise & Distribution Disputes", "Real Estate & RERA Disputes", "IP & Patent Infringement Litigation", "Non-Compete & Trade Secret Disputes", "Section 9 & Section 11 Arbitration Petitions", "Domestic & International Arbitration", "Enforcement of Domestic & Foreign Arbitral Awards"], "laws": ["Arbitration and Conciliation Act, 1996", "Commercial Courts Act, 2015", "Companies Act, 2013", "Code of Civil Procedure, 1908"], "faq": [["Do you represent clients in both litigation and arbitration?", "Yes. We represent businesses in commercial litigation before Indian courts and tribunals and in arbitration, from arbitration petitions and interim relief to the hearing and enforcement of the award."], ["Can a foreign arbitral award be enforced in India?", "Yes. An award made in a country that India has notified as a reciprocating New York Convention territory, such as the US, UK or Singapore, can be enforced in India as a decree of court. The grounds for challenge are narrow, and we file the enforcement petition and handle any resistance to it."], ["How do you approach shareholder and partnership disputes?", "We start with the shareholders’ agreement, partnership deed or LLP agreement and its exit, valuation and deadlock clauses. Then we choose between a negotiated exit, an oppression and mismanagement petition before the NCLT, or arbitration, depending on which gets you the best result fastest."]], "personas": ["Corporates in Commercial Disputes", "Financial Institutions & Lenders", "Real Estate Developers & Buyers", "Employers Facing Labour Claims"], "mt": "Corporate Litigation & Dispute Resolution Lawyers | Juris Consultants", "md": "Commercial litigation and arbitration lawyers in New Delhi for contract, recovery and shareholder disputes before Indian courts, NCLT and arbitral tribunals.", "h1": "Litigation & Dispute Resolution Lawyers in India", "prod": "litigation-dispute-resolution", "kw": "commercial litigation lawyers in delhi", "expert": "litigation", "related": ["tax-litigation-support"], "cta": "Discuss Your Case Confidentially", "group": "Corporate & Legal Advisory"}, {"slug": "mergers-acquisitions", "n": "04", "cat": "corporate", "mark": "IV", "title": "Mergers & Acquisitions", "imgk": "stocks", "short": "Mergers and acquisitions advice in India from due diligence and deal structuring to closing and integration.", "intro": "Mergers and acquisitions advisory in India covers every step of buying, selling or combining a business: due diligence, structuring, valuation support, documentation, approvals and integration. Our M&A lawyers and chartered accountants in New Delhi act for Indian promoters, private equity funds and US and other foreign acquirers on share and asset purchases and schemes of amalgamation. We run NCLT schemes under Sections 230 to 232 of the Companies Act, 2013, or the fast-track route under Section 233 where it applies, and advise on CCI merger control, SEBI takeover rules for listed targets and FEMA pricing for cross-border deals. One team handles the legal, tax and regulatory sides of the deal.", "offer": ["Legal & Financial Due Diligence", "Deal Structuring & Valuation Support", "Share Purchase & Asset Purchase Agreements", "Scheme of Arrangement / Amalgamation", "Regulatory & Competition (CCI) Clearances", "Post-Merger Integration Advisory"], "laws": ["Companies Act, 2013 (Sections 230–232)", "SEBI (ICDR) Regulations", "SEBI (SAST) Regulations", "Competition Act, 2002"], "faq": [["What does legal due diligence typically cover?", "Legal due diligence in an Indian M&A deal covers corporate records, material contracts, litigation, regulatory licences, IP ownership, employment and tax compliance. Each issue is rated by risk, with a practical fix proposed before signing."], ["When is a scheme of arrangement needed instead of a straight share purchase?", "A scheme of arrangement under the Companies Act, 2013 is needed for mergers, demergers and capital restructuring that require NCLT approval, especially where several classes of shareholders or creditors are affected or assets and liabilities must transfer by law. A simple acquisition of shares usually needs only a share purchase agreement."], ["Do all acquisitions in India need CCI approval?", "No. CCI approval is needed only where the parties cross the asset or turnover thresholds under the Competition Act, 2002, or where the deal value exceeds ₹2,000 crore and the target has substantial business operations in India. We run this test early so it does not become a late closing condition."]], "personas": ["Acquirers & Strategic Investors", "Promoters Exploring an Exit", "Private Equity & Venture Funds", "Target Companies Under Diligence"], "mt": "M&A and Securities Market Advisory India | Juris Consultants", "md": "M&A lawyers in India for due diligence, share and asset purchases, NCLT mergers, CCI and FEMA approvals, acting for Indian and US buyers and investors.", "h1": "Mergers & Acquisitions and Securities Advisory in India", "prod": "ma-securities-advisory", "kw": "mergers and acquisitions lawyers in india", "expert": "ritu", "related": ["investor-funding-advisory", "legal-documentation"], "cta": "Schedule an M&A Advisory Call", "group": "Corporate & Legal Advisory"}, {"slug": "contracts-drafting-negotiation", "n": "05", "cat": "corporate", "mark": "V", "title": "Contracts Drafting & Negotiation", "imgk": "signing", "short": "Contract drafting, review and negotiation for commercial agreements that hold up if a dispute arises.", "intro": "Contract drafting and negotiation is about allocating risk clearly before a dispute arises, not just producing a document that reads well. Our contract lawyers in New Delhi draft and review commercial agreements, NDAs, vendor and client contracts, service level agreements, distribution, licensing and franchise agreements for Indian businesses and for US and other foreign companies contracting in India. Each contract is checked against the Indian Contract Act, 1872, the Specific Relief Act, 1963 and the stamp duty rules of the relevant state, with clear clauses on liability, indemnity, termination, governing law and dispute resolution. We also negotiate directly with the other side when you need it.", "offer": ["Commercial Contract Drafting", "Vendor & Client Agreements", "Non-Disclosure Agreements (NDAs)", "Service Level Agreements (SLAs)", "Franchise, Distribution & Licensing Agreements", "Cross-Border Contracts with US & Foreign Counterparties", "Indemnity, Liability & Risk-Allocation Clauses", "Contract Negotiation Support", "Contract Review & Lifecycle Management"], "laws": ["Indian Contract Act, 1872", "Specific Relief Act, 1963", "Information Technology Act, 2000", "Indian Stamp Act, 1899 & State Stamp Acts"], "faq": [["Can you review a contract that was drafted by the other party?", "Yes. We review contracts drafted by the other side for one-sided indemnity, liability, termination and jurisdiction clauses, and send you clear redlines before you sign."], ["Do you build contract templates for recurring use?", "Yes. We build a template library of NDAs, vendor agreements, service agreements and SLAs for businesses that sign the same contracts often, with guidance notes showing your team which clauses are negotiable under Indian law."], ["How do you handle multi-jurisdiction contracts?", "For contracts between Indian and foreign parties, we align the governing law, the seat of arbitration and enforceability in each country involved. Our Singapore, US and Ireland offices help where a counterparty is based there."]], "personas": ["Startups Formalising Vendor Relationships", "Corporates Standardising Contract Templates", "Businesses Entering New Partnerships", "Procurement & Legal Teams"], "mt": "Contract Drafting & Negotiation Services India | Juris Consultants", "md": "Contract drafting lawyers in New Delhi for commercial agreements, NDAs, SLAs, distribution and licensing contracts for Indian and US businesses in India.", "h1": "Contract Drafting & Negotiation Services in India", "prod": "contract-drafting-negotiation", "kw": "contract drafting lawyers in india", "expert": "contract", "related": ["legal-documentation", "founder-agreements"], "cta": "Request a Contract Review", "group": "Corporate & Legal Advisory"}, {"slug": "taxation-compliance-advisory", "n": "06", "cat": "tax", "mark": "VI", "title": "Taxation Compliance & Advisory", "imgk": "meeting", "short": "Tax compliance and advisory in India for income tax, GST, TDS, transfer pricing and cross-border tax.", "intro": "Tax compliance and advisory in India covers filing returns correctly, planning tax positions before a transaction and defending them in assessment. Our chartered accountants and tax lawyers in New Delhi advise companies, start-ups, NRIs and US and other foreign businesses with Indian operations on income tax, corporate tax, GST, TDS, transfer pricing and treaty benefits under the Double Taxation Avoidance Agreements. We prepare for the move from the Income-tax Act, 1961 to the Income-tax Act, 2025 from April 2026 and handle notices, assessments and appeals up to the ITAT and the GST Appellate Tribunal. Compliance and litigation stay with the same team, so positions taken in a return are ones we can defend.", "offer": ["Direct Tax Advisory & Compliance", "GST Advisory & Compliance", "International Tax & DTAA Structuring", "Transfer Pricing Documentation & Advisory", "TDS & Withholding Tax Compliance", "Tax Assessment, Appeals & Litigation Support", "Transition to the Income-tax Act, 2025"], "laws": ["Income-tax Act, 1961 / Income-tax Act, 2025", "CGST Act, 2017", "Black Money Act, 2015", "Double Taxation Avoidance Agreements"], "faq": [["Do you represent clients in tax assessment proceedings?", "Yes. We reply to income tax and GST notices, represent you before assessing officers and appellate authorities in India, and work with senior counsel for the High Court and Supreme Court where needed."], ["How do you approach international tax structuring?", "We review the tax treaty between India and the other country, permanent establishment risk and withholding tax before recommending a holding or operating structure. For US and other foreign groups, we coordinate with advisers in the other country through our overseas offices."], ["Can you help with GST advisory for a new business line?", "Yes. Before you launch a new product or service in India, we review its GST classification and rate, input tax credit eligibility and place of supply, so the pricing and invoices are right from day one."]], "personas": ["Cross-Border Businesses & US Subsidiaries", "Start-ups & Growing Companies", "NRIs with Indian Income", "Promoters Planning Restructuring"], "mt": "Tax Compliance & Advisory Services India | Juris Consultants", "md": "Tax consultants in New Delhi for income tax, GST, TDS, transfer pricing and international tax for Indian companies, NRIs and US firms with India operations.", "h1": "Taxation Compliance & Advisory Services in India", "prod": "taxation-compliance-advisory", "kw": "tax consultants in delhi", "expert": "indirect", "related": [], "cta": "Talk to a Tax Expert Today", "group": "Taxation Compliance & Advisory"}, {"slug": "accounting-auditing-assurance", "n": "07", "cat": "tax", "mark": "VII", "title": "Accounting, Auditing & Assurance", "imgk": "finance", "short": "Statutory audit, internal audit, accounting and forensic reviews by chartered accountants in India.", "intro": "Accounting, auditing and assurance services give owners, boards and investors financial statements they can rely on. Our chartered accountants in New Delhi carry out statutory audits under Section 143 of the Companies Act, 2013, tax audits under Section 44AB, internal audits and management assurance reviews, following ICAI auditing standards and Ind AS or Indian accounting standards. We also run book-keeping and accounts finalisation for Indian subsidiaries of US and other foreign groups, including group reporting packs, and forensic accounting when fraud or a dispute is suspected. Where a forensic finding may lead to litigation, our lawyers work on the same file from the start.", "offer": ["Statutory Audit under the Companies Act", "Tax Audit under Section 44AB", "Internal Audit & Internal Financial Controls", "Forensic Accounting & Fraud Investigation", "Ind AS / AS Financial Reporting & CARO 2020", "Book-Keeping & Accounts Finalisation", "Management Assurance Reviews", "Group Reporting for Indian Subsidiaries of Foreign Companies"], "laws": ["Companies Act, 2013 (Sections 139–148)", "Ind AS / AS and CARO 2020", "Tax audit (Section 44AB)", "Standards on Auditing (ICAI)"], "faq": [["When is forensic accounting typically required?", "Forensic accounting is needed when fraud is suspected, in shareholder disputes, or when financial records must be rebuilt and independently verified for litigation or a regulator in India."], ["Do you support fundraising-related financial diligence?", "Yes. We prepare and finalise your accounts and compliance reports so your financial records stand up to investor due diligence before a funding round."], ["Can this practice work alongside your litigation team on a fraud matter?", "Yes. Our forensic accounting findings are often used as evidence in our litigation and arbitration matters, with the accountants and lawyers working on the same file."]], "personas": ["Private & Public Companies", "Boards Requiring Independent Assurance", "Businesses Under Regulatory Review", "Startups Preparing for Fundraising"], "mt": "Statutory Audit & Accounting Services India | Juris Consultants", "md": "Chartered accountants in New Delhi for statutory audit, tax audit, internal audit, accounting and forensic reviews for Indian companies and US subsidiaries.", "h1": "Accounting, Auditing & Assurance Services in India", "prod": "accounting-auditing-assurance", "kw": "audit firm in delhi", "expert": "ca", "related": ["corporate-tax", "tds-compliance"], "cta": "Talk to Our Audit Team", "group": "Corporate & Legal Advisory"}, {"slug": "ipr-startup-advisory", "n": "08", "cat": "ip", "mark": "VIII", "title": "IPR Law & Start-up Advisory", "imgk": "startup", "short": "IP and start-up legal advice: trademarks, patents, copyright, incorporation, ESOPs and funding documents.", "intro": "IPR and start-up advisory brings together the two things early-stage companies need most: protection for their brand and technology, and a legal structure investors will accept. Our IP and start-up lawyers in New Delhi file and prosecute trademarks, patents, copyrights and designs under the Trade Marks Act, 1999, the Patents Act, 1970, the Copyright Act, 1957 and the Designs Act, 2000. We also incorporate start-ups, draft founders' agreements and ESOP plans, review term sheets and investor documents, and support DPIIT recognition. Indian founders, US-based founders building in India and foreign brands entering the Indian market use one team for IP and corporate work. We act as start-up lawyers in India for founders from incorporation to Series A, and for US-based founders building teams in India.", "offer": ["Trademark Registration & Brand Protection", "Patent Filing & Prosecution", "Copyright & Design Registration", "Start-up Incorporation & Structuring", "DPIIT Recognition & Start-up India Benefits", "ESOP Plan Design & Structuring", "Term Sheet & Investor Documentation Review", "Founders’ Agreements"], "laws": ["Trade Marks Act, 1999", "Patents Act, 1970", "Copyright Act, 1957", "Designs Act, 2000"], "faq": [["How early should a startup register its trademark?", "A start-up should file its trademark application in India as soon as the brand name and logo are final, ideally before launch or any marketing spend. Filing early secures priority and avoids an expensive rebrand later."], ["Do you draft founders' agreements and ESOP policies?", "Yes. We draft founders’ agreements with vesting, cliff, exit and IP assignment clauses, and ESOP plans structured around your cap table and fundraising plans under Indian company law."], ["Can you review a term sheet before a startup signs it?", "Yes. We review term sheets from Indian and US investors and flag liquidation preference, anti-dilution, board control and information rights clauses that have long-term effects beyond the current round."]], "personas": ["Founders & Early-Stage Startups", "Product & Technology Companies", "Investors Reviewing Portfolio Companies", "Creative & Media Businesses"], "mt": "IPR & Start-up Advisory Services India | Juris Consultants", "md": "IP and start-up lawyers in New Delhi for trademark, patent and copyright filing, incorporation, ESOPs and funding documents for Indian and US-based founders.", "h1": "IPR Law & Start-up Advisory Services in India", "prod": "ipr-startup-advisory", "kw": "startup lawyers in india", "expert": "litigation", "related": [], "cta": "Get Your Free IP / Start-up Consultation", "group": "IPR Law & Start-up Advisory"}, {"slug": "insolvency-resolution-services", "n": "09", "cat": "disputes", "mark": "IX", "title": "Insolvency Resolution Services", "imgk": "justice", "short": "Insolvency and IBC advice for creditors, debtors and resolution applicants before the NCLT.", "intro": "Insolvency resolution under the Insolvency and Bankruptcy Code, 2016 lets creditors recover dues and lets viable companies be revived through a time-bound process before the NCLT. Our insolvency lawyers in New Delhi file and defend Section 7, 9 and 10 applications, support the corporate insolvency resolution process, represent creditors before the Committee of Creditors, and file and verify claims. We draft and evaluate resolution plans, advise on Section 29A eligibility, handle pre-packaged insolvency for MSMEs, and run liquidation and voluntary liquidation. Foreign creditors, including US suppliers and lenders, use us to enforce claims against Indian debtors through the NCLT and NCLAT.", "offer": ["Section 7 / 9 / 10 Applications Before NCLT", "Corporate Insolvency Resolution Process (CIRP) Support", "Representation Before the Committee of Creditors", "Claim Filing, Verification & Objections", "Resolution Plan Drafting & Evaluation", "Section 29A Eligibility Analysis", "Pre-Packaged Insolvency Resolution (MSME)", "Liquidation & Voluntary Liquidation", "Personal & Corporate Guarantor Insolvency", "Avoidance, Preferential & Fraudulent Transaction Applications", "Appeals Before NCLAT & Higher Forums", "Out-of-Court Debt Restructuring & Settlements"], "laws": ["Insolvency and Bankruptcy Code, 2016", "IBBI (CIRP) Regulations, 2016", "Companies Act, 2013", "Negotiable Instruments Act, 1881"], "faq": [["What is the difference between a financial creditor and an operational creditor application?", "A financial creditor, such as a lender, files under Section 7 of the IBC for a debt given against the time value of money. An operational creditor, such as a supplier, files under Section 9, must first serve a demand notice, and fails if there is a genuine pre-existing dispute. We confirm your category before filing because the strategy differs."], ["Is there a minimum default amount before insolvency proceedings can be initiated?", "Yes. A corporate insolvency application under the IBC can be filed only for a default of ₹1 crore or more. For smaller defaults, we recover the money through a commercial suit, summary suit or arbitration instead."], ["Can a promoter of the defaulting company submit a resolution plan?", "Only if the promoter is not barred under Section 29A of the IBC, which excludes wilful defaulters, promoters of accounts that have been non-performing for over a year, and connected persons. MSME promoters get some relaxation. We check eligibility before a plan is prepared."], ["How long does a corporate insolvency resolution process usually take?", "The IBC requires the process to be completed within 180 days, extendable by 90 days, with an outer limit of 330 days including litigation. In practice, many cases take longer because of admission delays and challenges, so we give you a realistic timeline at the start."]], "personas": ["Banks, NBFCs & Financial Creditors", "Operational Creditors & Vendors", "Distressed Companies & Promoters", "Resolution Applicants & Distressed-Asset Investors"], "mt": "Insolvency & IBC Lawyers India, NCLT | Juris Consultants", "md": "IBC and insolvency lawyers in New Delhi for Section 7 and 9 NCLT applications, CIRP, resolution plans and liquidation for Indian and foreign creditors.", "h1": "Insolvency Resolution Services (IBC) in India", "prod": "insolvency-resolution-services", "kw": "insolvency lawyers in india", "expert": "shashank", "related": ["tax-litigation-support"], "cta": "Discuss an Insolvency Matter", "group": "Corporate & Legal Advisory"}, {"slug": "global-business-setup", "n": "10", "cat": "corporate", "mark": "X", "title": "Global Business Setup", "imgk": "tower", "short": "Global business setup for Indian companies expanding to the USA, Singapore, Ireland and the UAE.", "intro": "Global business setup is how an Indian company or founder chooses, incorporates and runs an entity abroad without breaching Indian rules on overseas investment. We help Indian businesses expand to the USA, Singapore, Ireland and the UAE, with teams in Houston, New York, Singapore and Dublin. We compare jurisdictions and holding structures, incorporate companies such as a Delaware C-corporation or a Singapore private limited, and support corporate bank accounts and resident directors. In India, we handle ODI filings under the FEMA (Overseas Investment) Rules, 2022, LRS remittances, annual performance reports, transfer pricing and intercompany agreements, so the overseas structure stays compliant on both sides. For founders setting up a company in the USA from India, we compare a Delaware C-corporation with an LLC, arrange the EIN and US bank account, and report the investment in India under the ODI rules.", "offer": ["Jurisdiction Selection & Structure Design", "Company Incorporation in the USA (Delaware), Singapore, Ireland & UAE", "Holding Company & IP Holding Structures", "ODI, LRS & FEMA Compliance for Outbound Investment", "Corporate Bank Account Opening Support", "Registered Office, Resident & Nominee Director Coordination", "Economic Substance & Tax Residency (POEM) Advisory", "Transfer Pricing & Intercompany Agreements", "Cross-Border Employment, Payroll & Secondment Structuring", "Ongoing Overseas Statutory & Annual Compliance", "Profit Repatriation, Dividend & Exit Planning", "Group Restructuring & Redomiciliation"], "laws": ["FEMA (Overseas Investment) Rules, 2022", "Companies Act, 2013", "Income-tax transfer pricing rules", "Local company law (US, SG, IE, UAE)"], "faq": [["How do you decide which jurisdiction is right for our overseas entity?", "We start with why you need the entity, such as US sales, holding IP, raising funds or manufacturing. Then we compare the US, Singapore, Ireland, the UAE and other options on tax treaty position, permanent establishment risk, substance rules, banking and annual compliance cost."], ["What Indian compliance applies when we invest in a foreign entity?", "An Indian company investing abroad must follow the FEMA (Overseas Investment) Rules, 2022, report the investment to the RBI through its authorised dealer bank in Form ODI, and file an Annual Performance Report each year. Resident individuals invest under the Liberalised Remittance Scheme, with its own limits. We handle these filings alongside the overseas incorporation."], ["Do you handle ongoing compliance abroad, or only the incorporation?", "Both. We handle incorporation and the annual returns, accounts, director filings and tax registrations that follow each year, run on one group-wide calendar through our overseas offices and associate network."], ["Can you restructure a group that has already set up entities overseas?", "Yes. We review existing overseas structures for redundant holding companies, IP in the wrong entity and substance gaps, then give you a restructuring plan with the tax and regulatory cost of each step before anything is done."]], "personas": ["Indian Companies Expanding Overseas", "SaaS, IT & Technology Exporters", "Family Offices, HNIs & Promoter Groups", "Groups Restructuring Global Holdings"], "mt": "Overseas Company Setup for Indian Businesses | Juris Consultants", "md": "Global business setup for Indian companies in the USA, Singapore, Ireland and UAE: incorporation, ODI and FEMA compliance, banking and transfer pricing.", "h1": "Global Business Setup — Singapore, USA, Ireland & UAE", "prod": "global-business-setup", "kw": "setting up a company in the usa from india", "expert": "ritu", "related": ["international-taxation", "tax-advisory"], "cta": "Plan Your Overseas Structure", "group": "Cross-Border & Regulated Sectors"}, {"slug": "risk-assurance-due-diligence", "n": "11", "cat": "corporate", "mark": "XI", "title": "Risk, Assurance & Due Diligence", "imgk": "office", "short": "Legal, financial and regulatory due diligence in India before you invest, lend or sign.", "intro": "Due diligence in India is an independent review of a company, counterparty or asset before you commit capital, credit or a signature. Our lawyers and chartered accountants in New Delhi carry out legal, financial, tax and regulatory due diligence, red-flag reviews, vendor and third-party risk assessments, and litigation, charge and encumbrance searches. For US and other foreign investors, we run anti-bribery and anti-corruption reviews that account for the Prevention of Corruption Act, 1988 together with the US FCPA, and check FEMA, licensing and data protection compliance. Findings are reported by risk level, and our forensic work is prepared so it can support litigation if needed.", "offer": ["Legal Due Diligence", "Financial & Tax Due Diligence", "Regulatory, Licensing & Compliance Audit", "Vendor & Third-Party Risk Assessment", "Anti-Bribery & Anti-Corruption (ABAC) Reviews", "Forensic Investigation & Fraud Risk Review", "Internal Control & Process Assurance", "Litigation, Charge & Encumbrance Search Reports", "Title & Property Diligence", "Red-Flag & Deal-Breaker Reporting", "Warranty, Indemnity & Disclosure Schedule Support", "Post-Investment & Portfolio Monitoring"], "laws": ["Companies Act, 2013", "Prevention of Corruption Act, 1988", "FEMA, 1999", "DPDP Act, 2023"], "faq": [["What is the difference between a red-flag review and full due diligence?", "A red-flag review is a quick, targeted check for issues serious enough to stop or reprice a deal, such as large litigation, defective title, missing licences or ownership disputes. Full due diligence covers all records, with findings quantified and disclosure schedules prepared. Many clients start with a red-flag review and move to full scope once the deal clears it."], ["How long does a due diligence exercise take?", "For a mid-sized Indian private company with organised records, a red-flag review usually takes one to two weeks and full legal due diligence three to five weeks from data room access. The main variable is how fast the target answers information requests."], ["Do you run vendor and third-party risk reviews for multinational clients?", "Yes. We screen Indian vendors and partners for US and other multinational clients against anti-bribery laws such as the FCPA and India’s Prevention of Corruption Act, sanctions lists and beneficial ownership, and report in the format their global compliance team uses."], ["Can your forensic findings be used in litigation later?", "Yes, if the review is scoped correctly from the start. We preserve the chain of custody, document the method and work with our litigation team so the report can support a civil claim, a regulatory complaint or a criminal complaint in India."]], "personas": ["Investors, Funds & Strategic Acquirers", "Banks, NBFCs & Lenders", "Boards & Audit Committees", "Corporates Onboarding Vendors or Partners"], "mt": "Legal & Financial Due Diligence Services India | Juris Consultants", "md": "Due diligence in India for investors and lenders: legal, financial, tax, regulatory and anti-bribery reviews for Indian and US companies before a deal.", "h1": "Risk, Assurance & Legal Due Diligence Services in India", "prod": "risk-assurance-due-diligence", "kw": "due diligence services in india", "expert": "shashank", "related": ["investor-funding-advisory", "legal-documentation"], "cta": "Request a Diligence Scope Call", "group": "Corporate & Legal Advisory"}, {"slug": "india-entry-services-business-setup", "n": "12", "cat": "corporate", "mark": "XII", "title": "India Entry Services & Business Setup", "imgk": "team", "short": "India entry and business setup for foreign and US companies, from FDI route and entity choice to compliance.", "intro": "India entry and business setup means choosing the right entry route, incorporating the entity and making it compliant from day one. We help US and other foreign companies decide between a wholly owned subsidiary, joint venture, branch, liaison or project office, and check whether their sector is under the automatic FDI route or needs government approval, including Press Note 3 for investors from land-border countries. We then incorporate the Indian company, file FC-GPR and other RBI reports under FEMA, obtain PAN, TAN, GST, IEC, PF and ESI registrations, and set up employment contracts and payroll. Our Houston and New York teams work with US clients in their time zone.", "offer": ["India Entry Strategy & Structure Comparison Note", "FDI Route Assessment — Automatic vs Government Approval", "Wholly-Owned Subsidiary & Joint Venture Setup", "Branch, Liaison & Project Office Registration", "FEMA & RBI Reporting (FC-GPR, FC-TRS, FLA & Annual Filings)", "Statutory Registrations — PAN, TAN, GST, IEC, PF & ESI", "Sectoral, State & Municipal Licensing", "Employment Contracts, Payroll & HR Compliance", "Virtual CFO, Book-Keeping & Accounts Finalisation", "Transfer Pricing & Related-Party Documentation", "Ongoing Corporate Secretarial Compliance", "Profit Repatriation, Wind-Down & Exit Support"], "laws": ["FEMA (Non-Debt Instruments) Rules, 2019", "Consolidated FDI Policy", "Companies Act, 2013", "Press Note 3 (2020)"], "faq": [["Should we set up a subsidiary or start with a liaison office?", "Start with a subsidiary if you expect revenue in India within the first year. A liaison office cannot earn income and is limited to representation and market research, while a wholly owned subsidiary can sign contracts, invoice and hire freely. Converting later usually costs more than starting with a subsidiary."], ["Is 100% foreign investment allowed in every sector?", "No. Most sectors in India allow 100% FDI under the automatic route, but some have caps or conditions, some need government approval and a few are prohibited. Investors from countries sharing a land border with India always need approval. We confirm the position for your exact business activity first."], ["How long does it take to incorporate an Indian subsidiary?", "Incorporating an Indian subsidiary usually takes two to four weeks once the foreign parent’s documents are notarised and apostilled and the proposed name is clear. Most delays come from document attestation abroad, so we check names and documents before filing."], ["Can you also run the entity's compliance after setup?", "Yes. Most US and foreign clients keep us for accounting, payroll, GST and income tax filings and annual company law compliance in India, with reports sent to their overseas finance team in their own format."]], "personas": ["US & Foreign Multinationals", "Overseas Start-ups Testing the India Market", "Global Manufacturers & Distributors", "NRI & Overseas Investors"], "mt": "India Company Setup for Foreign Firms | Juris Consultants", "md": "India entry and business setup for US and foreign companies: FDI route, subsidiary or branch setup, RBI and FEMA filings, registrations and payroll.", "h1": "India Entry & Business Setup Services for Foreign Companies", "prod": "india-entry-services-business-setup", "kw": "business setup in india for foreign companies", "expert": "shashank", "related": ["startup-incorporation", "international-taxation", "tax-advisory"], "cta": "Plan Your India Entry", "group": "Cross-Border & Regulated Sectors"}, {"slug": "nbfc-fintech-advisory-services", "n": "13", "cat": "corporate", "mark": "XIII", "title": "NBFC & Fintech Advisory Services", "imgk": "desk", "short": "NBFC registration, RBI compliance and fintech licensing for lenders, platforms and payment businesses.", "intro": "NBFC and fintech advisory covers getting the right RBI licence and staying compliant as regulation changes. Our lawyers and chartered accountants in New Delhi handle NBFC registration and certificates of registration under Chapter III-B of the RBI Act, 1934, acquisitions and changes in control of existing NBFCs, and compliance with scale-based regulation and prudential norms. For fintech platforms, we advise on the RBI Digital Lending Directions, co-lending and default loss guarantee structures, lending service provider agreements, P2P lending, payment aggregator and PPI licensing, and data protection under the DPDP Act, 2023. Foreign and US investors entering Indian financial services use us for licensing and FEMA questions.", "offer": ["NBFC Registration & Certificate of Registration (CoR)", "Acquisition & Takeover of Existing NBFCs", "Scale-Based Regulation & Prudential Norms Compliance", "Digital Lending Guidelines Advisory & Gap Assessment", "Co-Lending & Default Loss Guarantee (DLG) Structuring", "Lending Service Provider & Sourcing Agreements", "Peer-to-Peer Lending Platform Advisory", "Payment Aggregator, PPI & Wallet Licensing Support", "Account Aggregator Ecosystem Advisory", "KYC, AML & Fair Practices Code Policy Drafting", "Data Protection, Localisation & DPDP Compliance", "RBI Returns, Inspections & Representations"], "laws": ["RBI Act, 1934 (Chapter III-B)", "RBI (Digital Lending) Directions, 2025", "Payment and Settlement Systems Act, 2007", "DPDP Act, 2023"], "faq": [["What does it take to register a new NBFC with the RBI?", "To register an NBFC in India you need a company incorporated for the purpose, net owned funds of at least ₹5 crore for an investment and credit company (rising to ₹10 crore by March 2027), fit-and-proper directors and promoters, and a credible business plan. We confirm the capital requirement for your category before you commit funds."], ["How long does the licensing process usually take?", "RBI registration of an NBFC usually takes several months from application to certificate, driven mainly by how fast RBI queries are answered. A complete promoter profile and a clear business model are the best ways to avoid delay."], ["Is buying an existing NBFC faster than applying for a new licence?", "Sometimes. Buying an NBFC needs prior RBI approval for any change in control or a shareholding change of 26% or more, and for a change of more than 30% of directors, plus diligence on past lending and provisioning. We compare both routes on timeline, cost and inherited risk."], ["We are a fintech platform without our own licence. What applies to us?", "If you source, service or collect loans for a regulated lender, you are likely a lending service provider under the RBI’s digital lending rules. These require disclosure of the actual lender, direct disbursal and repayment between borrower and lender, limits on data collection and grievance redressal. We draft the partnership agreements and align your product flows."]], "personas": ["NBFCs & Lending Companies", "Fintech & Digital Lending Platforms", "Banks & NBFCs in Co-Lending Partnerships", "Payment, Wallet & Account Aggregator Businesses"], "mt": "NBFC Registration & Fintech Legal Advisory | Juris Consultants", "md": "NBFC registration and fintech advisory in India: RBI licensing, NBFC takeovers, digital lending compliance and payment licences for Indian and foreign firms.", "h1": "NBFC & Fintech Advisory Services in India", "prod": "nbfc-fintech-advisory-services", "kw": "nbfc registration consultants in india", "expert": "shashank", "related": ["legal-documentation"], "cta": "Discuss Your RBI Licensing Plan", "group": "Cross-Border & Regulated Sectors"}], "SUBS": [{"slug": "income-tax-compliance", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "ca", "title": "Income Tax Compliance", "h1": "Income Tax Compliance & Return Filing Services in India", "mt": "Income Tax Compliance & ITR Filing Services India", "md": "Income tax return filing in India for companies, LLPs, firms and NRIs in the US: advance tax, tax audit, AIS reconciliation and notice replies, on time.", "short": "income tax return filing, advance tax, tax audit and notice replies, filed correctly and on time.", "overview": ["Income tax compliance in India covers return filing, advance tax, tax audit and replies to the Income Tax Department. We file returns for private limited companies, LLPs, partnership firms, proprietors, professionals and NRIs, and reconcile every figure with Form 26AS, AIS and TDS credits before filing, so refunds come through and mismatch notices do not.", "Each year we compute advance tax for the four instalments, coordinate the tax audit under Section 44AB, and file before the due date: 31 July, 31 October or 30 November. From 1 April 2026 returns move to the Income-tax Act, 2025. We also file updated returns (ITR-U) within 48 months and handle NRI returns for clients living in the US, Singapore and Ireland."], "offer": ["Income tax return filing for companies, LLPs, firms and individuals", "Advance tax computation and payment support", "Tax audit under Section 44AB (Forms 3CA/3CB and 3CD)", "Reconciliation with Form 26AS, AIS and TDS credits", "Updated return (ITR-U) and revised return filing", "Replies to notices, intimations and rectifications", "ITR filing and residential-status advice for NRIs in the US and elsewhere"], "steps": [["Data & reconciliation", "Books, bank statements, Form 26AS and AIS are reconciled before any return is prepared."], ["Computation", "Taxable income, deductions and credits are computed under the right regime, with each position documented."], ["Filing & verification", "The ITR is filed and e-verified before the due date, and the acknowledgement is shared with you."], ["Post-filing follow-up", "Intimations under Section 143(1), refunds and notices are tracked until closed."]], "who": ["Private limited companies and LLPs", "Partnership firms and proprietors", "NRIs with Indian income or assets", "Professionals and consultants"], "faq": [["Who must file an income tax return in India?", "Every company and LLP in India must file an income tax return each year, even with nil income. Individuals, HUFs and firms must file when income exceeds the basic exemption limit, and NRIs must file if they have taxable Indian income or want a refund. Some people must also file in other cases, such as holding foreign assets."], ["Is a tax audit mandatory?", "A tax audit under Section 44AB is mandatory when business turnover exceeds ₹1 crore, or ₹10 crore if cash receipts and payments are each within 5%, and when professional receipts exceed ₹50 lakh. It also applies where presumptive-tax conditions are not met."], ["What if I receive an income tax notice?", "Reply before the deadline, as income tax notices have short response windows. Send us the notice and portal reference, and we identify the section, gather records and file a reasoned reply or rectification on the income tax portal."], ["Which Act applies to my return?", "Income earned up to 31 March 2026 is assessed under the Income-tax Act, 1961, and income from 1 April 2026 under the Income-tax Act, 2025. We apply the correct Act and section references to each year."]], "related": ["corporate-tax", "tds-compliance", "tax-planning"], "laws": ["Income-tax Act, 1961", "Income-tax Act, 2025 (from 1 April 2026)", "Section 44AB tax audit", "Form 26AS and AIS", "ITR forms (ITR-1 to ITR-7)"], "also": ["income tax return filing services India", "itr filing for companies and llp in delhi", "income tax return filing for nri in usa", "tax audit services under section 44ab", "how to reply to income tax notice", "updated return itr-u filing help"], "cta": "Talk to a Tax Expert Today"}, {"slug": "gst-registration-returns", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "indirect", "title": "GST Registration & Returns", "h1": "GST Registration & Return Filing Services in India", "mt": "GST Registration & Return Filing Services India", "md": "GST registration and return filing in India: GSTR-1, GSTR-3B, GSTR-9, ITC reconciliation, LUT for exporters and GST notice replies for growing businesses.", "short": "GST registration, GSTR-1 and GSTR-3B returns, ITC reconciliation and notice replies by an indirect tax specialist.", "overview": ["GST registration and return filing in India is mandatory once turnover crosses ₹40 lakh for goods or ₹20 lakh for services, and from day one for inter-state, e-commerce and many export businesses. We get the principal place of business, HSN or SAC classification and state registrations right before the application is filed on the GST portal, so input tax credit is not blocked later.", "After registration we file GSTR-1 and GSTR-3B monthly or quarterly, reconcile input tax credit with GSTR-2B, generate e-invoices where turnover exceeds ₹5 crore, and file the annual GSTR-9. We also apply the new 5% and 18% rate slabs in force since 22 September 2025, file LUTs for exporters and US-facing service businesses, and reply to show-cause notices."], "offer": ["New GST registration, including multi-state and voluntary registration", "GSTR-1 and GSTR-3B filing on the correct frequency", "Input tax credit reconciliation with GSTR-2B", "Annual return (GSTR-9) and reconciliation statement support", "HSN/SAC classification and place-of-supply review", "Replies to show-cause notices, refunds and amendments"], "steps": [["Applicability check", "Turnover, type of supply and state footprint are tested against the GST registration thresholds and compulsory-registration rules."], ["Application", "Documents are prepared, the application is filed on the GST portal and any clarification notice is answered."], ["Monthly / quarterly returns", "Sales and purchase data are reconciled with GSTR-2B and GSTR-1 and GSTR-3B are filed before the due date."], ["Annual & notices", "GSTR-9, GSTR-9C, audit questions and notice replies are handled in the same file."]], "who": ["New businesses and start-ups", "E-commerce sellers and service exporters", "Companies with multi-state operations", "Businesses that received a GST notice"], "faq": [["Is GST registration mandatory for small businesses?", "GST registration in India is mandatory once aggregate turnover exceeds ₹40 lakh for goods or ₹20 lakh for services (₹20 lakh and ₹10 lakh in special category states). Inter-state suppliers of goods, e-commerce sellers and casual or non-resident taxable persons must register regardless of turnover."], ["What documents are needed for GST registration?", "For GST registration you typically need the business PAN, proof of constitution, identity and address proof of the promoters or directors, proof of the principal place of business and bank account details. The exact list depends on the type of entity."], ["Can a foreign company get GST registration in India?", "Yes. A foreign company supplying goods or services in India can register as a non-resident taxable person, and overseas providers of online services to Indian consumers register under a simplified scheme. We confirm the right category and handle the application."], ["What happens if GST returns are filed late?", "Late GST returns attract a daily late fee and 18% annual interest on unpaid tax. Repeated non-filing can lead to suspension or cancellation of registration and a block on e-way bills, so it is cheaper to regularise early."]], "related": ["income-tax-compliance", "tax-advisory", "tax-litigation-support"], "laws": ["CGST Act, 2017", "IGST Act, 2017", "State GST Acts", "GSTR-1, GSTR-3B and GSTR-9", "Input tax credit (Section 16)"], "also": ["gst registration online India", "gst return filing services in delhi", "gstr-1 and gstr-3b filing consultant", "gst registration for foreign company in India", "gst notice reply consultant", "lut filing for export of services"], "cta": "Talk to a Tax Expert Today"}, {"slug": "tax-planning", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "ca", "title": "Tax Planning", "h1": "Tax Planning Services for Businesses in India", "mt": "Tax Planning Services for Businesses in India", "md": "Tax planning services in India for businesses, founders and NRIs: tax regime choice, capital gains, ESOPs, dividends and India–US treaty planning, documented.", "short": "tax planning for businesses, founders and investors, structured before the transaction and documented.", "overview": ["Tax planning in India means choosing the right structure, regime and timing before a transaction happens, not after. We advise businesses, founders and investors on the old versus new tax regime, entity choice, capital gains on share and property sales, promoter remuneration, dividends and ESOP tax, so each saving is lawful and holds up in assessment.", "Every plan is written up in a short memo that records the position, the law relied on and the documents to keep. We use current rules, including 12.5% long-term capital gains on listed shares, the Section 54 and 54F exemptions and the Income-tax Act, 2025. For NRIs and US-based founders, we also plan around the India–US tax treaty and foreign tax credit."], "offer": ["Choice of tax regime and entity structure", "Capital gains planning for share and asset sales", "Promoter remuneration and dividend planning", "Planning for start-ups and ESOP-related tax events", "Year-end tax planning and advance tax strategy", "Documentation memo for each planned position"], "steps": [["Fact finding", "We map your current structure, the transactions in view and the commercial objective."], ["Options analysis", "Lawful alternatives are compared on tax cost, risk and how easily each can be reversed."], ["Recommendation memo", "The chosen approach is written up with statutory references and case law."], ["Implementation", "Documents, filings and a calendar are set up so the plan is carried out on time."]], "who": ["Promoters planning a sale or restructuring", "Start-ups designing ESOPs and founder pay", "Family businesses", "Companies choosing between tax regimes"], "faq": [["What is the difference between tax planning and tax evasion?", "Tax planning uses options the law allows, with full disclosure, while tax evasion hides income or misreports facts and leads to penalties and prosecution. Arrangements without a commercial purpose can also be challenged under India’s General Anti-Avoidance Rule, so we document the business reason for every structure."], ["When should I plan taxes for a transaction?", "Plan before you sign. Once a share sale, transfer or restructuring is complete, most tax options are gone, so we advise at the term-sheet stage wherever possible."], ["Can tax planning reduce capital gains on selling shares?", "Often, yes. The tax on selling shares in India depends on the holding period, whether the shares are listed and the route of sale, and exemptions such as Sections 54F and 54EC may apply. We model each route and show you the tax cost of each."]], "related": ["tax-advisory", "corporate-tax", "income-tax-compliance"], "laws": ["Income-tax Act, 1961 / 2025", "Capital gains (Sections 54, 54F, 54EC)", "New tax regime (Section 115BAC)", "Section 115BAA for companies", "DTAA relief"], "also": ["tax planning services for business India", "capital gains tax planning on sale of shares", "old vs new tax regime which is better", "tax planning for startup founders", "nri tax planning India usa", "esop tax planning in India"], "cta": "Talk to a Tax Expert Today"}, {"slug": "tax-advisory", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "ca", "title": "Tax Advisory", "h1": "Tax Advisory Services for Companies in India", "mt": "Tax Advisory Services for Companies | Juris Consultants", "md": "Tax advisory services in India: written tax opinions, structuring, tax due diligence, transfer pricing and DTAA advice for Indian, US and foreign companies.", "short": "written tax advice on transactions, structuring, transfer pricing and DTAA positions for Indian and foreign companies.", "overview": ["Tax advisory gives you a written answer to a specific tax question before you act on it. We advise Indian companies, start-ups and foreign groups on how a transaction will be taxed across income tax, GST and withholding, and set out the risks, the documents needed and the alternatives in plain language that your board, auditors and investors can rely on.", "Typical work includes tax due diligence for acquisitions, transfer pricing for intercompany services and royalties, DTAA and treaty-benefit analysis, and advice for US and European companies operating in India. Where certainty matters, we prepare applications to the Board for Advance Rulings or a GST advance ruling. Clients use us for one-off opinions or on a monthly retainer. Our tax advisory services in India cover income tax, GST and international tax for companies, NRIs and US businesses with Indian operations, with written opinions you can rely on in assessment."], "offer": ["Written tax opinions on specific transactions", "Structuring review across income tax, GST and withholding", "Tax due diligence for acquisitions and investments", "Transfer pricing and intercompany arrangements", "DTAA positions and treaty-benefit analysis", "Advice for foreign companies operating in India"], "steps": [["Scoping", "The transaction, parties and timeline are mapped."], ["Multi-tax review", "Income tax, GST, TDS and FEMA effects reviewed together."], ["Opinion", "Written advice with statutory references and risk rating."], ["Support to closing", "Documents and filings reviewed against the advice."]], "who": ["Companies planning acquisitions or restructurings", "Foreign companies with Indian operations", "Groups with intercompany transactions", "Boards needing a written tax position"], "faq": [["When should a company consult a tax advisor rather than rely on its CA?", "Consult a tax advisor when a transaction involves several taxes or another country, when you need a written opinion to rely on, or when a position is likely to be challenged. Your CA’s routine compliance and our advisory work complement each other."], ["Do you advise on both income tax and GST together?", "Yes. We review a transaction for income tax, GST and withholding tax in one engagement, so the interaction between them is clear before you act."], ["Can you help foreign companies with India tax questions?", "Yes. We advise US and other foreign companies on permanent establishment risk, withholding tax on payments from India, treaty relief and transfer pricing for their Indian operations."]], "related": ["international-taxation", "corporate-tax", "tax-planning"], "laws": ["Income-tax Act, 1961 / 2025", "CGST Act, 2017", "DTAAs", "Transfer pricing (Sections 92–92F)", "Advance rulings (BAR and GST AAR)"], "also": ["tax advisory services India", "tax consultant for foreign company in India", "tax opinion on business transaction", "transfer pricing advisory India", "tax due diligence for acquisition", "advance ruling application India"], "cta": "Talk to a Tax Expert Today"}, {"slug": "corporate-tax", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "ca", "title": "Corporate Tax", "h1": "Corporate Tax Consultant & Filing Services in India", "mt": "Corporate Tax Consultant & Filing Services India", "md": "Corporate tax services in India: ITR-6 filing, Section 115BAA choice, MAT, tax audit and scrutiny support for companies and Indian subsidiaries of US firms.", "short": "corporate tax computation, ITR-6 filing, Section 115BAA, MAT and scrutiny support for companies in India.", "overview": ["Corporate tax in India applies to every company, at 22% (about 25.17% with surcharge and cess) under Section 115BAA or at the older rates with incentives. We compute taxable income, compare the regimes, review disallowances, depreciation and carried-forward losses, and file ITR-6 together with the tax audit report, so the return holds up under scrutiny.", "Through the year we plan advance tax, MAT where the old regime still applies, and the tax impact of dividends and buybacks, now taxed in shareholders’ hands. We support Indian subsidiaries of US and European groups with transfer pricing and Form 3CEB, and represent companies in scrutiny assessments. From 1 April 2026, filings move to the Income-tax Act, 2025."], "offer": ["ITR-6 computation and filing", "Regime choice, including Section 115BAA", "MAT (Section 115JB) analysis", "Tax audit coordination (Form 3CD)", "Disallowance, depreciation and carry-forward review", "Advance tax for companies", "Scrutiny assessment support and replies"], "steps": [["Financial statement review", "Accounts and tax audit data reviewed before computation."], ["Computation & regime check", "Tax cost compared under each available regime."], ["Filing", "Return filed with tax audit report and reconciliations."], ["Assessment support", "Scrutiny notices answered with supporting workings."]], "who": ["Private and public limited companies", "Indian subsidiaries of US and foreign companies", "Companies moving to a concessional regime", "Companies facing scrutiny"], "faq": [["What is the corporate tax rate for Indian companies?", "A domestic company that opts for Section 115BAA pays corporate tax at 22%, about 25.17% with surcharge and cess, without most exemptions. Companies in the regular regime pay 25% or 30% plus surcharge and cess, depending on turnover. We model both before you choose, because the 115BAA option cannot be reversed."], ["What is MAT and does it apply to us?", "Minimum alternate tax (MAT) is 15% of book profit, payable when tax under the normal provisions is lower. Companies that opt for the 22% regime under Section 115BAA are not liable to MAT. We check applicability each year."], ["Do you file ITR-6 together with the tax audit report?", "Yes. We complete the Section 44AB tax audit where it applies, reconcile it with the accounts and file the audit report and the company’s ITR-6 before the due date."]], "related": ["income-tax-compliance", "tax-planning", "tax-litigation-support"], "laws": ["Income-tax Act, 1961 / 2025", "Section 115BAA", "Minimum Alternate Tax (Section 115JB)", "Tax audit (Form 3CA/3CB and 3CD)"], "also": ["corporate tax filing services India", "itr-6 filing for private limited company", "section 115baa vs old regime", "corporate tax rate in India 2026", "tax filing for indian subsidiary of us company", "income tax scrutiny assessment for company"], "cta": "Talk to a Tax Expert Today"}, {"slug": "tds-compliance", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "indirect", "title": "TDS Compliance", "h1": "TDS Compliance & Return Filing Services in India", "mt": "TDS Compliance & Return Filing Services India", "md": "TDS compliance services in India: TDS deduction, quarterly returns (24Q, 26Q, 27Q), Form 16, TRACES corrections and TDS on payments to US and foreign vendors.", "short": "TDS deduction, deposit, quarterly returns, Form 16 and TRACES corrections, including payments to non-residents.", "overview": ["TDS compliance in India means deducting tax at the right rate on salaries, contractor, rent, professional and non-resident payments, depositing it by the 7th of the next month, and filing quarterly returns. We map every payment type to the correct section and rate, so your business avoids interest, the ₹200-a-day late fee and disallowance of expenses.", "Each quarter we file Form 24Q, 26Q and 27Q by 31 July, 31 October, 31 January and 31 May, issue Form 16 and 16A, and clear defaults on TRACES. For payments to US and other foreign vendors, we apply DTAA rates, prepare Form 15CA and 15CB, and apply for lower or nil deduction certificates under Section 197 where they help."], "offer": ["TDS applicability mapping by payment type", "Quarterly TDS returns: Forms 24Q, 26Q and 27Q", "Form 16 and Form 16A issue", "TRACES reconciliation and default correction", "TDS on payments to non-residents, with Form 15CA/15CB", "Lower or nil deduction certificates under Section 197"], "steps": [["Payment mapping", "Vendors and payment types are mapped to the correct TDS sections and rates."], ["Deduction & deposit", "A monthly calendar keeps deductions and challan deposits on time, by the 7th of each month."], ["Quarterly filing", "Statements are prepared, validated with the FVU utility and filed."], ["Reconciliation", "TRACES defaults are identified and corrected, and Form 16/16A certificates are issued."]], "who": ["Companies with vendors and contractors", "Employers running payroll", "Businesses paying overseas vendors", "Deductors who received a default notice"], "faq": [["What is the penalty for late TDS return filing?", "A late TDS return attracts a fee of ₹200 per day under Section 234E, up to the amount of TDS, plus interest for late deduction or deposit. A penalty of up to ₹1 lakh can also apply, so correcting early reduces the cost."], ["Which forms are used for TDS returns?", "TDS returns in India are filed in Form 24Q for salaries, Form 26Q for other payments to residents and Form 27Q for payments to non-residents. Form 16 and Form 16A are the TDS certificates issued to employees and other payees."], ["Do payments to overseas vendors attract TDS?", "Often, yes. Payments to non-residents, including US vendors, attract TDS under Section 195 where the income is taxable in India, and treaty relief may lower the rate. Most foreign remittances also need Form 15CA and, in many cases, Form 15CB from a chartered accountant."]], "related": ["gst-registration-returns", "international-taxation", "income-tax-compliance"], "laws": ["Income-tax Act, 1961 / 2025 (TDS)", "Section 195 (non-residents)", "Forms 24Q, 26Q and 27Q", "TRACES portal", "Form 16 / 16A"], "also": ["tds return filing services India", "tds return due dates 2026", "tds on payment to foreign company", "form 15ca 15cb ca certificate", "traces default correction", "lower tds certificate section 197"], "cta": "Talk to a Tax Expert Today"}, {"slug": "international-taxation", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "ca", "title": "International Taxation", "h1": "International Taxation Advisory Services in India", "mt": "International Taxation Advisory Services India", "md": "International taxation services in India: DTAA relief, transfer pricing, PE risk, Form 15CA/15CB and NRI tax for US, Singapore and Ireland clients.", "short": "international tax advice on DTAA, transfer pricing, PE risk and remittances for NRIs and cross-border businesses.", "overview": ["International taxation covers how income is taxed when it crosses borders between India and another country. We advise NRIs, Indian companies investing abroad and US and European companies doing business in India on DTAA relief, tax residency, permanent establishment risk, withholding tax and transfer pricing, so the same income is not taxed twice.", "We prepare tax residency certificates and Form 10F, transfer pricing studies and Form 3CEB, and Form 15CA and 15CB for remittances. Our teams in New Delhi, Singapore, Houston, New York and Dublin coordinate on the India–US, India–Singapore and India–Ireland treaties, and on NRI questions such as rental income, capital gains and repatriating money from India."], "offer": ["DTAA relief, tax residency certificates and Form 10F", "Transfer pricing documentation and Form 3CEB", "Permanent establishment risk assessment", "Withholding tax and Form 15CA/15CB on remittances", "NRI and expatriate tax advice, including India–US cases", "Coordination with our Singapore, US and Ireland teams"], "steps": [["Structure mapping", "Entities, flows and contracts across jurisdictions mapped."], ["Treaty & PE review", "Treaty positions and PE exposure analysed."], ["Pricing & documentation", "Intercompany pricing benchmarked and documented."], ["Compliance calendar", "Filings and certificates scheduled on a group-wide calendar."]], "who": ["Indian groups with overseas subsidiaries", "US and foreign companies selling into India", "NRIs and expatriates", "Technology and service exporters"], "faq": [["What is a DTAA and how does it help NRIs and businesses?", "A DTAA (double taxation avoidance agreement) is a tax treaty that decides which country can tax an income and gives relief through lower withholding rates or credit for foreign tax. NRIs and foreign companies, including from the US, need a tax residency certificate and Form 10F to claim it, and often must show beneficial ownership."], ["When is transfer pricing documentation required?", "Transfer pricing documentation is required when an Indian entity has international transactions with associated enterprises, or specified domestic transactions above set thresholds. The accountant’s report in Form 3CEB is filed with the return, and documentation must be kept for each year."], ["Do remittances abroad need any certificate?", "Most remittances from India need Form 15CA filed online, and Form 15CB from a chartered accountant for taxable payments above ₹5 lakh. We check whether tax must be deducted before the money is sent."]], "related": ["tax-advisory", "tds-compliance", "corporate-tax"], "laws": ["DTAAs (including India–US)", "Transfer pricing (Sections 92–92F)", "Section 195 withholding", "FEMA, 1999", "Form 15CA/15CB", "OECD BEPS / MLI"], "also": ["international tax consultant India", "India us dtaa tax benefits", "nri tax consultant for usa residents", "transfer pricing documentation India", "permanent establishment risk India", "repatriation of money from India to usa"], "cta": "Talk to a Tax Expert Today"}, {"slug": "tax-litigation-support", "group": "tax", "parent": "taxation-compliance-advisory", "expert": "litigation", "title": "Tax Litigation Support", "h1": "Tax Litigation & Appeal Support Services in India", "mt": "Tax Litigation & Appeal Representation India", "md": "Tax litigation lawyers in India for income tax and GST notices, appeals to CIT(A), ITAT and GST tribunal, stay of demand and High Court tax matters.", "short": "tax notice replies, appeals and representation before CIT(A), ITAT, GST tribunals and High Courts.", "overview": ["Tax litigation support helps you answer a tax notice, assessment or demand and, where needed, take it to appeal. We act for companies, start-ups and NRIs in income tax and GST disputes, from the first show-cause notice to the Commissioner (Appeals), the Income Tax Appellate Tribunal, the GST Appellate Tribunal, the High Courts and the Supreme Court.", "We file appeals within the time limits (30 days to the CIT(A), 60 days to the ITAT and three months for GST appeals), seek a stay of demand, and calculate the pre-deposit required. Our lawyers and chartered accountants work on the same file, so the facts, the accounts and the legal argument stay consistent. We also assess settlement options before litigation. As tax litigation lawyers in Delhi, we represent companies, NRIs and foreign businesses before the Commissioner (Appeals), the ITAT, the GST Appellate Tribunal and High Courts across India."], "offer": ["Replies to notices, show-cause and assessment proceedings", "Appeals before the Commissioner (Appeals)", "Representation before ITAT and the GST Appellate Tribunal", "High Court and Supreme Court tax matters", "Stay of demand and rectification applications", "Settlement and dispute-resolution options"], "steps": [["Notice triage", "The notice, deadline and exposure are assessed on day one."], ["Reply & record", "A reasoned reply with supporting evidence is filed."], ["Appeal strategy", "Grounds drafted and forum chosen within limitation."], ["Hearing & follow-through", "Arguments, written submissions and compliance with the order."]], "who": ["Businesses with a tax demand", "Companies under scrutiny assessment", "Taxpayers who received a GST show-cause notice", "Promoters facing reassessment"], "faq": [["What is the process for filing an income tax appeal?", "An income tax appeal is filed first with the Commissioner (Appeals) within 30 days of the order, and then with the ITAT within 60 days of that decision. Appeals to the High Court lie only on a substantial question of law. We check limitation and seek a stay of demand from day one."], ["Is there a time limit for GST appeals?", "Yes. A GST appeal must be filed with the appellate authority within three months of the order, extendable by one month for sufficient cause, with a pre-deposit of 10% of the disputed tax. We calendar both and file within time."], ["Do you coordinate with a chartered accountant on the file?", "Yes. Our tax lawyers and chartered accountants work on the same file, so the legal arguments and the numbers are prepared together for the appeal."]], "related": ["income-tax-compliance", "gst-registration-returns", "corporate-tax"], "laws": ["Income Tax Appellate Tribunal (ITAT)", "GST Appellate Tribunal (GSTAT)", "Commissioner (Appeals)", "Section 143(3) assessments", "Section 148 reassessments", "Section 107 CGST appeals"], "also": ["tax litigation lawyer in delhi", "income tax appeal to itat", "gst appeal and show cause notice reply", "stay of income tax demand", "income tax notice lawyer India", "gst appellate tribunal representation"], "cta": "Talk to a Tax Expert Today"}, {"slug": "trademark-registration", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "litigation", "title": "Trademark Registration", "h1": "Trademark Registration in India: Process, Cost & Filing", "mt": "Trademark Registration in India: Process & Filing", "md": "Trademark registration in India: brand search, TM-A filing, objection replies, opposition and renewal, plus Madrid Protocol filings for the US and abroad.", "short": "trademark search, filing, objection replies, opposition and renewal for brands in India and abroad.", "overview": ["Trademark registration in India protects your brand name, logo or tagline for 10 years and lets you use the ® symbol. We run a clearance search, choose the right classes under the Nice Classification and file the TM-A application with the Trade Marks Registry, so start-ups, D2C brands and businesses avoid a costly rebrand after launch.", "After filing, we reply to examination reports, attend hearings and handle oppositions, which can be filed within four months of publication in the Trade Marks Journal. Start-ups and small businesses pay reduced official fees. For brands selling in the US and other markets, we file international applications under the Madrid Protocol and coordinate USPTO filings."], "offer": ["Trademark availability and clearance search", "Class selection under the Nice Classification", "TM-A application filing for word, logo and combined marks", "Reply to examination report and objections", "Opposition and rectification proceedings", "Renewal, assignment and licensing"], "steps": [["Search & strategy", "A clearance search and class strategy are completed before anything is filed."], ["Filing", "Form TM-A is filed online with the Trade Marks Registry, and the ™ symbol can be used from then on."], ["Examination & publication", "Examination objections are answered and the mark is advertised in the Trade Marks Journal."], ["Registration & renewal", "The registration certificate is issued; renewal is tracked every ten years."]], "who": ["Start-ups naming a product or company", "Brands expanding to new product lines", "E-commerce sellers", "Businesses facing a conflicting mark"], "faq": [["How long does trademark registration take in India?", "Trademark registration in India usually takes 12 to 18 months if there is no objection or opposition, and longer if there is. You can use ™ from the filing date and ® only after registration."], ["Should I register the company name or the brand name?", "Register the brand name and logo you use with customers. A company name approved by the ROC does not by itself give you trademark rights in India."], ["What can be registered as a trademark?", "In India you can register words, logos, devices, slogans, shapes, colour combinations and sound marks as trademarks, as long as they are distinctive and not descriptive or prohibited under the Trade Marks Act, 1999."], ["What happens if someone opposes my application?", "If your trademark is opposed, you file a counter-statement within two months, both sides file evidence and a Registrar decides after a hearing. We prepare the counter-statement and evidence and appear for you."]], "related": ["ip-protection", "copyright-registration", "startup-incorporation"], "laws": ["Trade Marks Act, 1999", "Trade Marks Rules, 2017", "Nice Classification", "Madrid Protocol", "IP India portal"], "also": ["trademark registration in India", "trademark registration in delhi", "how to register a trademark for startup", "trademark objection reply", "trademark opposition India", "madrid protocol trademark from India to usa"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "copyright-registration", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "litigation", "title": "Copyright Registration", "h1": "Copyright Registration Services in India", "mt": "Copyright Registration Services in India", "md": "Copyright registration in India for software, content, art and music: Copyright Office filing, assignment and licence agreements, and infringement notices.", "short": "copyright registration, assignments and enforcement for software, content, artwork and music in India.", "overview": ["Copyright registration in India gives you a certificate that is prima facie evidence of ownership of a literary, artistic, musical or software work. Protection exists from creation, but registration makes enforcement and takedowns far easier. We register works for software companies, publishers, designers, creators and agencies with the Copyright Office.", "We file the application, reply to objections, and draft assignment and licence agreements, which must be in writing to be valid. For work by employees, freelancers and agencies, we put work-for-hire terms in place so the company owns what it pays for. We also send infringement notices and handle takedowns, including content copied by sites hosted in the US."], "offer": ["Registration of literary, artistic, musical and software works", "Copyright Office filing and objection replies", "Assignment and licence agreements", "Work-for-hire and commissioned-work documentation", "Infringement notices and enforcement", "Copyright for websites, apps and content libraries"], "steps": [["Work assessment", "Authorship, originality and ownership are confirmed, including any employer or commissioned-work rights."], ["Application", "The application and copies of the work are filed with the Copyright Office."], ["Waiting period", "A 30-day period for third-party objections follows, then examination; any objections are answered."], ["Registration", "The certificate is issued and the rights are documented in your IP register."]], "who": ["Software and app developers", "Authors, publishers and content creators", "Design and media agencies", "Companies commissioning creative work"], "faq": [["Is copyright registration mandatory for protection in India?", "No. Copyright protection in India arises automatically when a work is created, and registration is not required to sue for infringement. A registration certificate is still valuable as prima facie evidence of ownership in court."], ["Can software be registered for copyright?", "Yes. Software is protected in India as a literary work, and copyright registration records the authorship and date of the source code."], ["How long does copyright protection last?", "For literary, artistic, musical and dramatic works, copyright in India lasts for the author’s lifetime plus 60 years. For films and sound recordings, it lasts 60 years from the year after publication."]], "related": ["ip-protection", "trademark-registration", "legal-documentation"], "laws": ["Copyright Act, 1957", "Copyright Rules, 2013", "Copyright Office, India", "Form XIV application"], "also": ["copyright registration in India", "software copyright registration India", "copyright registration for website content", "copyright assignment agreement India", "copyright infringement notice", "how long does copyright last in India"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "patent-filing", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "litigation", "title": "Patent Filing", "h1": "Patent Filing Services in India", "mt": "Patent Filing Services in India | Juris Consultants", "md": "Patent filing in India: patentability search, provisional and complete specifications, PCT applications and examination replies, with US filing support.", "short": "patent searches, provisional and complete applications, PCT filings and examination replies in India.", "overview": ["Patent filing in India protects an invention for 20 years from the filing date. We start with a patentability and prior-art search, then draft and file a provisional application to secure an early priority date, followed by the complete specification within 12 months. Start-ups and small entities receive reduced fees and can request expedited examination.", "We file the request for examination within 48 months, reply to examination reports and attend hearings at the Indian Patent Office. For inventions meant for the US and other markets, we file PCT international applications and enter the Indian national phase within 31 months of priority, coordinating with US patent attorneys on parallel USPTO filings."], "offer": ["Patentability and prior-art search", "Provisional and complete specification drafting", "Filing before the Indian Patent Office", "Request for examination and examination-report replies", "PCT international and national-phase filing", "Opposition, licensing and infringement advice"], "steps": [["Search & assessment", "Novelty and inventive step are assessed against the prior art."], ["Drafting", "The specification and claims are drafted with the inventor."], ["Filing & examination", "The application is filed, examination is requested (Form 18 or expedited Form 18A) and objections are answered."], ["Grant & maintenance", "After grant, annual renewal fees and licensing are managed."]], "who": ["Technology and manufacturing companies", "Inventors and researchers", "Start-ups with a deep-tech product", "Companies licensing technology"], "faq": [["What is the difference between a provisional and a complete patent application?", "A provisional patent application secures a filing date in India while the invention is still being developed. The complete specification with claims must be filed within 12 months, or the application is treated as abandoned."], ["What can't be patented in India?", "Discoveries, mere business methods, computer programs per se, mathematical methods and other items listed in Sections 3 and 4 of the Patents Act, 1970 cannot be patented in India. We check this during the patentability search."], ["Do start-ups get any benefit when filing patents?", "Yes. DPIIT-recognised start-ups in India get up to 80% off patent fees and can request expedited examination. We confirm eligibility before filing."]], "related": ["ip-protection", "design-registration", "trademark-registration"], "laws": ["Patents Act, 1970", "Patents Rules, 2003", "Patent Cooperation Treaty (PCT)", "Forms 1, 2, 3 and 18"], "also": ["patent filing in India", "how to file a patent in India", "provisional patent application India", "patent registration for startups", "pct patent filing from India", "patent attorney in delhi"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "design-registration", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "litigation", "title": "Design Registration", "h1": "Design Registration Process & Cost in India", "mt": "Design Registration Process in India | Juris Consultants", "md": "Design registration in India for products and packaging: novelty search, Locarno class, Design Office filing, objection replies and infringement notices.", "short": "design searches, filing and objection replies to protect the shape and look of your product in India.", "overview": ["Design registration in India protects the shape, pattern, ornament or colour arrangement of a product for 10 years, extendable to 15. It suits consumer products, packaging, furniture, fashion and electronics, where copying the look is the main risk. We run a novelty search, prepare representation drawings and choose the correct Locarno class.", "We file with the Design Office, reply to examination objections and handle renewal and restoration. Because a design must be new when filed, we file before launch or within six months of a foreign filing to claim Paris Convention priority, which helps US and European companies bringing products to India. We also send notices when a registered design is copied."], "offer": ["Novelty and prior-publication search", "Locarno classification and representation drawings", "Filing with the Design Office", "Reply to examination objections", "Renewal and restoration", "Design infringement notices"], "steps": [["Novelty check", "Earlier registered designs and publications are searched."], ["Drawings", "Representation sheets are prepared to define the protected appearance."], ["Filing", "The application is filed with the Design Office under the right Locarno class."], ["Registration & renewal", "Protection runs ten years from registration and can be extended once by five years."]], "who": ["Product and consumer-goods makers", "Packaging and furniture designers", "Electronics and appliance brands", "Fashion and accessory labels"], "faq": [["What is the difference between design registration and a patent?", "Design registration protects how a product looks, while a patent protects how it works. Many products need both."], ["How long does design protection last?", "A registered design in India is protected for 10 years from registration and can be extended once for 5 more years, a total of 15 years."], ["Can I register a design after launching the product?", "Usually not. Publishing or selling the product before filing can destroy the novelty of the design, so file your design application in India before launch or marketing."]], "related": ["patent-filing", "trademark-registration", "ip-protection"], "laws": ["Designs Act, 2000", "Designs Rules, 2001", "Locarno Classification", "Patent Office (Designs Wing), Kolkata"], "also": ["design registration in India", "product design registration process", "industrial design registration India", "design vs patent which to file", "design registration for packaging", "design infringement notice India"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "ip-protection", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "litigation", "title": "IP Protection", "h1": "Intellectual Property Protection Services in India", "mt": "Intellectual Property Protection Services India", "md": "IP protection for start-ups and companies in India: IP audits, assignments, licensing, trade secrets, due diligence and enforcement against infringers.", "short": "IP audits, assignments, trade secret protection, licensing and enforcement for start-ups and growing companies.", "overview": ["IP protection makes sure your company actually owns, and can enforce, the brands, code, content and know-how that give it value. We run IP audits for start-ups and growing companies in India, close gaps such as unassigned founder or contractor work, and plan which trademarks, copyrights, patents and designs to register first.", "We prepare IP due diligence for fundraising and acquisitions, draft assignment, licensing, franchise and technology-transfer agreements, and set up trade secret and confidentiality frameworks. When rights are infringed we send notices, run domain and marketplace takedowns, record rights with Indian Customs and file suits, including for US companies whose brands are copied in India."], "offer": ["IP audit and portfolio strategy", "IP due diligence for investment and acquisition", "Employee and contractor IP assignment", "Trade secret and confidentiality frameworks", "Licensing, franchise and technology-transfer agreements", "Enforcement: notices, takedowns and suits"], "steps": [["IP audit", "Assets, ownership chain and gaps identified."], ["Protection plan", "Registrations and contracts prioritised by value."], ["Documentation", "Assignments, NDAs and licences put in place."], ["Enforcement", "Monitoring and action against infringement."]], "who": ["Technology and SaaS companies", "Start-ups preparing for investment", "Brands licensing to partners", "Businesses with R&D teams"], "faq": [["What types of IP should a start-up protect first?", "Most start-ups should protect their brand first through trademark registration, then their code and content through copyright and written IP assignments, and their trade secrets through contracts. Patents and designs follow if the product needs them."], ["What is IP due diligence?", "IP due diligence checks what intellectual property a company owns, whether its title is clean and whether licences or claims affect it. Investors in India and the US usually require it before closing a deal."], ["How do I protect trade secrets in India?", "India has no separate trade secrets law, so trade secrets are protected through NDAs, employment contracts, access controls and court remedies for breach of confidence. We build that framework for your business."]], "related": ["trademark-registration", "patent-filing", "copyright-registration"], "laws": ["Trade Marks Act, 1999", "Patents Act, 1970", "Copyright Act, 1957", "Designs Act, 2000", "Commercial Courts Act, 2015"], "also": ["intellectual property lawyer in India", "ip protection for startups India", "ip due diligence for investment", "trade secret protection India", "ip assignment agreement for employees", "brand protection and takedown India"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "startup-incorporation", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "ritu", "title": "Start-up Incorporation", "h1": "Start-up Incorporation Services in India", "mt": "Start-up Incorporation Services in India | Juris Consultants", "md": "Company registration in India for start-ups: private limited, LLP and OPC incorporation, SPICe+, DPIIT recognition and setup for US-based and NRI founders.", "short": "company registration in India as a private limited, LLP or OPC, with DPIIT recognition and post-setup compliance.", "overview": ["Company registration in India for a start-up usually means a private limited company, the structure investors expect, though an LLP or One Person Company can suit some founders. We incorporate through the SPICe+ form on the MCA portal, which covers name approval, DIN, PAN, TAN and bank account, typically within one to two weeks once documents are ready.", "We tailor the Memorandum and Articles to founder and investor needs, apply for DPIIT start-up recognition, and set up GST and shops-and-establishment registration. After incorporation we appoint the first auditor within 30 days and file INC-20A within 180 days. We also incorporate Indian companies for US-based and NRI founders, including the resident director requirement."], "offer": ["Private limited, LLP and OPC registration", "SPICe+ filing, name approval and DIN", "Memorandum and Articles tailored to founder and investor needs", "Company registration for NRIs and foreign founders", "DPIIT start-up recognition", "PAN, TAN, GST and shops-and-establishment registration", "Post-incorporation compliance setup"], "steps": [["Structure choice", "Private limited company, LLP and OPC are compared on tax, liability and fundraising."], ["Incorporation", "SPICe+ is filed on the MCA portal with the name, DIN and constitutional documents."], ["Registrations", "PAN and TAN are issued with incorporation; the bank account, GST and other registrations follow."], ["Compliance setup", "A first-year compliance calendar is handed over, including the auditor appointment and INC-20A."]], "who": ["First-time founders", "NRIs and foreign founders setting up in India", "Professionals forming an LLP", "Solo founders choosing an OPC"], "faq": [["Which is better for a start-up: Private Limited or LLP?", "A private limited company is usually better for a start-up that plans to raise equity or issue ESOPs, which is why most funded start-ups in India use it. An LLP has lighter compliance and suits service businesses not seeking venture capital."], ["What documents are required for start-up incorporation?", "Company registration in India needs identity and address proof for each director and shareholder, proof of the registered office address and the proposed company name. Foreign directors and shareholders, including from the US, need notarised and apostilled documents."], ["What is DPIIT recognition and do I need it?", "DPIIT recognition is the Startup India registration that unlocks benefits such as the Section 80-IAC tax holiday, self-certification under some labour laws and reduced IP fees. It is optional, and we check eligibility and apply for you."], ["How many directors are needed for a private limited company?", "A private limited company in India needs at least two directors and two shareholders, and at least one director must have stayed in India for 182 days or more in the previous year."]], "related": ["startup-compliance", "founder-agreements", "legal-documentation"], "laws": ["Companies Act, 2013", "LLP Act, 2008", "SPICe+ (MCA)", "DPIIT Startup Recognition", "One Person Company (OPC)"], "also": ["company registration in India", "private limited company registration in delhi", "startup company registration online", "company registration in India for nri", "llp vs private limited for startup", "dpiit startup recognition process"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "legal-documentation", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "contract", "title": "Legal Documentation", "h1": "Legal Documentation Services for Start-ups in India", "mt": "Legal Documentation Services for Start-ups India", "md": "Legal documentation for start-ups in India: employment contracts, NDAs, terms of service, DPDP-compliant privacy policy and customer and vendor agreements.", "short": "start-up legal documents: employment contracts, NDAs, terms of service and DPDP-ready privacy policies.", "overview": ["Legal documentation for start-ups covers the contracts and policies every Indian business needs from its first hire and first customer: employment and consultant agreements, NDAs, website and app terms, privacy policies, and customer, vendor and reseller contracts. We draft them for your actual business model, not from generic templates.", "Privacy policies and consent flows are aligned with the Digital Personal Data Protection Act, 2023 and its Rules. We add a POSH policy once you have 10 employees, check stamp duty on agreements, and run a document audit before fundraising. For start-ups selling to US customers, we align terms with both Indian law and US expectations on liability and data. Our legal documents for startups in India include the shareholders’ agreement, founders’ agreement, ESOP plan, employment and consultancy contracts, NDAs, and website terms and privacy policy."], "offer": ["Employment, consultant and intern agreements", "Website and app terms of service", "Privacy policy aligned with the DPDP Act, 2023", "Customer, vendor and reseller agreements", "NDAs and confidentiality agreements", "POSH policy and Internal Committee documents", "Legal document checklist and audit"], "steps": [["Document audit", "What you have, what is missing, what is outdated."], ["Drafting", "Documents drafted to your operating model."], ["Review", "Walk-through with your team on negotiable clauses."], ["Maintenance", "Updates as the business and law change."]], "who": ["Early-stage start-ups", "SaaS and app businesses", "Growing teams hiring first employees", "Companies preparing for diligence"], "faq": [["What legal documents does every Indian start-up need?", "Every Indian start-up needs a founders’ agreement, employment contracts with IP assignment, customer and vendor agreements, website terms and a privacy policy, plus ESOP documents if it grants options."], ["Do I need a privacy policy for my website or app?", "Yes, if you collect personal data. The Digital Personal Data Protection Act, 2023 and its Rules require clear notice and consent, so your privacy policy must match how you actually collect and use data."], ["Can you review documents drafted by someone else?", "Yes. We review documents drafted by others for one-sided clauses, missing protections and enforceability under Indian law."]], "related": ["founder-agreements", "startup-compliance", "investor-funding-advisory"], "laws": ["Indian Contract Act, 1872", "Information Technology Act, 2000", "DPDP Act, 2023", "POSH Act, 2013", "Indian Stamp Act, 1899"], "also": ["legal documents for startups India", "privacy policy as per dpdp act", "terms and conditions for website India", "employment agreement draft India", "nda agreement for startup", "startup legal document checklist"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "investor-funding-advisory", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "shashank", "title": "Investor & Funding Advisory", "h1": "Investor & Funding Legal Advisory for Start-ups in India", "mt": "Start-up Funding & Investor Legal Advisory India", "md": "Startup funding and investor advisory in India: term sheet review, shareholders' agreement, CCPS and convertible notes, and FEMA reporting for US investors.", "short": "start-up funding advice on term sheets, SHAs, CCPS, convertible notes and FEMA reporting for foreign investors.", "overview": ["Investor and funding advisory helps founders raise money on terms they understand and can live with. We review and negotiate term sheets, then draft the subscription and shareholders’ agreements covering valuation, board seats, liquidation preference, anti-dilution, vesting and exit rights, for angel, seed, Series A and later rounds in India.", "We structure the instrument, whether equity, CCPS, CCDs or convertible notes, and run private placement compliance under Section 42, including PAS-4, a separate bank account and PAS-3 within 15 days. For investment from US and other foreign investors, we handle FEMA pricing, Form FC-GPR within 30 days and the flip or holding-structure questions US funds often raise. As a startup funding legal advisor in India, we act for founders and investors on CCPS, convertible notes and priced rounds, including FEMA pricing and filings for US and other foreign investors."], "offer": ["Term sheet review and negotiation", "Subscription and shareholders' agreement drafting", "Convertible notes, CCPS and SAFE-style instruments", "Private placement compliance under Section 42", "FEMA and RBI reporting for foreign investment", "Investor due diligence preparation"], "steps": [["Term sheet", "Terms reviewed, with commercial consequences explained."], ["Diligence prep", "Records cleaned up before the data room opens."], ["Definitive documents", "Agreements negotiated and finalised."], ["Closing & filings", "Allotment, filings and FEMA reporting completed."]], "who": ["Founders raising seed to Series A", "Angel and venture investors", "Companies taking foreign investment", "Family offices investing in start-ups"], "faq": [["What should founders check before signing a term sheet?", "Before signing a term sheet, founders should check valuation and dilution, liquidation preference, anti-dilution, board and veto rights, vesting and exit clauses, and any exclusivity period. We explain how each term would play out in a down round."], ["Is foreign investment into an Indian start-up regulated?", "Yes. Foreign investment into an Indian start-up, including from US investors, must follow FEMA sector caps, entry routes and pricing rules, and the company files Form FC-GPR within 30 days of issuing shares. We confirm the route before the term sheet is signed."], ["Do you act for investors as well as founders?", "Yes. We act for founders or investors, but never for both sides on the same deal."]], "related": ["founder-agreements", "legal-documentation", "startup-incorporation"], "laws": ["Companies Act, 2013 (Sections 42 and 62)", "FEMA (Non-Debt Instruments) Rules, 2019", "FC-GPR reporting", "SEBI (AIF) Regulations, 2012", "Convertible notes for DPIIT start-ups"], "also": ["startup funding legal advisor India", "term sheet review lawyer", "shareholders agreement for startup India", "ccps and convertible note for startups", "foreign investment in indian startup fema", "fc-gpr filing for startup"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "founder-agreements", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "contract", "title": "Founder Agreements", "h1": "Founder Agreement Drafting Services in India", "mt": "Founder Agreement Drafting Services in India", "md": "Founders' agreement lawyers in India for start-ups: equity split, vesting with cliff, IP assignment, roles, deadlock and good and bad leaver terms.", "short": "founders’ agreements covering equity split, vesting, IP assignment, roles, deadlock and leaver terms.", "overview": ["A founders’ agreement records how co-founders share equity, responsibilities and decisions before the company grows and investors arrive. We draft founders’ agreements for Indian start-ups that set the equity split, a vesting schedule with a cliff, roles and time commitment, and who decides what, so disagreements are settled on paper rather than in court.", "Each agreement assigns all IP to the company, sets good leaver and bad leaver terms, buy-back rights and deadlock resolution, and adds confidentiality and reasonable restraints that are enforceable under Indian law. Where one founder lives in the US or abroad, we deal with FEMA rules on their shareholding and with how the agreement fits a later US flip. We draft each founders agreement in India to cover equity split, vesting, roles, IP assignment, exits and deadlock, for co-founders based in India and the US."], "offer": ["Equity split and vesting schedule with cliff", "Roles, responsibilities and time commitment", "IP assignment to the company", "Decision-making, reserved matters and deadlock", "Good leaver, bad leaver and buy-back terms", "Confidentiality and reasonable restraints"], "steps": [["Founder interviews", "Each founder’s expectations are gathered separately."], ["Term sheet", "The key terms are agreed in plain language."], ["Drafting", "The agreement is drafted and aligned with the Articles of Association."], ["Signing & stamping", "The agreement is executed and stamped under the state Stamp Act so it can be enforced."]], "who": ["Co-founders at formation", "Founders adding a new partner", "Companies preparing for investment", "Family-run ventures"], "faq": [["Why do co-founders need a written agreement from day one?", "Co-founders need a written founders’ agreement from day one because equity, roles and exits are far harder to agree once the company has value or the relationship is strained. Investors also expect one before they invest."], ["What is vesting and why does it matter?", "Vesting means founders earn their shares over time, usually four years with a one-year cliff. It protects the company and the other founders if someone leaves early."], ["Are non-compete clauses enforceable in India?", "Post-exit non-compete clauses are generally unenforceable in India under Section 27 of the Indian Contract Act, 1872. Restrictions during the engagement, confidentiality and non-solicitation terms are more likely to be upheld, and we draft accordingly."]], "related": ["startup-incorporation", "investor-funding-advisory", "legal-documentation"], "laws": ["Indian Contract Act, 1872", "Section 27 (restraint of trade)", "Companies Act, 2013 (Articles)", "Indian Stamp Act, 1899", "Copyright Act, 1957 (Section 19 assignment)"], "also": ["founders agreement India", "co-founder agreement draft", "founder vesting schedule India", "equity split between co-founders", "good leaver bad leaver clause", "founders agreement for us and India cofounders"], "cta": "Get Your Free IP/Startup Consultation"}, {"slug": "startup-compliance", "group": "ipr", "parent": "ipr-startup-advisory", "expert": "ritu", "title": "Compliance for Start-ups", "h1": "Start-up Compliance Services in India", "mt": "Start-up Compliance Services in India | Juris Consultants", "md": "Startup compliance in India: ROC filings, board meetings, GST, TDS, income tax, PF and ESI on one calendar, plus FEMA filings for US-backed start-ups.", "short": "start-up compliance: ROC filings, board meetings, GST, TDS, income tax, PF and ESI on one calendar.", "overview": ["Start-up compliance in India covers the filings a young company must make under company law, tax and labour law, starting in its first year. We run a single compliance calendar for ROC annual filings (AOC-4 and MGT-7), board and general meetings, auditor appointment, director KYC, GST, TDS and income tax, so penalties and late fees never pile up.", "We also register and file for PF once you reach 20 employees, ESI from 10, shops and establishment and professional tax. Before a fundraise, we run a compliance health check, because investors’ due diligence will find any gap. For Indian subsidiaries of US start-ups, we coordinate with the US team on FEMA reporting and annual FLA returns. Our startup compliance checklist for India covers ROC filings, board meetings, GST and TDS returns, PF and ESI, the POSH policy and DPIIT recognition, so nothing is missed in the first three years."], "offer": ["ROC annual filings: AOC-4 and MGT-7/MGT-7A", "Board and general meeting calendar and minutes", "Auditor appointment (ADT-1) and director KYC", "INC-20A commencement of business filing", "GST, TDS and income tax calendar", "PF, ESI and shops-and-establishment compliance", "Compliance health check before fundraising"], "steps": [["Health check", "Existing filings and registers reviewed for gaps."], ["Calendar setup", "Every due date mapped to one calendar."], ["Ongoing filings", "Filings prepared, reviewed and submitted on time."], ["Investor readiness", "Registers and records kept diligence-ready."]], "who": ["Start-ups in their first year", "Companies catching up on filings", "Funded start-ups with investor reporting", "Foreign-owned Indian subsidiaries"], "faq": [["What compliances apply to a start-up in its first year?", "In its first year, a start-up company in India must appoint its first auditor within 30 days, hold its first board meeting, file the commencement of business form (INC-20A) within 180 days, keep statutory registers, and file annual accounts, returns and director KYC. Tax and labour registrations follow as you grow and hire."], ["What happens if we miss ROC filings?", "Missed ROC filings attract an additional fee of ₹100 per day per form, and continued default can lead to director disqualification and problems in investor due diligence. We help regularise past defaults."], ["Can you take over compliance from a previous provider?", "Yes. We start with a compliance health check, regularise any defaults and then move your company onto a single compliance calendar."]], "related": ["startup-incorporation", "legal-documentation", "gst-registration-returns"], "laws": ["Companies Act, 2013", "ROC forms AOC-4 and MGT-7/7A", "Code on Social Security, 2020", "Shops and Establishments Acts", "DPIIT Startup India"], "also": ["startup compliance checklist India", "annual compliance for private limited company", "roc filing aoc-4 and mgt-7", "compliance for startups in first year", "pf and esi registration for startup", "compliance for indian subsidiary of us startup"], "cta": "Get Your Free IP/Startup Consultation"}], "EXPERTS": {"shashank": {"name": "Shashank Pashine", "role": "Co-Founder & Head", "named": true, "text": "8+ years in corporate legal, secretarial, restructuring, due diligence, corporate governance, foreign collaboration and JV work, capital market transactions, RBI and IPR laws. Represents entities before the High Court, NCLT and NCLAT. Associate Member of ICSI (All India Rank 20); M.Com, B.Com, LLB."}, "ritu": {"name": "Ritu Panchal", "role": "Co-Founder & Head", "named": true, "text": "Practising Company Secretary and qualified lawyer. Advises business owners, start-ups and large corporations on establishing US operations, with a focus on contract law, business law, capital market law, M&A, and operating, partnership and JV agreements."}, "litigation": {"name": "Litigation Counsel", "role": "Advocate, Supreme Court of India", "named": false, "text": "Drafts and negotiates infrastructure contracts (EPC, item rate, BOT, BOOT), with strong practice in IPR law and general commercial litigation, including contracts valued above ₹1,000 crore."}, "indirect": {"name": "Indirect Tax Specialist", "role": "GST, Customs & Excise", "named": false, "text": "7+ years across GST, service tax, VAT, excise and customs. Previously with Ernst & Young (statutory audit) and S.P. Nagrath & Co. LLP, New Delhi, where they led the indirect tax team for 3+ years."}, "contract": {"name": "Senior Corporate & Contract Lawyer", "role": "Contracts & International Business Law", "named": false, "text": "6+ years negotiating contracts and advising on international business law, including incorporating and documenting early-stage start-ups through to investment."}, "ca": {"name": "Taxation & Audit Team", "role": "Chartered Accountants (ICAI)", "named": false, "text": "Chartered Accountants handling income tax, corporate tax, audit and assurance work, working alongside our company law and litigation teams on the same matter."}}, "GLOSSARY": [["ROC (Registrar of Companies)", "The authority under the Ministry of Corporate Affairs where companies and LLPs are registered and where annual accounts and returns are filed under the Companies Act, 2013."], ["MCA (Ministry of Corporate Affairs)", "The ministry that administers the Companies Act, 2013 and the LLP Act, 2008. Filings are made through the MCA21 portal."], ["NCLT (National Company Law Tribunal)", "The tribunal that hears company law matters including mergers and schemes, oppression and mismanagement, and corporate insolvency under the Insolvency and Bankruptcy Code."], ["NCLAT (National Company Law Appellate Tribunal)", "The appellate forum for orders of the NCLT. Its orders can be taken on appeal to the Supreme Court of India."], ["SAT (Securities Appellate Tribunal)", "The tribunal that hears appeals against orders of SEBI and certain other securities-market regulators."], ["SEBI (Securities and Exchange Board of India)", "India's securities-market regulator, which regulates listed companies, public issues, takeovers, mutual funds and intermediaries."], ["FEMA (Foreign Exchange Management Act, 1999)", "The law governing foreign exchange transactions, foreign investment into India and overseas investment by Indian residents."], ["FDI (Foreign Direct Investment)", "Investment by a non-resident into an Indian company. Permitted sectors, caps and routes (automatic or government approval) are set by the FDI policy and the FEMA (Non-debt Instruments) Rules, 2019."], ["ODI (Overseas Direct Investment)", "Investment by an Indian entity in a foreign entity, governed by the Foreign Exchange Management (Overseas Investment) Rules, 2022 and reportable to the RBI through an authorised dealer bank."], ["GST (Goods and Services Tax)", "India's indirect tax on the supply of goods and services, administered under the CGST Act, 2017 and corresponding state and integrated tax laws."], ["TDS (Tax Deducted at Source)", "Tax that a payer deducts from specified payments (salary, contractor payments, rent and others) and deposits with the government on the payee's behalf."], ["DTAA (Double Taxation Avoidance Agreement)", "A treaty between two countries that allocates taxing rights and provides relief, such as lower withholding rates or credit for foreign tax paid. India has DTAAs with more than 90 countries, including the United States."], ["ESOP (Employee Stock Option Plan)", "A scheme under which employees receive the right to buy company shares at a fixed price after vesting, commonly used by start-ups to attract and retain talent."], ["SHA (Shareholders' Agreement)", "A contract among a company's shareholders covering governance, transfer restrictions, exit rights, anti-dilution and deadlock resolution."], ["SPA (Share Purchase Agreement)", "The definitive agreement for the sale of shares, setting price, conditions precedent, warranties, indemnities and closing mechanics."], ["Term Sheet", "A usually non-binding summary of the key commercial terms of an investment or acquisition, which guides the definitive agreements that follow."], ["DPIIT Recognition", "Recognition by the Department for Promotion of Industry and Internal Trade under the Start-up India scheme, which gives eligible start-ups access to certain benefits."], ["SPICe+", "The MCA's integrated web form used to incorporate a company and, in the same filing, apply for DIN, PAN, TAN, GST, EPFO and ESIC registration and a bank account."], ["IBC (Insolvency and Bankruptcy Code, 2016)", "The law governing insolvency resolution and liquidation of companies, LLPs, partnership firms and individuals in India."], ["CIRP (Corporate Insolvency Resolution Process)", "The time-bound process under the IBC in which a corporate debtor is managed by a resolution professional while creditors consider resolution plans."], ["NBFC (Non-Banking Financial Company)", "A company registered with the RBI that lends or invests but does not hold a banking licence. NBFCs are regulated under the RBI Act, 1934."], ["DPDP Act, 2023", "India's Digital Personal Data Protection Act, 2023, which sets obligations for processing digital personal data, including notice, consent and data principal rights."]], "HOME_FAQS": [{"q": "What industries does Juris Consultants work with?", "a": "We work with businesses in technology, manufacturing, real estate, financial services, healthcare, consumer brands and start-ups across India and the US. Our teams are organised by area of law, so the same corporate, tax and compliance specialists serve each industry."}, {"q": "Do you handle both transactional and litigation matters?", "a": "Yes. Our corporate lawyers and litigation team work side by side in New Delhi, so a deal we document can be defended or enforced later by the same firm, before Indian courts, the NCLT or an arbitral tribunal."}, {"q": "Do you support foreign companies entering India?", "a": "Yes. We help US and other foreign companies enter India, from FDI structuring and company incorporation to FEMA filings, tax registrations, ongoing compliance and disputes, with support from our Singapore, Houston, New York and Dublin offices."}, {"q": "Where are your offices located?", "a": "Our head office is in New Delhi, India, with further offices in Noida, Pune, Singapore, Houston/Katy and New York (USA) and Dublin (Ireland)."}, {"q": "How do I schedule an initial consultation?", "a": "Book through the form on our Contact page, call +91 11 4155 5096 or email contact@jurisconsultants.in. A lawyer or chartered accountant from the relevant practice team replies within one business day."}], "TESTIMONIALS": [{"name": "Sourabh Deorah", "tag": "Technology", "text": "Juris Consultants was invaluable in supporting our expansion into new markets, handling every structuring question with clarity."}, {"name": "Manish Sanwal", "tag": "Trade & Manufacturing", "text": "Their guidance on international trade regulations gave us the confidence to move ahead with a complex cross-border arrangement."}, {"name": "Vikram Singh", "tag": "Financial Services", "text": "Cost-effective, precise advice that resolved a difficult merger dispute faster than we expected."}]};
var SERVICES = PAY.AREAS.map(function(a){a.img=IMG[a.imgk];return a;});
var SUBS = PAY.SUBS, EXPERTS = PAY.EXPERTS, GLOSSARY = PAY.GLOSSARY, HOME_FAQS = PAY.HOME_FAQS, TESTI = PAY.TESTIMONIALS;
HOME_FAQS = HOME_FAQS.concat([{"q": "How long does it take to register a private limited company in India?", "a": "Registering a private limited company in India usually takes 7 to 15 working days through the MCA SPICe+ form, once digital signatures, name approval and documents are ready. PAN, TAN, EPFO and ESIC registrations are issued with the certificate of incorporation."}, {"q": "What annual ROC filings does a private limited company need?", "a": "A private limited company in India files its financial statements in Form AOC-4 within 30 days of the AGM, its annual return in Form MGT-7 (MGT-7A for small companies) within 60 days of the AGM, and DIR-3 KYC for every director each year. Late filings attract an additional fee of ₹100 per day per form."}, {"q": "When is GST registration mandatory?", "a": "GST registration in India is mandatory once aggregate turnover crosses ₹40 lakh for suppliers of goods or ₹20 lakh for service providers, with lower limits in special category states. Inter-state suppliers of goods and most e-commerce sellers must register regardless of turnover."}, {"q": "How long does trademark registration take in India?", "a": "Trademark registration in India typically takes 12 to 18 months where there is no objection or opposition. You can use the ™ symbol from the date of filing and ® once the mark is registered. Protection lasts 10 years and can be renewed indefinitely."}, {"q": "Can a foreign company invest in India without government approval?", "a": "Yes. In most sectors, foreign companies, including US companies, can invest in India under the automatic FDI route without prior approval. Some sectors, and investors from countries sharing a land border with India, need government approval. The Indian company reports the share allotment to the RBI in Form FC-GPR within 30 days."}, {"q": "When can a creditor file an insolvency case before the NCLT?", "a": "A creditor can file an insolvency case before the NCLT under the Insolvency and Bankruptcy Code, 2016 once a default of ₹1 crore or more has occurred. An operational creditor must first serve a demand notice and allow 10 days for payment or a dispute."}, {"q": "What benefits do DPIIT-recognised start-ups get?", "a": "DPIIT-recognised start-ups in India can claim a Section 80-IAC tax holiday on profits for 3 consecutive years out of their first 10, subject to Inter-Ministerial Board approval. They also get self-certification under several labour and environment laws, and fast-tracked patent filing with up to 80% lower fees."}]);
function area(slug){return SERVICES.filter(function(x){return x.slug===slug;})[0];}
function sub(slug){return SUBS.filter(function(x){return x.slug===slug;})[0];}
function svcBy(slug){return area(slug)||sub(slug);}
/* SEO URLs: practice areas live at /practice-areas/<slug>, services at /services/<slug> */
var PA_URL={"corporate-transaction-advisory": "corporate-transactions", "company-law-secretarial-compliances": "company-law-compliance", "litigation-dispute-resolution": "litigation", "mergers-acquisitions": "mergers-acquisitions", "contracts-drafting-negotiation": "contract-drafting", "taxation-compliance-advisory": "taxation", "accounting-auditing-assurance": "audit-assurance", "ipr-startup-advisory": "ipr-startup", "insolvency-resolution-services": "insolvency-ibc", "global-business-setup": "global-business-setup", "risk-assurance-due-diligence": "due-diligence", "india-entry-services-business-setup": "india-business-setup", "nbfc-fintech-advisory-services": "nbfc-fintech"}, SV_URL={"income-tax-compliance": "income-tax-filing", "gst-registration-returns": "gst-registration", "tax-planning": "tax-planning", "tax-advisory": "tax-advisory", "corporate-tax": "corporate-tax", "tds-compliance": "tds-filing", "international-taxation": "international-tax", "tax-litigation-support": "tax-litigation", "trademark-registration": "trademark-registration", "copyright-registration": "copyright-registration", "patent-filing": "patent-filing", "design-registration": "design-registration", "ip-protection": "ip-protection", "startup-incorporation": "company-registration", "legal-documentation": "startup-legal-documents", "investor-funding-advisory": "startup-funding", "founder-agreements": "founders-agreement", "startup-compliance": "startup-compliance"};
function pubSlug(k){return PA_URL[k]||SV_URL[k]||k;}
function hrefOf(k){return '#/services/'+pubSlug(k);}
function pathOf(k){return 'services/'+pubSlug(k)+'/';}
function fromPub(p){var k;for(k in PA_URL){if(PA_URL[k]===p)return k;}for(k in SV_URL){if(SV_URL[k]===p)return k;}return null;}

/* One Services section: practice areas and specialist services merged into six groups.
   The order matches the six objects on the home-page desk (HQ_SIT) and step 3 of the guide. */
var SVC_GROUPS=[
  {k:'setup',t:'Business Setup & Entry',d:'Register a company in India, enter India from abroad, or take an Indian business overseas.',
   list:['startup-incorporation','india-entry-services-business-setup','global-business-setup'],also:['founder-agreements','startup-compliance','trademark-registration']},
  {k:'tax',t:'Tax, GST & Accounts',d:'Income tax, GST, TDS, corporate and international tax, audit and accounts, and representation when the department disagrees.',
   list:['taxation-compliance-advisory','gst-registration-returns','income-tax-compliance','tds-compliance','corporate-tax','tax-planning','tax-advisory','international-taxation','tax-litigation-support','accounting-auditing-assurance'],also:[]},
  {k:'ip',t:'Brand & IP Protection',d:'Trademark, copyright, patent and design registration, with enforcement against infringement and counterfeits.',
   list:['ipr-startup-advisory','trademark-registration','copyright-registration','patent-filing','design-registration','ip-protection'],also:['legal-documentation']},
  {k:'disputes',t:'Disputes & Insolvency',d:'Commercial litigation, arbitration, recovery and insolvency matters before courts, the NCLT and tribunals.',
   list:['litigation-dispute-resolution','insolvency-resolution-services'],also:['tax-litigation-support','ip-protection','contracts-drafting-negotiation']},
  {k:'deals',t:'Deals, Contracts & Funding',d:'Transactions, M&A, due diligence, commercial contracts, founder agreements and investor documents.',
   list:['corporate-transaction-advisory','mergers-acquisitions','risk-assurance-due-diligence','contracts-drafting-negotiation','legal-documentation','founder-agreements','investor-funding-advisory'],also:[]},
  {k:'compliance',t:'Compliance & Regulation',d:'ROC filings, board records, start-up compliance calendars, and RBI rules for NBFC and fintech companies.',
   list:['company-law-secretarial-compliances','startup-compliance','nbfc-fintech-advisory-services'],also:['tds-compliance','gst-registration-returns','risk-assurance-due-diligence']}
];
/* overview pages: they introduce a whole group, so they come first in it */
var SVC_LEAD={'taxation-compliance-advisory':1,'ipr-startup-advisory':1};
SUBS.forEach(function(s){var p=area(s.parent);s.pn=p;s.cat=p.cat;s.mark=p.mark;s.img=p.img;s.n=p.n;s.lab=p.title;});
/* every service, in menu order, with its number and group */
var ALL_SVC=[];
SVC_GROUPS.forEach(function(g){g.list.forEach(function(k){var s=svcBy(k);s.g=g;s.lab=g.t;s.short=s.short.charAt(0).toUpperCase()+s.short.slice(1);ALL_SVC.push(s);s.n=(ALL_SVC.length<10?'0':'')+ALL_SVC.length;});});
window.JC_NEEDS=SVC_GROUPS.map(function(g){return g.k;}); /* for the desk items and the Confused? button */
function groupHref(g){return '#/services?to=sv-'+g.k;}
/* a different, relevant photo for every service page */
var SVC_IMG={"taxation-compliance-advisory": "1586486855514-8c633cc6fd38", "nbfc-fintech-advisory-services": "1563986768609-322da13575f3", "income-tax-compliance": "1554224154-26032ffc0d07", "gst-registration-returns": "1556745757-8d76bdb6984b", "tax-planning": "1579621970563-ebec7560ff3e", "tax-advisory": "1517245386807-bb43f82c33c4", "corporate-tax": "1507679799987-c73779587ccf", "tds-compliance": "1553729459-efe14ef6055d", "international-taxation": "1580048915913-4f8f5cb481c4", "tax-litigation-support": "1589391886645-d51941baf7fb", "trademark-registration": "1558655146-d09347e92766", "copyright-registration": "1455390582262-044cdead277a", "patent-filing": "1581091226825-a6a2a5aee158", "design-registration": "1561070791-2526d30994b5", "ip-protection": "1593115057322-e94b77572f20", "startup-incorporation": "1559136555-9303baea8ebd", "legal-documentation": "1434030216411-0b793f4b4173", "investor-funding-advisory": "1526304640581-d334cdbbf45e", "founder-agreements": "1600880292203-757bb62b4baf", "startup-compliance": "1532619675605-1ede6c2ed2b0"};
SERVICES.concat(SUBS).forEach(function(s){if(SVC_IMG[s.slug])s.img=SVC_IMG[s.slug];});
function ini2(n){return n.split(/\s+/).filter(function(w){return /^[A-Za-z]/.test(w);}).map(function(w){return w[0];}).slice(0,2).join('').toUpperCase();}
var EX_PH={'Shashank Pashine':'shashank-pashine','Ritu Panchal':'ritu-panchal'};
function expertBox(k,label){var e=EXPERTS[k];return '<div class="expert" data-reveal>'+(EX_PH[e.name]?'<div class="ex-ph"><img src="/assets/images/team/'+EX_PH[e.name]+'.png" alt="'+e.name+', '+e.role+'" loading="lazy" decoding="async"></div>':'<div class="mono">'+ini2(e.name)+'</div>')+'<div><span class="eyebrow">'+label+'</span><h3>'+e.name+'</h3><span class="role">'+e.role+'</span><p>'+e.text+'</p></div></div>';}
function setSchema(arr){var el=document.getElementById('ld-dyn');if(el)el.remove();if(!arr||!arr.length)return;el=document.createElement('script');el.type='application/ld+json';el.id='ld-dyn';el.textContent=JSON.stringify({'@context':'https://schema.org','@graph':arr});document.head.appendChild(el);}
function faqLD(f){return {'@type':'FAQPage','mainEntity':f.map(function(x){return {'@type':'Question','name':x[0],'acceptedAnswer':{'@type':'Answer','text':x[1]}};})};}
function bcLD(items){return {'@type':'BreadcrumbList','itemListElement':items.map(function(it,i){return {'@type':'ListItem','position':i+1,'name':it[0],'item':it[1]};})};}
function svcLD(name,url,desc){return {'@type':'Service','name':name,'serviceType':name,'url':url,'description':desc,'areaServed':{'@type':'Country','name':'India'},'provider':{'@type':'LegalService','name':'Juris Consultants Private Limited','url':SITE+'/'}};}

/* Fourth value 1 = leadership. Profiles marked PLACEHOLDER are made-up text: replace before going live. */
var TEAM = [
 [
 "Shashank Pashine",
 "Co-Founder & Head",
 "Co-Founder and Head of Juris Consultants Private Limited. He has immense knowledge and over 8 years of experience in Corporate Legal, Secretarial, Corporate Restructuring, Due Diligence, Corporate Governance Labour Law, Compliance Audit, foreign collaboration and joint venture services, Capital Market Transaction, Reserve Bank of India and Intellectual Property Laws. Representing the Entities before High Court, NCLT, NCLAT and other judicial authorities related to various matter.",
 1,
 "Litigations and appeals in District Courts or High Courts. He also drafted and vetted number of policies, agreements and contracts like, Shareholders Agreement, Share Subscription Agreement, Collaboration Agreement, employment contracts and day to day policies etc. He is an associate member of the Institute of Company Secretaries of India (ICSI) (All India Rank 20) and obtained Masters Degree in Commerce (M.Com), Bachelors Degree in Commerce (B.Com) and Bachelors Degree in Law (LL.B). Before starting his practice he was in employment and holding position of Company Secretary with various Corporate Houses including Capital India Finance Limited, Orris Group, Wave Group etc. to handle corporate matters including Right Issue, Preferential issue, ESOP, NHB Compliances and other advisory matters."
 ],
 [
 "Ritu Panchal",
 "Co-Founder & Head",
 "Co-Founder and Head of Juris Consultants Private Limited. She is a practising Company Secretary and a qualified lawyer. She is passionate about business legislation. She has represented numerous business owners, start-ups, small businesses, and large corporations regarding the establishment of operations in the United States and all across the world,",
 1,
 "You can trust her when it comes to Contract Law, Business Law, and Capital Market Law issues. She has knowledge of business creation, corporate mergers and acquisitions, operating agreements, partnership agreements, joint venture agreements, capital and equity planning, joint venture agreements and employment law difficulties. She has more than six years of expertise negotiating contracts, conducting business operations, and dealing with international legislation. You can get in contact with her if you’re seeking for a specialist who can help with the drafting and comprehensive negotiations of your business-related contracts and agreements. Being a partner in the expansion of companies fascinates her. She has assisted numerous firms with everything from regulatory agency registration to various funding rounds. A select few of the start-up clients she incorporated a few years ago have surpassed all valuation thresholds. Before their initial public offering, Zomato ultimately bought one of them. She was fortunate in getting one of the startups she worked with into the “UNICORN CLUB.” She has a love for assisting business owners with the establishment of their enterprises and the reinforcement of those foundations through the development of innovative solutions to difficult legal or corporate business-related challenges. She is a qualified professional who can assist you with comprehensive discussions and resolution of your varied business demands. You can relieve her of the added responsibility, let her handle your legal requirements, and you can concentrate on running your business. She is a highly expressive person with a strong legal academic background who is also adept at performing legal research and creating legal papers."
 ],
 [
 "Rajiv Rustgi",
 "Co-Founder & Head – Strategy",
 "Co-Founder & Head – Strategy of Juris Consultants Private Limited. He is a Fellow member of the Institute of Chartered Accountants of India (ICAI) and has also obtained Bachelors Degree in Commerce with Honours from University of Delhi. He possesses over 27 years of rich experience in Secretarial, Corporate Restructuring, Due- Diligence, Merger & Acquisition, Corporate Governance, Financial Market, Compliance Audit, Foreign Collaboration, Joint Venture Services and Capital Market Transactions.",
 1,
 "Mr. Rajiv has been dealing with domestic & international clients and has been working with all the top law firms in India and abroad including, Shardul Amarchand Mangaldas & Co., AZB & Partners, Chandhiok & Associates, Cyril Amarchand Mangaldas & Co. for past 15 years. He possesses strong leadership and managerial skills and is catalyst in developing individual strength to move the organization forward. In addition, Mr. Rajiv also provide opinions and advisory in devising tax efficient structures, handling tax investigations, direct and indirect taxation and accounting issues. He also holds extensive record of making successful representations before various tax authorities and tribunals (including National Company Law Tribunal (NCLT) & National Company Law Appellate Tribunal (NCLAT). Mr. Rajiv works with a philosophy of partnering with the clients and not being a distant Service provider."
 ],
 [
 "Mohd Zafar",
 "Company Secretary (FCS)",
 "Mohd Zafar has immense knowledge and over 9 years of experience in Corporate Laws, Corporate Restructuring, Due Diligence, Secretarial, Cross Border Investment transactions, Corporate Governance, Compliance Audit, Capital Market Transactions, SEBI Takeovers, Listing of Securities at Stock Exchanges, SEBI Compounding. He has also handled matters pertaining to Merger & Acquisition, Issue of Securities, Right Issue, Preferential Issue and dealing with the Stock Exchanges, regulatory authorities and other advisory matters for listed entities. He was also involved in global business set up services, resolving complex corporate structuring issues, rendering strategic advices and approvals under different laws. He is also practicing in the newly enacted Insolvency and Bankruptcy Code of India.",
 0,
 "He is a fellow member of the Institute of Company Secretaries of India (ICSI), holds Bachelors Degree in Commerce (B.Com) and pursuing Bachelors Degree in Law (LL.B). Before starting his practice he was working as Company Secretary and Compliance Officer and was holding position of Head – Compliance Department of large listed conglomerate and was responsible for all secretarial and legal matters."
 ],
 [
 "Shubhra Gulati",
 "Chartered Accountant – Indirect Tax",
 "Shubhra Gulati has immense knowledge and over 7 years of rich experience in Indirect Tax matters related to GST, Service Tax, Delhi VAT, Excise and Customs. She has earlier worked with Ernst and Young LLP where she was in Statutory Audit division and later worked with S.P. Nagrath & Co. LLP, New Delhi, where she was leading the Indirect Tax team for more than 3 years. She is a hard-working, team-oriented individual with commendable leadership skills at the young age of 27. She handles advisory, compliances, structuring, restructuring, due-diligences, health- checkups and representation before authorities in Indirect Tax matters, matters related to conflicts and congruence between corporate laws and taxation laws.",
 0,
 "She has been dealing with domestic and international clients for past five years and has extensive experience in providing advisory as well as compliance services including tax litigation at various levels. She is an associate member of the Institute of Chartered Accountants of India (ICAI), holds Bachelors Degree in Commerce (B. Com) and pursuing Bachelors Degree in Law (LL.B) from Faculty of Law, Delhi University."
 ],
 [
 "Niddhi",
 "Legal – Contracts &amp; Litigation",
 "Niddhi has been involved in various civil and criminal cases, review, draft and negotiation of contracts, vetting and finalizing of agreements like Master Service Agreement, Consortium Agreement, Tripartite agreements joint venture agreements, shareholders agreement, share purchase agreement, subcontractor agreement, outsourcing agreements, business transfer agreement, equipment purchase and leasing agreements, system installation agreements, consultancy agreement and termination agreement. Have experience of drafting agreements for various real-estate and construction companies such as Concessionaire Agreements, EPC Contracts, Licensing Agreements, Consignment Agreements, Design and Construction Agreements, Annual Maintenance Agreements, etc. creating mortgage, Permission to Mortgage and search of the title of property, MOUs, NDAs and Analyzing of documents, contract management and their legal implications,etc.",
 0,
 "consumer cases, matrimonial cases, company law matters, 138 Negotiable Instrument Act matters vetting and finalizing of agreements including Tripartite agreements with Banks, creating mortgage, permission to Mortgage and search of the title of property, MOUs, and analyzing of documents, contract management and their legal implications etc., to acquire of the land and following the procedure for land use change."
 ],
 [
 "Vikas Gupta",
 "Advocate, Supreme Court of India",
 "A versatile lawyer with years of substantial experience in drafting, vetting and negotiating Infrastructure Contracts including EPC, Item Rate, BOT, BOOT etc., strong in IPR Law, General Commercial Contracts and Litigation. A lawyer committed to providing business friendly and practical legal solutions and having valuable experience from contractor’s perspective and Owner’s perspective. Tenders: Reviewed a large number of Tender Documents of major projects (including EPC, Item Rate, EPCM, DEPC, FEED, Detailed Engineering Services, PMC etc.). Actively advised bidding teams on legal strategy and risk mitigation. Independently and successfully negotiated major contracts of value upwards of 130 Million Euro (Rs.1000 Crores).",
 0,
 "Post Award: Proactively assisted project management teams in contract management of complex construction contracts. Project Procurement and Subcontracting: Drafted ubcontracts to effectively flow down risk to subcontractors, drafted, vetted and negotiated vendor contracts. Project Claims: Helped identify claims early, drafted claims, participated in DAB proceedings under FIDIC, Drafted Arbitration claims, assisted external counsel during arbitration and court proceedings. REAL ESTATE: Hands on knowledge of land procurement, real estate development, leasing etc. Well acquainted with the land laws of Maharashtra, and North India. IPR : Well acquainted with the law relating to Trademarks, Copyright, Designs, Patents, Trade Secrets etc. Appeared as main counsel in important IPR litigation before the trial courts, High Court and the Intellectual Property Appellate Board (IPAB) Substantial prior experience as a litigating lawyer in Indian courts, practiced in the trial courts the High Court and the Supreme Court."
 ],
 [
 "Tanuj Goyal",
 "Chartered Accountant – Taxation",
 "Tanuj Goyal is an associate member of ICAI having more than 7.5 years of rich experience in providing end-to-end solutions in direct & indirect taxation, developing and implementing financial systems, devising strategies, processes and controls, and establishing accounting functions and systems. He specializes in devising tax efficient structures, handling tax investigations and providing GST advisory.",
 0,
 "He has been dealing with domestic and international clients for several years and has extensive experience in providing advisory as well as compliance services including tax litigation at various levels. He holds Bachelor’s Degree in Commerce (B.Com) and Masters Degree in Commerce (M.Com)."
 ],
 [
 "Manu T.R",
 "Advocate-on-Record, Supreme Court of India",
 "An Advocate on Record at the Supreme Court of India since last ten years. Representing clients in a wide range of civil, criminal, constitutional, arbitration (domestic and international) and election matters under the original, appellate, and extraordinary jurisdiction of the Supreme Court of India. Practicing before regulatory authorities and national tribunals like Competition Commission of India, National Company Law Tribunal, National Company Law Appellate Tribunal, National Consumer Disputes Redressal Commission, etc.",
 0,
 "Having a vast experience of providing legal services in real estate and construction industries including Sale & Purchase, Commercial Leases & Licenses, Conveyancing, Property Management & Maintenance Contracts, Mortgages, Investigations of Land Title, and advice on structuring real estate investments. Well versed with Corporate Laws including issues pertaining to Mergers and Acquisitions, and Joint Venture Agreements. He also has a complete grip on the subject of Civil and Criminal Appellate Jurisdiction of the High Courts and the Supreme Court of India."
 ],
 [
 "Gagan Deep Mehta",
 "Advocate – Litigation &amp; Transactions",
 "Gagan Deep Mehta has immense knowledge and over 22 years of rich experience encompassing both litigation and transactional (non-litigation) work, and overall professional experience of over 31 years. transactional experience includes review and drafting of agreements, contracts and documents of all sorts, as well as legal research; whereas courtroom experience covers both civil and criminal trials relating to matters involving contracts, real estate, Cyber Law, Internet, e-Commerce, Loan, Debt Recovery, Lien, Intellectual Property, Labour Disputes, Consumer Disputes, commercial issues, penal offences (Fraud, Cheating, Forgery, Cheque Dishonour, etc.), Civil and Criminal Writs, Legal Notice, Cease and Desist Notice, Demand Notice, etc. employment disputes, arbitration, mediation, conciliation, family law, etc.",
 0,
 "He is thoroughly conversant with the laws and legal procedures applicable to not only India but also various jurisdictions in the USA, the UK, Australia and Canada. Since 2007, he have been providing outsourced legal services to clients in these countries. Before starting practicing law, he held several management positions in different corporate organizations over a period of 9 years."
 ],
 [
 "Shruti Singh",
 "Corporate Legal &amp; Secretarial",
 "Shruti Singh has vast knowledge and over 4.5 years of experience in Corporate Legal, Secretarial, Corporate Listing, Corporate Restructuring, Due Diligence, Labour Laws, and Compliance Audit. She deals with various authorities like Registrar of Companies (ROC), Regional Director (RD), Ministry of Corporate Affairs (MCA), Securities Exchange Board of India (SEBI), Stock Exchanges, Reserve Bank of India (RBI) etc. She also drafted and vetted number of policies, agreements and contracts like, Shareholders Agreement, Share Subscription Agreement, Collaboration Agreement, employment contracts and day to day policies etc.",
 0,
 ""
 ],
 [
 "Rakesh Jain",
 "Finance, Audit &amp; International Taxation",
 "Rakesh is an experienced, dedicated and a committed professional with exceptional troubleshooting and persuasive skills. He is a result oriented and challenge driven professional with over thirty years of international experience in Corporate Accounting, General Ledger, MIS, Costing, International Taxation, Revenue Recognition, External and Internal Audit, CFO services, Financial Reporting and Analysis of Financial Statements.",
 0,
 "Rakesh has served in various executive, managerial and CFO positions with big conglomerates including Big-4 over three continents. He was the Founder Chairman of the very first US Chapter of ICAI in New York (2008-09) and was also the Co-Chair for Associated Chamber of Commerce (ASSOCHAM), USA Chapter in 2010-11. He served on International Affairs Committee of ICAI from 2008 to 2010. He is the primary author for a couple of books – ‘Employment Based Immigration to the United States – A Long Haul’ and ‘Totalization Agreement with USA will augment billions of dollars in India’s forex’."
 ],
 [
 "Ankur Dinesh Garg",
 "Technology &amp; AI Advisor",
 "Ankur Dinesh Garg is a seasoned technology professional with over 20 years of experience in various sectors such as eCommerce, Digital Internet Technology, Artificial Intelligence, Machine Learning, Big Data, Analytics, and more. He has worked in diverse sectors including Retail, Internet, Education, Robotics, Manufacturing, Marketing, HR, and Finance. Ankur has been part of many large-scale technology platforms like Magicbricks, Simplymarry.com, Naaptop.com, Homeshop18.com, FNP.com, Hotify Inc, Sonasoft Corporation, and has developed over 50+ Internet products and over 150+ AI bots across various sectors. Currently, he holds multiple positions including Artificial Intelligence Advisor at Multiple Enterprises, CTO & Chief of AI at NxtBot AI, Chief AI Officer at InnoBoon Technologies, and Advisor at StoryTribe. He is also an Angel Investor at Yatrikart and Space Aura, and Advisor & Board Member at Vrozart Group. Previously, he served as Chief of AI at Sonasoft, Chief Technology Officer at iamwire, and Chief of Artificial Intelligence and Founder & CEO at Hotify Inc. He was also a member of the Forbes Technology Council. Ankur holds a B Tech and M Tech in Mechanical Engineering and Computer Aided Design and Automation respectively from the Indian Institute of Technology, Bombay.",
 0,
 ""
 ]
 ];

var POSTS = [
 ['GST Registration Online India 2027: Complete Guide','8 Dec 2026','Tax','gst-registration-online-india-2027',IMG.finance],
 ['Business Compliance in India: How to Keep Track of Important Filing Deadlines','25 Nov 2026','Compliance','indian-business-compliance-filing-deadlines',IMG.desk],
 ['Setting Up a Business in India from the USA: How to Manage the Process Remotely','23 Nov 2026','Cross-border','setting-up-a-business-in-india-from-the-usa-how-to-manage-the-process-remotely',IMG.tower],
 ['International Taxation Advisory India: DTAA, Transfer Pricing and Cross-Border Tax Guide','20 Nov 2026','International Tax','international-taxation-advisory-india-dtaa-transfer-pricing-and-cross-border-tax-guide',IMG.meeting],
 ['How a Secretarial Audit Helped Identify Compliance Gaps in a Manufacturing Company','3 Nov 2026','Case Study','secretarial-audit-manufacturing-company',IMG.signing],
 ['How to Choose a Legal and Tax Advisor for Your Business','8 Sep 2026','Advisory','how-to-choose-legal-tax-advisor-for-business',IMG.handshake]
];

/* city, tag, time zone, address, what Google Maps looks up (an address, or a place's exact name on Google Maps) */
var OFFICES = [
 ['New Delhi','Head office','Asia/Kolkata','E-92, 1st Floor, South Extension Part-1','E-92, South Extension Part 1, New Delhi 110049'],
 ['Noida','India','Asia/Kolkata','Address to be confirmed','Noida, Uttar Pradesh'],
 ['Pune','India','Asia/Kolkata','Finswell, Office 101–104, Viman Nagar 411014','Finswell, Viman Nagar, Pune 411014'],
 ['Singapore','Asia-Pacific','Asia/Singapore','7500A Beach Road, The Plaza 199591','The Plaza, 7500A Beach Road, Singapore 199591'],
 ['Houston','United States','America/Chicago','10301 Northwest Fwy, Suite 314, TX 77092','10301 Northwest Fwy, Houston, TX 77092'],
 ['New York','United States','America/New_York','Address to be confirmed','New York, NY'],
 ['Dublin','Europe','Europe/Dublin','149 Dolphin Road, Drimnagh, D12 NH96','149 Dolphin Road, Drimnagh, Dublin 12, D12 NH96']
];

var ARROW='<span class="arr">→</span>';
function split(txt){ // word-split for headline reveals; keeps <em>
  if(window.JC_LANG) return txt; // whole sentences translate properly, single words do not
  var i=0;
  return txt.replace(/(<em>.*?<\/em>)|([^\s<]+)/g,function(m,em,w){
    if(em){return em.replace(/<em>(.*?)<\/em>/,function(_,inner){return '<em>'+inner.split(' ').map(function(x){return '<span class="w"><span style="--i:'+(i++)+'">'+x+'</span></span>';}).join(' ')+'</em>';});}
    return '<span class="w"><span style="--i:'+(i++)+'">'+w+'</span></span>';
  });
}
function crumbs(list){
  return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>'+list.map(function(c){return ' <span>/</span> '+(c[1]?'<a href="'+c[1]+'">'+c[0]+'</a>':c[0]);}).join('')+'</nav>';
}
function pageHero(eyebrow,title,lead,image,crumb){
  return '<section class="phero"><div class="bgimg" data-parallax="0.25">'+img(image,'',1600)+'</div><div class="container">'+crumbs(crumb)+
  '<div style="margin-top:46px"><span class="eyebrow" data-reveal>'+eyebrow+'</span><h1 class="split" data-split>'+split(title)+'</h1><p class="lead" data-reveal style="--d:.3s">'+lead+'</p></div></div></section>';
}
/* online booking page; the header button in the HTML above uses the same address */
var BOOK_URL='https://calendly.com/contact-jurisconsultants/juris-india-consultancy';
function ctaHref(s){return /^(Book|Schedule) /.test(s.cta||'')?'href="'+BOOK_URL+'" target="_blank" rel="noopener"':'href="#/contact?area='+s.slug+'"';}
function cta(){
  return '<section class="section" style="padding-top:0"><div class="container"><div class="cta" data-reveal="scale">'+
  '<svg class="rings" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="72"/><circle cx="100" cy="100" r="48"/></svg>'+
  '<div class="cta-txt"><span class="eyebrow">First conversation</span><h2>Tell us what is on your desk. <em>We will tell you where it stands.</em></h2>'+
  '<p>Share the facts and documents in confidence. A senior professional reviews them and comes back with the options, the likely timeline and the next step.</p></div>'+
  '<div class="cta-act"><a class="btn btn-gold" href="'+BOOK_URL+'" target="_blank" rel="noopener">Book a consultation '+ARROW+'</a><a class="btn btn-ghost" href="tel:+911141555096">Call +91 11 4155 5096</a></div></div></div></section>';
}
/* Home testimonials. The first three are the firm's existing quotes; entries marked s:1 are SAMPLE text written for the mockup:
   replace them with genuine, approved client feedback before going live. To use a real photo, add photo:'/assets/img/clients/name.jpg'. */
var TESTI15=[
 {n:'Sourabh Deorah',photo:'/assets/images/clients/sourabh-deorah.jpg',r:'Founder, technology company',q:TESTI[0].text,st:5,p:{sk:'#C68E64',hs:'side',hc:'#1E1612',sh:'#EEEDEB',bg:'#F6A293',bd:1}},
 {n:'Manish Sanwal',photo:'/assets/images/clients/manish-sanwal.jpg',r:'Director, trade & manufacturing',q:TESTI[1].text,st:5,p:{sk:'#B57B55',hs:'short',hc:'#151110',sh:'#8A3B34',bg:'#F59584',gl:1}},
 {n:'Vikram Singh',photo:'/assets/images/clients/vikram-singh.jpg',r:'Partner, financial services',q:TESTI[2].text,st:4.5,p:{sk:'#A86F4A',hs:'crop',hc:'#2A211C',sh:'#3E5A40',bg:'#F6A294',bd:1}},
 {s:1,n:'Co-founder, D2C skincare brand',photo:'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=320&h=384&fit=crop&crop=faces&q=70',r:'Bengaluru · Trademark & GST',q:'Juris filed our trademark applications, completed GST registration in three states and drafted our founder agreement in one engagement. Every filing was explained in plain language.',st:5,p:{sk:'#D3A07A',hs:'long',hc:'#2B1B14',sh:'#C46F5B',bg:'#F8B3A7',f:1}},
 {s:1,n:'VP Operations, US SaaS company',photo:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=320&h=384&fit=crop&crop=faces&q=70',r:'Houston · India entry',q:'Our Indian private limited company was incorporated, FEMA and RBI reporting completed and payroll compliant within weeks. The US to India set-up felt straightforward.',st:5,p:{sk:'#EBC3A3',hs:'side',hc:'#6B4A2E',sh:'#EDECEA',bg:'#E5DBD9'}},
 {s:1,n:'CFO, logistics group',photo:'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=320&h=384&fit=crop&crop=faces&q=70',r:'New Delhi · GST litigation',q:'They drafted a detailed reply to a GST show cause notice worth several crores. The demand was dropped at adjudication without a hearing.',st:4.5,p:{sk:'#A9724E',hs:'bun',hc:'#1A1310',sh:'#F2F1F0',bg:'#F6A294',f:1,gl:1}},
 {s:1,n:'Managing Director, auto components',photo:'https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=320&h=384&fit=crop&crop=faces&q=70',r:'Pune · Mergers & acquisitions',q:'Juris ran legal due diligence, negotiated the share purchase agreement and handled CCI and ROC filings through to closing. Sharp on detail, calm at the table.',st:5,p:{sk:'#C08660',hs:'short',hc:'#3A3330',sh:'#5A4A7A',bg:'#F7AEA2',bd:1,gl:1}},
 {s:1,n:'Head of Legal, Irish fintech',photo:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=320&h=384&fit=crop&crop=faces&q=70',r:'Dublin · Regulatory advisory',q:'Practical guidance on RBI payment rules and data protection for our India launch. They understood our regulatory position from the very first call.',st:5,p:{sk:'#F0CDB0',hs:'long',hc:'#A0522D',sh:'#2F5D5A',bg:'#DCE3DA',f:1}},
 {s:1,n:'Founder, edtech start-up',photo:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=384&fit=crop&crop=faces&q=70',r:'Gurugram · Start-up advisory',q:'From incorporation and DPIIT start-up recognition to our seed round term sheet and ESOP policy, one team handled it all. We never chased them for an update.',st:5,p:{sk:'#B98058',hs:'side',hc:'#1B1411',sh:'#EC3413',bg:'#F7AA9D'}},
 {s:1,n:'Owner, export house',photo:'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=320&h=384&fit=crop&crop=faces&q=70',r:'Ludhiana · Contract drafting',q:'Their review of an overseas distribution agreement flagged one-sided termination and arbitration clauses our team had missed. It saved us a costly dispute.',st:4.5,p:{sk:'#C9936B',hs:'long',hc:'#22170F',sh:'#7A3E55',bg:'#F8B3A7',f:1,gl:1}},
 {s:1,n:'Country Manager, German engineering firm',photo:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=320&h=384&fit=crop&crop=faces&q=70',r:'Pune · Transfer pricing',q:'Clear advice on transfer pricing documentation and converting our liaison office into a subsidiary. Meetings were short and decisions were easy.',st:5,p:{sk:'#F59786',hs:'crop',hc:'#141212',sh:'#EDEBE9',bg:'#E5DFDE',gl:1}},
 {s:1,n:'Director, Singapore fintech lender',photo:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=320&h=384&fit=crop&crop=faces&q=70',r:'Singapore · NBFC compliance',q:'They manage the RBI returns, board meetings and secretarial compliance of our Indian NBFC. We finally have a compliance calendar that works.',st:5,p:{sk:'#9E6844',hs:'bun',hc:'#120D0B',sh:'#2E6B5E',bg:'#F69F90',f:1}},
 {s:1,n:'Promoter, real estate developer',photo:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=320&h=384&fit=crop&crop=faces&q=70',r:'Noida · Insolvency & NCLT',q:'A tough recovery matter, handled firmly and fairly. Their IBC strategy before the NCLT brought the other side to a settlement within months.',st:4.5,p:{sk:'#B07650',hs:'crop',hc:'#2A2522',sh:'#4A4A4A',bg:'#F7A89A',bd:1}},
 {s:1,n:'Founder, UK consumer brand',photo:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=320&h=384&fit=crop&crop=faces&q=70',r:'London · India market entry',q:'Selling into India felt daunting. Juris mapped out import, labelling, BIS and GST rules so we could launch with confidence.',st:5,p:{sk:'#F2D2B8',hs:'bun',hc:'#EE5034',sh:'#8C4A3C',bg:'#F9C3BA',f:1}},
 {s:1,n:'CEO, D2C food brand',photo:'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=320&h=384&fit=crop&crop=faces&q=70',r:'Mumbai · Income tax & TDS',q:'Their income tax planning and TDS compliance cut our year-end stress in half. Quick on the phone, thorough on paper.',st:5,p:{sk:'#C48A62',hs:'short',hc:'#1C1512',sh:'#F2F1F0',bg:'#F8B2A5',bd:1}}
];
function tStars(v){
  var o='';for(var i=1;i<=5;i++){var f=v>=i?1:v>=i-.5?.5:0;
    o+='<svg viewBox="0 0 24 24"><defs><linearGradient id="hs'+i+'_'+f+'"><stop offset="'+(f*100)+'%" stop-color="var(--gold)"/><stop offset="'+(f*100)+'%" stop-color="transparent"/></linearGradient></defs><path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7Z" fill="url(#hs'+i+'_'+f+')" stroke="var(--gold)" stroke-width="1.3" stroke-linejoin="round"/></svg>';}
  return '<div class="tq2-stars" aria-label="'+v+' out of 5">'+o+'</div>';
}
function testiRow(){
  var cards=TESTI15.map(function(t){
    return '<figure class="tq2"><div class="tq2-ph">'+(t.photo?'<img src="'+t.photo+'" alt="'+t.n+'" loading="lazy">':'<span class="tq2-mono">'+ini2(t.n)+'</span>')+'</div>'+
      '<figcaption>'+tStars(t.st)+'<blockquote>\u201C'+t.q+'\u201D</blockquote><b>'+t.n+'</b><small>'+t.r+'</small>'+(t.s?'<i class="tq2-sample">Sample review</i>':'')+'</figcaption></figure>';
  }).join('');
  return '<div class="tqm" data-reveal><div class="tqm-track">'+cards+cards.replace(/<figure class="tq2"/g,'<figure class="tq2" aria-hidden="true"')+'</div></div>';
}
/* Hero visual: a finger taps the glowing scales; each tap turns the ring of legal services one step */
function heroTap(){
  var I={
   court:'<path d="M3 9.5 12 4l9 5.5M4.5 9.5h15M6 11v7M10 11v7M14 11v7M18 11v7M3.5 20.5h17"/>',
   gavel:'<path d="m13.5 4.5 6 6M11 7l6 6M14.5 5.5l-4 4M17.5 8.5l-4 4M12 10.5 4 18.5M3 21h9"/>',
   files:'<path d="M5 4h3.2v16H5zM10.4 4h3.2v16h-3.2zM15.8 4H19v16h-3.2zM5 8h3.2M10.4 8h3.2M15.8 8H19M3.5 20.5h17"/>',
   search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/>',
   deal:'<path d="M2.5 9.5 6 6.5l3 1.2 2.6-1.4 3 .6L21.5 10M5 15.5l2.6 2.6a1.4 1.4 0 0 0 2-2M8.2 13l3 3a1.4 1.4 0 0 0 2-2l-1.5-1.5M10.8 11.4l3 3a1.4 1.4 0 0 0 2-2L13 9.6M2.5 9.5 5 15.5M21.5 10l-3 5.5"/>',
   doc:'<path d="M6.5 3h8l4 4v14h-12z"/><path d="M14.5 3v4h4M9 11h7M9 14h7M9 17h5"/>',
   book:'<path d="M12 6.5C9.5 4.8 6.5 4.5 3 5v13c3.5-.5 6.5-.2 9 1.5 2.5-1.7 5.5-2 9-1.5V5c-3.5-.5-6.5-.2-9 1.5zM12 6.5v13"/>',
   people:'<circle cx="12" cy="6.5" r="2.4"/><circle cx="5.8" cy="8" r="2"/><circle cx="18.2" cy="8" r="2"/><path d="M8.6 19v-5.5a3.4 3.4 0 0 1 6.8 0V19M3.2 18.5v-4a2.6 2.6 0 0 1 4-2.2M20.8 18.5v-4a2.6 2.6 0 0 0-4-2.2"/>'};
  var keys=['court','gavel','files','search','deal','doc','book','people'];
  var nodes=keys.map(function(k,i){
    var a=(-90+45*i)*Math.PI/180, x=(50+40*Math.cos(a)).toFixed(2), y=(50+40*Math.sin(a)).toFixed(2);
    return '<span class="hx-node" style="left:'+x+'%;top:'+y+'%"><svg viewBox="0 0 24 24">'+I[k]+'</svg></span>';
  }).join('');
  var sparks='';for(var i=0;i<14;i++){var a=i*2.39,r=17+(i*7%12);sparks+='<i style="left:'+(50+r*Math.cos(a)).toFixed(1)+'%;top:'+(50+r*Math.sin(a)).toFixed(1)+'%;animation-delay:'+(i*.29%4).toFixed(2)+'s"></i>';}
  var scales='<svg class="hx-scales" viewBox="0 0 100 100"><path d="M50 14v62M30 84h40M38 76h24M22 28h56M50 14l-2 4h4z"/><path d="M22 28 11 54M22 28l11 26M78 28 67 54M78 28l11 26"/><path d="M8 54h28a14 9 0 0 1-28 0zM64 54h28a14 9 0 0 1-28 0z"/><circle cx="50" cy="12" r="3.2"/></svg>';
  var hand='<svg class="hx-hand" viewBox="0 0 260 420" aria-hidden="true"><defs>'+
    '<linearGradient id="hxSk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F0C4A2"/><stop offset=".45" stop-color="#D9A07A"/><stop offset="1" stop-color="#A86C4C"/></linearGradient>'+
    '<linearGradient id="hxFin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B57755"/><stop offset=".3" stop-color="#EDBE9B"/><stop offset=".6" stop-color="#DDA481"/><stop offset="1" stop-color="#9E6446"/></linearGradient>'+
    '<linearGradient id="hxNail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE3D6"/><stop offset="1" stop-color="#E9B7A0"/></linearGradient>'+
    '<linearGradient id="hxKn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7B391"/><stop offset="1" stop-color="#B27453"/></linearGradient>'+
    '<radialGradient id="hxHi" cx=".35" cy=".3" r=".6"><stop offset="0" stop-color="#FFE9D8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9D8" stop-opacity="0"/></radialGradient>'+
    '<linearGradient id="hxCuff" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D6CCCA"/></linearGradient>'+
    '<linearGradient id="hxSlv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAE8E6"/><stop offset="1" stop-color="#3F3131"/></linearGradient>'+
    '<filter id="hxBl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>'+
    '<filter id="hxBl2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>'+
    '<linearGradient id="hxFade" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="hxMask"><rect width="260" height="420" fill="url(#hxFade)"/></mask></defs>'+
    '<g mask="url(#hxMask)">'+
    /* sleeve and shirt cuff */
    '<path d="M86 360L222 334L246 420H92Z" fill="url(#hxSlv)"/>'+
    '<path d="M80 318L214 296L224 342L86 366Z" fill="url(#hxCuff)"/><path d="M84 344L220 320" stroke="#C0B3B0" stroke-width="1.2" opacity=".7"/>'+
    /* back of the hand */
    '<path d="M60 172C50 212 54 252 72 290L82 322L216 300C222 262 220 226 206 202C192 184 160 176 104 174Z" fill="url(#hxSk)"/>'+
    '<path d="M120 210C140 230 170 236 200 226" stroke="#9E6446" stroke-width="5" fill="none" opacity=".18" filter="url(#hxBl)"/>'+
    '<path d="M150 240C160 262 170 280 178 300M122 246C128 266 132 284 134 302" stroke="#B07A5C" stroke-width="2.4" fill="none" opacity=".22" filter="url(#hxBl2)"/>'+
    /* curled pinky, ring and middle fingers, back to front */
    '<path d="M168 190C172 172 192 168 202 180C210 190 208 206 200 218C192 226 176 226 170 214Z" fill="url(#hxKn)"/>'+
    '<path d="M136 174C140 152 166 148 178 160C188 172 186 192 178 206C168 218 146 218 138 204Z" fill="url(#hxKn)"/>'+
    '<path d="M100 166C102 140 132 132 148 146C160 158 158 182 150 198C140 214 112 214 102 198Z" fill="url(#hxKn)"/>'+
    '<ellipse cx="124" cy="152" rx="14" ry="8" fill="url(#hxHi)"/><ellipse cx="158" cy="164" rx="11" ry="6" fill="url(#hxHi)"/><ellipse cx="188" cy="182" rx="9" ry="5" fill="url(#hxHi)"/>'+
    '<path d="M104 196C118 206 136 206 150 196M140 202C152 210 166 210 178 202M170 212C180 218 192 218 200 212" stroke="#7E4A32" stroke-width="3" fill="none" opacity=".35" filter="url(#hxBl2)"/>'+
    /* index finger, pointing up */
    '<path d="M98 170L60 172C59 140 59 112 61 84C62 66 63 50 64 38C65 20 71 10 80 10C89 10 95 20 96 38C97 52 98 68 99 86C100 114 100 142 98 170Z" fill="url(#hxFin)"/>'+
    '<path d="M64 96C62 128 62 150 62 170" stroke="#8E5538" stroke-width="4" fill="none" opacity=".25" filter="url(#hxBl2)"/>'+
    '<path d="M74 24C73 60 74 110 76 160" stroke="#FFF1E6" stroke-width="5" fill="none" opacity=".28" filter="url(#hxBl)"/>'+
    '<path d="M68 20C70 13 90 13 92 20L93 42C87 47 73 47 67 42Z" fill="url(#hxNail)"/>'+
    '<path d="M68 42C74 47 86 47 93 42" stroke="#C98F76" stroke-width="1.3" fill="none"/>'+
    '<path d="M73 20C75 17 84 16 87 19" stroke="#fff" stroke-width="1.6" fill="none" opacity=".75" stroke-linecap="round"/>'+
    '<path d="M68 76Q80 80 94 76M67 82Q80 86 95 82M66 128Q80 133 96 128M66 134Q80 138 96 134" stroke="#8E5538" stroke-width="1.3" fill="none" opacity=".45"/>'+
    /* thumb tucked across the curled fingers */
    '<path d="M62 236C42 226 38 202 54 192C70 182 96 190 116 202C128 210 128 226 114 232C96 238 78 242 62 236Z" fill="url(#hxFin)"/>'+
    '<path d="M100 198C110 194 122 202 120 214C116 222 106 220 100 212Z" fill="url(#hxNail)" opacity=".9"/>'+
    '<path d="M58 232C76 238 96 236 112 230" stroke="#7E4A32" stroke-width="3" fill="none" opacity=".3" filter="url(#hxBl2)"/>'+
    '<path d="M54 196C66 190 84 192 100 198" stroke="#FFF1E6" stroke-width="3" fill="none" opacity=".35" filter="url(#hxBl2)"/>'+
    '</g></svg>';
  return '<div class="hx" aria-hidden="true"><div class="hx-stage">'+
    '<svg class="hx-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40"/></svg>'+
    '<div class="hx-orbit">'+nodes+'</div>'+
    '<svg class="hx-inner" viewBox="0 0 100 100"><circle class="a" cx="50" cy="50" r="22"/><circle class="b" cx="50" cy="50" r="19"/></svg>'+
    '<div class="hx-sparks">'+sparks+'</div>'+
    '<span class="hx-ripple"></span>'+scales+'</div>'+hand+'</div>';
}
/* "Most requested" — compact crowned tiles drifting left to right in a loop */
var CROWN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 1.8 7.5l5.7 4.3L12 4l4.5 7.8 5.7-4.3L21 18Z"/><rect x="3" y="19.3" width="18" height="2.2" rx="1"/><circle cx="12" cy="4" r="1.6"/><circle cx="1.8" cy="7.5" r="1.4"/><circle cx="22.2" cy="7.5" r="1.4"/></svg>';
function mostRequested(){
  var keys=['gst-registration-returns','trademark-registration','startup-incorporation','income-tax-compliance',
            'tds-compliance','corporate-tax','company-law-secretarial-compliances','contracts-drafting-negotiation','patent-filing',
            'copyright-registration','founder-agreements','investor-funding-advisory','startup-compliance','design-registration'];
  var cards=keys.map(function(k){return sub(k)||area(k);}).filter(Boolean).map(function(s){
    return '<a class="mr-card" href="'+hrefOf(s.slug)+'"><span class="mr-crown" title="Most requested">'+CROWN+'</span>'+img(s.img,s.title,600,s.mark)+
      '<div class="mr-body"><span class="mr-cat">'+(s.lab||'Service')+'</span><h3>'+s.title+'</h3><span class="mr-go">Explore '+ARROW+'</span></div></a>';
  }).join('');
  return '<div class="mr-marquee" data-reveal><div class="mr-track">'+cards+cards.replace(/<a class="mr-card"/g,'<a class="mr-card" aria-hidden="true" tabindex="-1"')+'</div></div>';
}
var HERO_LEAD={"corporate-transaction-advisory": "Corporate transaction lawyers in New Delhi for joint ventures, share purchase agreements, FDI and outbound investment, advising Indian promoters and US and other foreign companies from term sheet to closing.", "company-law-secretarial-compliances": "Company law and secretarial compliance services in India covering incorporation, ROC and MCA filings, board and shareholder resolutions, statutory registers and NCLT petitions, for Indian companies, LLPs and subsidiaries of US and other foreign groups.", "litigation-dispute-resolution": "Commercial litigation lawyers in New Delhi for contract, recovery, shareholder and partnership disputes before the Supreme Court, High Courts, NCLT, NCLAT and arbitral tribunals, including enforcement of foreign arbitral awards for US and other overseas clients.", "mergers-acquisitions": "Mergers and acquisitions lawyers in India for due diligence, deal structuring, share and asset purchase agreements, NCLT schemes, CCI and FEMA approvals and post-merger integration, acting for Indian and US buyers, sellers and investors.", "contracts-drafting-negotiation": "Contract drafting and review lawyers in New Delhi for commercial agreements, NDAs, service, supply, distribution, licensing and franchise contracts, with clear liability, indemnity and dispute clauses for Indian businesses and US companies contracting in India.", "taxation-compliance-advisory": "Tax consultants and tax lawyers in New Delhi for income tax, corporate tax, GST, TDS, transfer pricing and international tax, advising Indian companies, NRIs and US businesses on compliance, planning, notices and appeals.", "accounting-auditing-assurance": "Chartered accountants in New Delhi for statutory audit, tax audit, internal audit, book-keeping, accounts finalisation and forensic accounting, for Indian companies and the Indian subsidiaries of US and other foreign groups.", "ipr-startup-advisory": "Start-up and IP lawyers in New Delhi for trademark, patent, copyright and design registration, start-up incorporation, founders' agreements, ESOPs and investor documents, for Indian founders, US-based founders and foreign brands entering India.", "insolvency-resolution-services": "Insolvency lawyers in New Delhi for IBC applications under Sections 7, 9 and 10, the corporate insolvency resolution process, resolution plans, pre-packaged insolvency for MSMEs and liquidation before the NCLT and NCLAT, for Indian and foreign creditors.", "global-business-setup": "Setting up a company in the USA, Singapore, Ireland or the UAE from India: jurisdiction choice, incorporation, banking, ODI and FEMA compliance and transfer pricing, handled with our teams in New Delhi, Houston, New York, Singapore and Dublin.", "risk-assurance-due-diligence": "Due diligence services in India covering legal, financial, tax and regulatory reviews, anti-bribery and third-party risk checks, forensic investigations and litigation and encumbrance searches, for Indian and US investors, lenders and acquirers.", "india-entry-services-business-setup": "Business setup in India for foreign companies, from FDI route and entity choice to subsidiary, branch or liaison office registration, RBI and FEMA filings, tax registrations and payroll, with US clients supported from Houston and New York.", "nbfc-fintech-advisory-services": "NBFC registration consultants in India for RBI certificates of registration, NBFC takeovers, scale-based regulation, digital lending compliance, co-lending and payment aggregator licensing, for Indian founders and US and other foreign investors.", "income-tax-compliance": "Income tax return filing and compliance in India for companies, LLPs, firms, professionals and NRIs, covering advance tax, tax audit, AIS and 26AS reconciliation, refunds and notice replies under the Income-tax Act, 2025.", "gst-registration-returns": "GST registration and return filing services in India, covering new and multi-state registration, GSTR-1, GSTR-3B and GSTR-9, input tax credit reconciliation, e-invoicing, LUTs for exporters and replies to GST notices, handled by an indirect tax specialist.", "tax-planning": "Tax planning services in India for businesses, founders and investors, covering entity and holding structures, the choice of tax regime, capital gains, ESOPs, dividends and cross-border payments, planned before the transaction and documented to stand up to assessment.", "tax-advisory": "Tax advisory services in India with written opinions on transactions, structuring across income tax, GST and withholding, tax due diligence, transfer pricing and DTAA positions, for Indian businesses and US and other foreign companies operating in India.", "corporate-tax": "Corporate tax services in India covering ITR-6 computation and filing, the Section 115BAA decision, MAT, tax audit coordination, advance tax and scrutiny assessments, for Indian companies and the Indian subsidiaries of US and other foreign groups.", "tds-compliance": "TDS compliance services in India covering applicability by payment type, monthly deposits, quarterly returns in Form 24Q, 26Q and 27Q, Form 16 and 16A, TRACES corrections, and TDS on payments to US and other non-resident vendors with Form 15CA and 15CB.", "international-taxation": "International taxation advice for NRIs and cross-border businesses, covering DTAA relief, tax residency, permanent establishment risk, transfer pricing and Form 3CEB, withholding tax on remittances, and India–US, Singapore and Ireland treaty planning.", "tax-litigation-support": "Tax litigation lawyers in India for income tax and GST disputes, covering notice and show-cause replies, assessment proceedings, appeals to the CIT(A), ITAT and GST Appellate Tribunal, stay of demand, and High Court and Supreme Court tax matters.", "trademark-registration": "Trademark registration in India for start-ups, brands and businesses, covering clearance searches, class selection, TM-A filing, examination replies and hearings, opposition, renewal and licensing, plus Madrid Protocol filings to protect your brand in the US and other markets.", "copyright-registration": "Copyright registration in India for literary, artistic, musical and software works, with Copyright Office filing, objection replies, assignment and licence agreements, work-for-hire documents for teams and agencies, and infringement notices and takedowns.", "patent-filing": "Patent filing in India covering patentability searches, provisional and complete specification drafting, filing with the Indian Patent Office, examination replies, and PCT and national-phase filings, for inventors and start-ups protecting technology in India and the US.", "design-registration": "Design registration in India to protect the shape, pattern and look of your products, with novelty searches, representation drawings, Locarno classification, Design Office filing, objection replies, renewals and infringement notices.", "ip-protection": "Intellectual property protection for start-ups and growing companies, covering IP audits, portfolio strategy, assignments from founders and contractors, licensing and technology transfer, trade secrets, IP due diligence and enforcement in India.", "startup-incorporation": "Company registration in India for start-ups, covering private limited, LLP and OPC incorporation through SPICe+, name approval, DIN, PAN and TAN, tailored Articles, DPIIT recognition and post-incorporation compliance, including for US-based and NRI founders.", "legal-documentation": "Legal documentation for start-ups in India, covering employment and consultant agreements, NDAs, website and app terms, DPDP Act–aligned privacy policies, and customer, vendor and reseller contracts, drafted for how your business actually works.", "investor-funding-advisory": "Startup funding and investor advisory in India, covering term sheet review and negotiation, subscription and shareholders’ agreements, CCPS, CCDs and convertible notes, Section 42 private placement compliance, and FEMA reporting for US and other foreign investors.", "founder-agreements": "Founders’ agreements for Indian start-ups that set the equity split, vesting with a cliff, roles and time commitment, IP assignment, reserved matters and deadlock, and good and bad leaver terms, including for co-founders based in the US or abroad.", "startup-compliance": "Startup compliance services in India on a single calendar, covering ROC annual filings, board meetings and minutes, auditor appointment, director KYC, GST, TDS, income tax, PF and ESI, and a health check before your next fundraise."};
var OFFICE_PHOTO={
 'New Delhi':['delhi','India Gate, New Delhi',''],
 'Noida':['noida','High-rise skyline, Sector 78, Noida','Photo: Divyendu Raj Sharma, CC BY-SA 4.0, edited'],
 'Pune':['pune','Shaniwar Wada, Pune','Photo: Kshitij Charania, CC BY-SA 4.0'],
 'Singapore':['singapore','Marina Bay, Singapore',''],
 'Houston':['houston','Downtown Houston skyline','Photo: David Daniel Turner, CC BY 4.0'],
 'New York':['new-york','Manhattan skyline, New York',''],
 'Dublin':['dublin','River Liffey, Dublin','Photo: P. Hughes, CC BY 4.0']};
/* the small animated map: a route draws itself to the pin, which drops and pulses */
var O_MAPIC='<svg viewBox="0 -5 72 56" aria-hidden="true"><rect class="m-bg" y="-5" width="72" height="61"/><path class="m-park" d="M0-5h21.8L20 0l-6 17H0zM50 40h22v16H46z"/><path class="m-rd" d="M-2 23l76-9M-2 45l76-9M17-2l9 60M45-2l9 60"/><path class="m-rt" pathLength="1" d="M4 44.200 23.600 42 20.700 20.500 49 17"/><ellipse class="m-pu" cx="49" cy="17.500" rx="9" ry="4"/><g class="m-pin"><path d="M49 17.500c-5-5.500-7-8-7-11a7 7 0 0 1 14 0c0 3-2 5.500-7 11z"/><circle cx="49" cy="6.500" r="2.400"/></g></svg>';
/* the button swaps the card's photo for the live map and back; Google is contacted only after a click */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.o-mapb'); if(!b) return;
  var ph=b.closest('.ocard').querySelector('.o-ph'), fr=ph.querySelector('iframe'), on=!fr, city=b.getAttribute('data-city');
  if(fr) fr.remove();
  else{fr=document.createElement('iframe');fr.title='Map: '+city+' office';fr.src='https://www.google.com/maps?q='+b.getAttribute('data-map')+'&z='+b.getAttribute('data-z')+'&output=embed';fr.allowFullscreen=true;ph.appendChild(fr);}
  b.setAttribute('aria-pressed',on); b.setAttribute('aria-label',on?'Show the photo of '+city:'Show the '+city+' office on the map'); b.querySelector('span').textContent=on?'Photo':'Map';
});
function officeTile(o,i){
  var ph=OFFICE_PHOTO[o[0]]||['delhi',o[0],''];
  return '<div class="office ocard" data-reveal style="--d:'+(Math.min(i,2)*.08)+'s"><div class="o-ph"><img draggable="false" src="/assets/images/offices/'+ph[0]+'.jpg" alt="'+ph[1]+'" loading="lazy" decoding="async">'+
    '<span class="o-tag">'+o[1]+'</span>'+(ph[2]?'<small class="o-cr">'+ph[2]+'</small>':'')+'</div>'+
    '<div class="o-body"><div class="o-txt"><h4><i class="pin"></i>'+o[0]+'</h4><div class="clock" data-tz="'+o[2]+'">--:--</div><p>'+o[3]+'</p></div>'+
    '<button type="button" class="o-mapb" data-map="'+encodeURIComponent(o[4])+'" data-z="'+(o[3]==='Address to be confirmed'?11:16)+'" data-city="'+o[0]+'" aria-pressed="false" aria-label="Show the '+o[0]+' office on the map">'+O_MAPIC+'<span>Map</span></button></div></div>';
}
function officeRow(){
  var go=function(d,l,p){return '<button type="button" class="o-go" data-d="'+d+'" aria-label="'+l+' offices"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg></button>';};
  return '<div class="offices" tabindex="0" role="region" aria-label="Our offices, scroll sideways">'+OFFICE_ADDR.map(officeTile).join('')+'</div>'+
    '<div class="o-nav"><span class="o-bar" aria-hidden="true"><i></i></span>'+go(-1,'Previous','M15 5l-7 7 7 7')+go(1,'Next','M9 5l7 7-7 7')+'</div>';
}
function initOffices(row){
  var nav=row.nextElementSibling, bar=nav.querySelector('i'), bs=nav.querySelectorAll('.o-go');
  function upd(){
    var m=row.scrollWidth-row.clientWidth, x=row.scrollLeft, w=Math.min(1,row.clientWidth/row.scrollWidth);
    bar.style.width=w*100+'%'; bar.style.transform='translateX('+(m>0?x/m:0)*(1/w-1)*100+'%)';
    bs[0].disabled=x<4; bs[1].disabled=x>m-4;
  }
  bs.forEach(function(b){b.addEventListener('click',function(){var c=row.firstElementChild;row.scrollBy({left:b.getAttribute('data-d')*(c.offsetWidth+parseFloat(getComputedStyle(row).columnGap)),behavior:reduce?'auto':'smooth'});});});
  row.addEventListener('scroll',upd,{passive:true}); if(window.ResizeObserver) new ResizeObserver(upd).observe(row); upd();
  // mouse drag (touch scrolls natively)
  var sx=null,sl=0;
  row.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button===0){sx=e.clientX;sl=row.scrollLeft;}});
  row.addEventListener('pointermove',function(e){
    if(sx===null) return; if(!e.buttons){end();return;}
    var d=e.clientX-sx; if(!row.classList.contains('drag')){if(Math.abs(d)<6) return; row.classList.add('drag'); row.setPointerCapture(e.pointerId);}
    row.scrollLeft=sl-d;
  });
  function end(){
    if(sx===null) return; var moved=row.classList.contains('drag'), d=row.scrollLeft-sl; sx=null; if(!moved) return;
    var st=row.firstElementChild.offsetWidth+parseFloat(getComputedStyle(row).columnGap), n=d>0?Math.ceil(row.scrollLeft/st-.15):Math.floor(row.scrollLeft/st+.15);
    row.scrollTo({left:n*st,behavior:reduce?'auto':'smooth'}); setTimeout(function(){row.classList.remove('drag');},reduce?0:420);
  }
  row.addEventListener('pointerup',end); row.addEventListener('pointercancel',end);
}
function svcCard(s,cls){
  return '<a href="'+hrefOf(s.slug)+'" class="scard tilt '+(cls||'')+'" data-cat="'+s.cat+'" data-reveal>'+img(s.img,s.title,900,s.mark)+
  '<div class="body"><span class="idx">'+(s.n?s.n+' — ':'')+s.lab+'</span><h3>'+s.title+'</h3><div class="more"><div><p>'+s.short+'</p><span class="tagline">'+'Explore service '+ARROW+'</span></div></div></div></a>';
}
function relCard(s,i){
  return '<a href="'+hrefOf(s.slug)+'" class="rcard" data-reveal style="--d:'+(i%4*.08)+'s">'+img(s.img,s.title,700,s.mark)+
  '<div class="rbody"><h3>'+s.title+'</h3><p>'+s.short+'</p><span class="rgo">Explore '+ARROW+'</span></div></a>';
}
function postCard(p,i){
  return '<a class="icard" href="https://jurisconsultants.in/'+p[3]+'/" target="_blank" rel="noopener" data-reveal style="--d:'+(i%3*.1)+'s">'+img(p[4],p[0],800,'¶')+
  '<div class="body"><span class="meta">'+p[2]+' · '+p[1]+'</span><h3>'+p[0]+'</h3><span class="link" style="align-self:flex-start;margin-top:12px">Read article '+ARROW+'</span></div></a>';
}
function initials(n){return n.replace(/^(Mr\.|Mrs\.)\s*/,'').split(/\s+/).filter(Boolean).map(function(x){return x[0];}).slice(0,2).join('').toUpperCase();}

/* extra detail shown only on the carousel card that is in focus */
function practiceDetail(s){
  var offer=s.offer||[], laws=(s.laws||[]).slice(0,3), rest=offer.length-4;
  return '<span class="more"><span class="m-h">What we handle</span>'+
    offer.slice(0,4).map(function(o,i){return '<span class="m-li" style="--i:'+i+'">'+o+'</span>';}).join('')+
    (rest>0?'<span class="m-rest" style="--i:4">+ '+rest+' more</span>':'')+
    (laws.length?'<span class="m-laws" style="--i:5">'+laws.map(function(l){return '<em>'+l+'</em>';}).join('')+'</span>':'')+'</span>';
}

/* ================= VIEWS ================= */
/* FAQ: items are [question, answer]; one answer open at a time within a group */
function faqItems(items,group,openFirst){
  return items.map(function(f,i){return '<details name="'+group+'"'+(openFirst&&i===0?' open':'')+'><summary><span class="q">'+f[0]+'</span><i aria-hidden="true"></i></summary><div class="ans"><img class="av" src="/assets/logos/jc-mark.svg" alt="">'+f[1]+'</div></details>';}).join('');
}
/* Home FAQ: two staggered columns of cards */
function clientLogos(){
  var L=[["chemecca-labs", "Chemecca Labs"], ["somany", "Somany"], ["lido-group", "Lido Group"], ["religare", "Religare"], ["havells", "Havells"], ["ace", "ACE"], ["zuari-cement", "Zuari Cement"], ["zomato", "Zomato"], ["frick", "Frick"], ["zolo", "Zolo"], ["jindal-power", "Jindal Power"], ["wabtec", "Wabtec"], ["aash-offshore", "Aash Offshore"], ["jbm", "JBM"], ["philips", "Philips"], ["airtel", "Airtel"], ["timex-group", "Timex Group"], ["gramcover", "Gramcover"], ["reliance", "Reliance"], ["client-1", "Client"], ["moneyboxx", "Moneyboxx"], ["clovia", "Clovia"], ["cmc-limited", "CMC Limited"], ["ricpl", "RICPL"], ["mahindra-rise", "Mahindra Rise"], ["jindal-saw", "Jindal Saw"], ["crystal", "Crystal"], ["blackfox", "Blackfox"], ["orris", "Orris"], ["client-2", "Client"], ["premix-productions", "Premix Productions"], ["skymet-weather", "Skymet Weather"], ["ge-global-research", "GE Global Research"], ["acca", "ACCA"], ["droom", "Droom"], ["capital-india", "Capital India"], ["shalimar-paints", "Shalimar Paints"], ["spices-group", "Spices Group"]];
  function row(a){var c=a.map(function(l){var alt=l[1]==='Client'?'Client logo':l[1]+' logo';return '<li><img src="/assets/images/clients/logos/'+l[0]+'.webp" alt="'+alt+'" width="150" height="70" loading="lazy" decoding="async"></li>';}).join('');return '<ul class="cl-track">'+c+c.replace(/<li>/g,'<li aria-hidden="true">').replace(/alt="[^"]*"/g,'alt=""')+'</ul>';}
  var t=Math.ceil(L.length/3);
  return '<section class="section cl-sec" aria-labelledby="cl-h"><div class="container"><div class="cl-panel">'+
  '<div class="cl-intro"><span class="eyebrow" data-reveal>Our clients</span><h2 id="cl-h" class="split" data-split>'+split('Trusted by businesses <em>across industries.</em>')+'</h2>'+
  '<p data-reveal style="--d:.15s">Listed companies, global manufacturers and funded start-ups rely on us for company law, tax, compliance and disputes.</p>'+
  '<div class="cl-stats" data-reveal style="--d:.25s"><div><b>100<sup>+</sup></b><span>Corporate clients</span></div><div><b>31</b><span>Services</span></div><div><b>7</b><span>Global offices</span></div></div>'+
  '<ul class="cl-ind" data-reveal style="--d:.35s"><li>Manufacturing</li><li>Consumer tech</li><li>Financial services</li><li>Energy &amp; power</li><li>Telecom</li><li>Retail</li></ul>'+
  '<a href="#/reviews" class="cl-link" data-reveal style="--d:.45s">Read client stories <svg viewBox="0 0 28 10" aria-hidden="true"><path d="M0 5h26M21 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a></div>'+
  '<div class="cl-wall" data-reveal="scale"><div class="cl-row">'+row(L.slice(0,t))+'</div><div class="cl-row rev">'+row(L.slice(t,2*t))+'</div><div class="cl-row">'+row(L.slice(2*t))+'</div>'+
  '<p class="cl-note">Hover to pause · Logos are trademarks of their respective owners</p></div>'+
  '</div></div></section>';
}
function vmvSec(){
  var V3=[['Our Vision','/assets/images/offices/new-york.jpg','To be among India\'s most trusted corporate law and advisory firms, protecting the interests of our clients and our people while building relationships on honesty, transparency and accountability.'],
    ['Our Mission','/assets/images/team-meeting.jpg','To act as a catalyst in every transaction our clients undertake, from planning to execution and beyond, combining law, tax and compliance on one file so that every deal closes without surprises.'],
    ['Our Values','/assets/images/gavel-books.webp','Excellence in what we do, integrity in every opinion and transparency in every fee. We give straight answers, keep clients informed at each step and stand by our work and our team.']];
  return '<section class="vmv" aria-labelledby="vmv-h"><h2 id="vmv-h" class="sr-only">Our vision, mission and values</h2>'+V3.map(function(v,i){return '<article class="vmv-c" data-reveal style="--d:'+(i*.12)+'s"><img src="'+v[1]+'" alt="" loading="lazy" decoding="async"><div class="vmv-b"><h3>'+v[0]+'</h3><p>'+v[2]+'</p><a href="#/about" class="vmv-go">Learn More <svg viewBox="0 0 28 10" aria-hidden="true"><path d="M0 5h26M21 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span class="sr-only"> about our '+v[0].replace('Our ','').toLowerCase()+'</span></a></div></article>';}).join('')+'</section>';
}
function homeFaqSec(){
  var it=HOME_FAQS.map(function(f){return [f.q,f.a];});
  var cards=it.map(function(f,i){
    return '<details class="hfq-c'+(i>=6?' hfq-x':'')+'" name="hfq" style="--c:'+['#F76707','#1C7ED6','#0CA678','#7048E8','#E8590C','#D6336C'][i%6]+'"><summary><b class="hfq-n">'+(i<9?'0':'')+(i+1)+'</b><span class="hfq-q">'+f[0]+'</span><i aria-hidden="true"></i></summary><div class="hfq-a">'+f[1]+'</div></details>';}).join('');
  return '<section class="section home-faq hfq-sec" style="background:var(--ivory);padding-top:0"><div class="container hfq">'+
    '<div class="hfq-top"><div><span class="eyebrow" data-reveal>FAQ</span><h2 class="split" data-split>'+split('Questions clients <em>ask us.</em>')+'</h2></div>'+
    '<p class="hfq-intro" data-reveal>Straight answers on company law, GST, trademarks, FDI and insolvency. For anything specific to your business, speak to our team.</p></div>'+
    '<div class="hfq-grid" data-reveal>'+cards+'</div>'+
    '<div class="hfq-foot" data-reveal>'+(it.length>6?'<button type="button" class="btn btn-soft btn-sm hfq-more" onclick="var h=this.closest(\'.hfq\');h.classList.toggle(\'all\');this.firstChild.textContent=h.classList.contains(\'all\')?\'Show fewer questions \':\'Read more questions \';"> Read more questions <span aria-hidden="true">&darr;</span></button>':'')+
    '<a class="btn btn-soft btn-sm" href="#/faq">Read all FAQs</a><a class="btn btn-gold btn-sm" href="#/contact">Contact us '+ARROW+'</a></div></div></section>';
}
/* Extra service-page FAQs (researched; firm to verify before launch) */
var FAQ_X={
'corporate-transaction-advisory':[
['Which foreign investments into India need government approval?','Most sectors are under the automatic route, where no prior approval is needed. Sectors such as defence above set limits, print media and some broadcasting need government approval. Under Press Note 3 (2020), any investment from an entity in a country that shares a land border with India also needs approval.'],
['What filings follow a foreign investment into an Indian company?','The company files Form FC-GPR on the RBI FIRMS portal within 30 days of allotting shares. A transfer between a resident and a non-resident is reported in Form FC-TRS within 60 days. Pricing must meet FEMA valuation norms.'],
['Is stamp duty payable on a share purchase?','Yes. A transfer of shares in demat form attracts stamp duty of 0.015% of the consideration, and an issue of shares attracts 0.005%. Physical share transfers and transaction documents such as the SPA attract duty under the relevant state Stamp Act.'],
['Can you run the transaction from term sheet to closing?','Yes. We review the term sheet, run due diligence, draft the SPA, SHA or JV agreement, handle FEMA and corporate approvals, and manage the closing checklist and post-closing filings.']],
'company-law-secretarial-compliances':[
['When must a private company hold its AGM?','The first AGM must be held within nine months of the end of the first financial year. After that, the AGM must be held within six months of each year end, with a gap of no more than 15 months between two AGMs.'],
['What are the main annual ROC forms?','Form AOC-4 (financial statements) is due within 30 days of the AGM, and Form MGT-7 or MGT-7A (annual return) within 60 days. Form ADT-1 is filed within 15 days of appointing the auditor, and every director files DIR-3 KYC each year.'],
['How many board meetings does a company need?','A company must hold at least four board meetings a year, with a gap of no more than 120 days between two meetings. Small companies, one person companies and dormant companies need only one meeting in each half of the year, at least 90 days apart.'],
['What happens if ROC filings are missed?','Late filing attracts an additional fee of ₹100 per day per form, with no upper cap. Continued default can lead to penalties on the company and officers, director disqualification and, in the end, strike-off of the company.']],
'litigation-dispute-resolution':[
['Is mediation mandatory before filing a commercial suit?','Under Section 12A of the Commercial Courts Act, 2015, pre-institution mediation is mandatory for commercial disputes of ₹3 lakh or more, unless the suit asks for urgent interim relief.'],
['How long does an arbitration take in India?','For a domestic arbitration seated in India, Section 29A of the Arbitration Act requires the award within 12 months of the completion of pleadings, extendable by six months with the parties’ consent. Further extensions need court approval.'],
['Can I get urgent interim relief before arbitration starts?','Yes. A party can apply to court under Section 9 of the Arbitration Act for interim measures such as injunctions or deposit of security, before or during the arbitration. Emergency arbitrator orders have also been upheld by the Supreme Court.'],
['What is the time limit to file a recovery suit?','For most money claims, the Limitation Act, 1963 allows three years from the date the cause of action arises. An acknowledgement of debt in writing before the period expires starts a fresh limitation period.']],
'mergers-acquisitions':[
['When does a deal need CCI approval?','A combination needs approval if the parties cross the asset or turnover thresholds in the Competition Act, or if the deal value exceeds ₹2,000 crore and the target has substantial business operations in India. Targets with assets under ₹450 crore or turnover under ₹1,250 crore are usually exempt.'],
['How long does the CCI take to approve a deal?','The CCI must form a first view within 30 days of a complete notice. The overall outer limit for review is 150 days, though most routine deals are cleared well within that.'],
['Is there a faster route than NCLT for a merger?','Yes. Under Section 233 of the Companies Act, mergers between small companies, between startups, or between a holding company and its wholly owned subsidiary can use the fast-track route through the Regional Director instead of the NCLT.'],
['How long does an NCLT scheme of merger take?','A scheme through the NCLT usually takes six to twelve months, depending on creditor and shareholder meetings, objections from regulators and the bench’s listing schedule.']],
'contracts-drafting-negotiation':[
['Is an agreement valid if it is not stamped?','An unstamped or under-stamped agreement is not void, but it cannot be admitted as evidence in court until the proper duty and penalty are paid. Stamp duty is set by each state, so we check the applicable state Stamp Act before execution.'],
['Can contracts be signed electronically in India?','Yes. Electronic signatures are valid under the Information Technology Act, 2000. The exceptions are negotiable instruments other than cheques, powers of attorney, trusts, wills and contracts for the sale of immovable property.'],
['Are non-compete clauses enforceable?','A non-compete that applies during the term of a contract or employment is generally enforceable. Restraints after the contract ends are usually void under Section 27 of the Indian Contract Act, except on the sale of goodwill.'],
['Will a liquidated damages clause be enforced as written?','Under Section 74 of the Contract Act, courts award reasonable compensation up to the agreed amount, not automatically the full figure. A clause that is a genuine pre-estimate of loss is far more likely to be upheld.']],
'taxation-compliance-advisory':[
['What is the corporate tax rate for a domestic company?','A domestic company that opts for Section 115BAA pays tax at 22%, an effective rate of about 25.17% with surcharge and cess, and is exempt from MAT. Companies that stay in the old regime pay 25% or 30% plus surcharge and cess, depending on turnover.'],
['Which income tax law applies from April 2026?','The Income-tax Act, 2025 replaces the Income-tax Act, 1961 from 1 April 2026. Earlier years continue to be assessed under the 1961 Act, so both laws will apply side by side for some time.'],
['What are the current GST rates?','From 22 September 2025, most goods and services fall in two main slabs of 5% and 18%, with a 40% rate for a small list of luxury and sin goods. Some items remain exempt or at special rates.'],
['When is advance tax payable?','Advance tax is paid in four instalments: 15% by 15 June, 45% by 15 September, 75% by 15 December and 100% by 15 March. Shortfalls attract interest under the advance tax provisions.']],
'accounting-auditing-assurance':[
['Is a statutory audit mandatory for every company?','Yes. Every company registered under the Companies Act must have its accounts audited each year by a chartered accountant, whatever its size or turnover. LLPs need an audit only above set turnover or contribution limits.'],
['When is a tax audit required?','A business needs a tax audit if turnover exceeds ₹1 crore, or ₹10 crore where cash receipts and payments are each no more than 5% of the total. Professionals need one above ₹50 lakh of gross receipts.'],
['Which companies must follow Ind AS?','Listed companies, companies in the process of listing, and unlisted companies with a net worth of ₹250 crore or more must follow Ind AS, along with their holding, subsidiary and associate companies. Others follow the older Indian accounting standards.'],
['When is internal audit mandatory?','Under Section 138, private companies need an internal auditor if turnover is ₹200 crore or more, or borrowings are ₹100 crore or more, in the previous year. Listed companies need one in all cases.']],
'ipr-startup-advisory':[
['Do startups get reduced IP filing fees?','Yes. Startups, small entities and individuals pay lower official fees for trademarks and patents, and DPIIT-recognised startups get up to 80% off patent fees and fast-tracked examination.'],
['Is angel tax still applicable to startups?','No. The Finance Act, 2024 removed the so-called angel tax under Section 56(2)(viib) for all investors from assessment year 2025-26, so share premium is no longer taxed as income on that basis.'],
['Can promoters receive ESOPs?','Generally no. Promoters and directors holding more than 10% cannot get ESOPs, but a DPIIT-recognised startup may grant ESOPs to them for up to ten years from incorporation.'],
['When are ESOPs taxed?','ESOPs are taxed as salary when the employee exercises them, on the difference between fair value and exercise price, and again as capital gains on sale. Employees of eligible DPIIT startups can defer the tax on exercise.']],
'insolvency-resolution-services':[
['What is the moratorium under the IBC?','Once the NCLT admits an insolvency application, a moratorium under Section 14 stops new suits, enforcement of security and recovery actions against the company for the duration of the process.'],
['What is pre-packaged insolvency?','Pre-packaged insolvency is available to MSMEs with a default of at least ₹10 lakh. The debtor and creditors agree a resolution plan before filing, and the process must be completed within 120 days, with existing management usually in control.'],
['Who cannot submit a resolution plan?','Section 29A bars certain people, such as wilful defaulters, holders of non-performing accounts for over a year and disqualified directors, along with their connected persons, from submitting a plan.']],
'global-business-setup':[
['How much can an Indian company invest abroad without approval?','Under the Overseas Investment Rules, 2022, an Indian entity can make a financial commitment of up to 400% of its net worth under the automatic route. Investments are reported to the RBI through the AD bank in Form FC.'],
['What annual filing applies to an overseas subsidiary?','The Indian investor files an Annual Performance Report for each overseas entity by 31 December each year, based on the entity’s audited accounts.'],
['How much can an individual invest abroad?','Resident individuals can remit up to USD 250,000 per financial year under the Liberalised Remittance Scheme. Tax collected at source applies above set limits.']],
'risk-assurance-due-diligence':[
['Do anti-bribery laws apply to companies, not just employees?','Yes. Since 2018, India’s Prevention of Corruption Act makes a company liable if anyone acting for it bribes a public servant, unless it shows it had adequate procedures in place. Overseas laws such as the FCPA and UK Bribery Act can also apply.'],
['Does due diligence cover data protection?','It should. The Digital Personal Data Protection Act, 2023 and its Rules impose consent, security and breach-reporting duties, so we review how a target collects, stores and transfers personal data.'],
['What does a background check on a counterparty include?','We check corporate records, litigation history, directors and shareholders, regulatory actions, insolvency filings, adverse media and sanctions lists, and report the red flags that matter to your deal.']],
'india-entry-services-business-setup':[
['Does an Indian company need a resident director?','Yes. Every company must have at least one director who has stayed in India for at least 182 days in the previous year. We help foreign groups find and appoint a suitable resident director.'],
['Can a liaison office earn income in India?','No. A liaison office can only promote and represent its parent and act as a communication channel. It cannot earn income in India, and it needs RBI approval through an AD bank.'],
['Do transfer pricing rules apply to the Indian subsidiary?','Yes. Transactions between the Indian entity and its foreign group companies must be at arm’s length, with documentation and an accountant’s report in Form 3CEB each year once the rules apply.']],
'nbfc-fintech-advisory-services':[
['What net owned fund does a new NBFC need?','An NBFC investment and credit company needs net owned funds of ₹5 crore, rising to ₹10 crore by March 2027 under the RBI’s scale-based regulation. Some categories, such as P2P platforms, have different limits.'],
['Does a change in NBFC shareholding need RBI approval?','Yes. Prior RBI approval is needed for any acquisition or transfer of control, or a change in shareholding of 26% or more, and for a change in more than 30% of directors, other than independent directors retiring by rotation.'],
['What rules apply to digital lending?','The RBI’s Digital Lending Directions, 2025 require loans to be disbursed and repaid directly between the borrower and the regulated lender, with a key fact statement, a cooling-off period and disclosed lending service providers.']],
'income-tax-compliance':[
['What are the ITR due dates?','For individuals and others not needing an audit, the return is due by 31 July. Audit cases are due by 31 October, and transfer pricing cases by 30 November. Belated and revised returns can be filed until 31 December.'],
['What is an updated return?','An updated return (ITR-U) lets you report missed income within 48 months of the end of the assessment year, by paying the tax, interest and an additional tax of 25% to 70%, depending on when you file.'],
['What is the late filing fee?','Section 234F charges ₹5,000 for a return filed after the due date, reduced to ₹1,000 if total income does not exceed ₹5 lakh. Interest on unpaid tax applies separately.']],
'gst-registration-returns':[
['What are the monthly GST return due dates?','GSTR-1 (outward supplies) is due by the 11th of the next month and GSTR-3B (summary return and tax payment) by the 20th. Small taxpayers can opt for quarterly filing under the QRMP scheme.'],
['When is e-invoicing mandatory?','Businesses with an aggregate turnover above ₹5 crore in any year since 2017-18 must generate e-invoices for B2B supplies on the invoice registration portal.'],
['What is the composition scheme?','Small businesses with turnover up to ₹1.5 crore (₹75 lakh in special category states) can pay GST at a low fixed rate on turnover. They cannot claim input tax credit or collect GST from customers.']],
'tax-planning':[
['How are capital gains on listed shares taxed?','From 23 July 2024, long-term gains on listed equity are taxed at 12.5% above ₹1.25 lakh a year, and short-term gains at 20%. Holding listed shares for more than 12 months makes the gain long term.'],
['Should I choose the old or the new tax regime?','The new regime is the default and has lower rates, with no tax up to ₹12 lakh of income for most individuals from 2025-26. The old regime can still suit people with large deductions, such as home loan interest. We compare both on your figures.'],
['Can I save tax by reinvesting capital gains?','Yes. Sections 54 and 54F give exemption on long-term gains reinvested in a residential house within set time limits, and Section 54EC covers investment in specified bonds, subject to caps.']],
'tax-advisory':[
['Can I get a binding ruling before a transaction?','Yes. Non-residents and some residents can apply to the Board for Advance Rulings on income tax questions, and any business can seek a GST advance ruling from the state Authority for Advance Ruling.'],
['Do you work on a retainer?','Yes. Many clients keep us on a monthly retainer for ongoing tax questions, with separate fees for one-off opinions, litigation and transactions.'],
['How quickly can I get a written opinion?','Simple questions are usually answered within a few working days. Complex structuring opinions take longer, and we agree a timeline after reviewing the facts.']],
'corporate-tax':[
['Can a company switch back after opting for Section 115BAA?','No. Once a company opts for the 22% regime under Section 115BAA, the option cannot be withdrawn for that or any later year, so the decision needs a careful long-term comparison.'],
['How are dividends taxed now?','Dividends are taxed in the shareholders’ hands at their applicable rates. The company deducts TDS at 10% for resident shareholders where dividends exceed ₹10,000 a year.'],
['How is a share buyback taxed?','From 1 October 2024, the amount a shareholder receives on a buyback is taxed as a dividend in their hands, and the cost of the shares is treated as a capital loss.']],
'tds-compliance':[
['When must TDS be deposited?','TDS deducted in a month must be deposited by the 7th of the next month. For March, the deadline is 30 April.'],
['What are the quarterly TDS return due dates?','TDS returns are due by 31 July, 31 October and 31 January for the first three quarters, and by 31 May for the last quarter.'],
['Can the deductee get a lower TDS rate?','Yes. A payee can apply under Section 197 for a certificate allowing lower or nil deduction, based on their expected tax liability for the year.']],
'international-taxation':[
['What documents are needed to claim treaty benefits?','A non-resident needs a tax residency certificate from its home country and Form 10F, and must meet the treaty’s conditions, including beneficial ownership and any limitation-of-benefits clause.'],
['What are Form 15CA and 15CB?','Before most payments to non-residents, the payer files Form 15CA online. For taxable payments above ₹5 lakh, a chartered accountant’s certificate in Form 15CB is also needed.'],
['Is equalisation levy still payable?','No. The 2% levy on e-commerce supplies was abolished from August 2024, and the 6% levy on online advertising from 1 April 2025.']],
'tax-litigation-support':[
['What are the appeal time limits in income tax?','An appeal to the Commissioner (Appeals) is filed within 30 days of the order, and an appeal to the ITAT within 60 days of the Commissioner’s order. Appeals to the High Court lie only on a substantial question of law.'],
['How much must be paid to get a stay of demand?','Under CBDT guidelines, the tax officer usually grants a stay if 20% of the disputed demand is paid while the first appeal is pending. A different amount can be sought on the merits.'],
['What is the pre-deposit for a GST appeal?','A GST appeal to the appellate authority needs a pre-deposit of 10% of the disputed tax, up to ₹25 crore. A further appeal to the GST Appellate Tribunal needs another 10%, up to ₹20 crore.']],
'trademark-registration':[
['How long does a trademark registration last?','A registered trademark is valid for 10 years from the filing date and can be renewed every 10 years without limit.'],
['When can I use the ® symbol?','Only after the mark is registered. Before that you can use ™ to show that you claim the mark. Using ® on an unregistered mark is an offence.'],
['Can I protect my trademark outside India?','Yes. Through the Madrid Protocol, one application filed via the Indian trademark office can cover more than 130 countries, with fees paid per country.']],
'copyright-registration':[
['Who owns copyright in work made by an employee?','The employer owns copyright in work an employee creates in the course of employment, unless agreed otherwise. For freelancers and agencies, you need a written assignment.'],
['Is a copyright assignment valid without a written document?','No. An assignment must be in writing and signed. If it does not state the term, it lasts five years, and if it does not state the territory, it covers India only.'],
['What does registration actually give me?','Registration is not needed to own copyright, but the certificate is prima facie evidence of ownership in court and helps in enforcement and takedowns.']],
'patent-filing':[
['How long does a patent last?','A patent lasts 20 years from the filing date, subject to annual renewal fees.'],
['When must I request examination?','A request for examination must be filed within 48 months of the priority or filing date, or the application is treated as withdrawn. Startups can request expedited examination.'],
['Can I file in India after a PCT application?','Yes. The national phase in India must be entered within 31 months of the priority date.']],
'design-registration':[
['How long does design registration last?','Design protection lasts 10 years from registration and can be extended once by five years, for a total of 15 years.'],
['Can I claim priority from a foreign design application?','Yes. Under the Paris Convention, a design filed in a member country, such as the US, can be filed in India within six months, claiming the earlier date.'],
['What can be registered as a design?','The shape, pattern, ornament or colour arrangement of an article, judged by the eye. Functional features, trademarks and artistic works as such are not registrable designs.']],
'ip-protection':[
['Can customs stop counterfeit imports?','Yes. A rights holder can record its trademarks, copyright and designs with Indian Customs, which can then detain suspected infringing imports at the border.'],
['How do I recover a domain that copies my brand?','For .in domains, you file a complaint under the IN Domain Name Dispute Resolution Policy. For .com and other generic domains, the UDRP route applies.'],
['What is a John Doe order?','It is an injunction against unknown infringers, often granted by the Delhi High Court to stop piracy or counterfeiting before a launch or event.']],
'startup-incorporation':[
['How is a private limited company incorporated?','Through the SPICe+ form on the MCA portal, which covers name approval, incorporation, DIN, PAN, TAN, GST, EPFO and ESIC registration, and a bank account in one filing.'],
['Is there a minimum capital requirement?','No. There is no minimum paid-up capital for a private limited company, though stamp duty and fees depend on the authorised capital.'],
['What must be done right after incorporation?','Appoint the first auditor within 30 days, file the declaration of commencement of business (INC-20A) within 180 days, open a bank account, and issue share certificates.']],
'legal-documentation':[
['Is a POSH policy mandatory?','Yes. Every workplace with 10 or more employees must have a sexual harassment policy and an Internal Committee under the POSH Act, 2013.'],
['Do employment agreements need stamp duty?','Yes, in most states. Duty is usually small, but an unstamped agreement cannot be relied on in court until duty and penalty are paid.'],
['What should an NDA include?','A clear definition of confidential information, permitted use, duration, return or destruction of information, remedies for breach and the governing law.']],
'investor-funding-advisory':[
['What is the pricing rule for issuing shares to a foreign investor?','Under FEMA, shares issued to a non-resident cannot be priced below fair value, determined by a chartered accountant or merchant banker using an accepted method such as DCF.'],
['Can a startup raise money through a convertible note?','Yes. A DPIIT-recognised startup can issue convertible notes of ₹25 lakh or more in a single tranche, convertible or repayable within 10 years.'],
['What filings follow a private placement?','The offer is made through Form PAS-4. Funds must be held in a separate bank account, and the return of allotment (PAS-3) is filed within 15 days of allotment.']],
'founder-agreements':[
['Should IP be assigned to the company?','Yes. Founders should assign all IP created for the business to the company in writing. Investors check this in due diligence, and missing assignments often delay rounds.'],
['What are good and bad leaver clauses?','They set what happens to a departing founder’s unvested and vested shares. A good leaver usually keeps vested shares, while a bad leaver may have to sell them back at a lower price.'],
['How are deadlocks handled?','Common methods include a casting vote, escalation to a mediator, or buy-sell clauses that let one founder buy out the other at a set or valued price.']],
'startup-compliance':[
['When do PF and ESI apply?','EPF applies once you have 20 or more employees, and ESI usually once you have 10 or more employees earning within the wage limit. Some states set lower thresholds.'],
['Which state registrations are needed?','Usually a Shops and Establishments registration and professional tax enrolment, depending on the state. Many startups also register on Udyam as an MSME.'],
['Which statutory registers must a company keep?','Registers of members, directors and KMP, charges, contracts with related parties, and minutes of board and general meetings, among others.']]
};
function faqBlock(items,slug){
  items=items.concat((slug&&FAQ_X[slug])||[]);
  var C=['#F76707','#1C7ED6','#0CA678','#7048E8','#E8590C','#D6336C'];
  var cards=items.map(function(f,i){return '<details class="hfq-c'+(i>=6?' hfq-x':'')+'" name="pfq" style="--c:'+C[i%6]+'"><summary><b class="hfq-n">'+(i<9?'0':'')+(i+1)+'</b><span class="hfq-q">'+f[0]+'</span><i aria-hidden="true"></i></summary><div class="hfq-a">'+f[1]+'</div></details>';}).join('');
  return '<div class="container hfq pfq">'+
    '<div class="hfq-top"><div><span class="eyebrow" data-reveal>FAQ</span><h2 class="split" data-split>'+split('Questions clients <em>ask us.</em>')+'</h2></div>'+
    '<p class="hfq-intro" data-reveal>Answers to the questions we hear most on this service. For advice on your own facts, speak to our team.</p></div>'+
    '<div class="hfq-grid" data-reveal>'+cards+'</div>'+
    '<div class="hfq-foot" data-reveal>'+(items.length>6?'<button type="button" class="btn btn-soft btn-sm hfq-more" onclick="var h=this.closest(\'.hfq\');h.classList.toggle(\'all\');this.firstChild.textContent=h.classList.contains(\'all\')?\'Show fewer questions \':\'Read more questions \';"> Read more questions <span aria-hidden="true">&darr;</span></button>':'')+
    '<a class="btn btn-soft btn-sm" href="#/faq">Read all FAQs</a><a class="btn btn-gold btn-sm" href="#/contact">Contact us '+ARROW+'</a></div></div>';
}

/* Hero background: dotted world map with arcs from New Delhi to the other offices.
   Same land outline as the office map card, with dots twice as dense. */
/* Hero world map: a fuller coastline (lon,lat), drawn with smooth curves over the whole globe so the strip tiles */
var HERO_LAND=[
 '-165,68 -156,71 -140,70 -128,70 -115,68 -105,68 -95,70 -90,69 -82,68 -86,66 -80,63 -94,60 -93,58 -87,55 -82,52 -79,55 -77,60 -73,62 -66,60 -62,57 -60,54 -56,52 -59,48 -64,48 -66,45 -70,43 -70,41.5 -74,40.5 -76,38 -76,35 -78,33.5 -81,31.5 -80.5,28 -80,25.5 -81.5,25.5 -82.5,28 -84,30 -86,30.4 -89,30 -90,29 -94,29.6 -97,27.5 -97.5,24 -97,21 -95,18.5 -91,18.8 -90.5,21 -87,21.5 -87.5,18 -88.5,16 -84,15.8 -83.5,12 -83.5,10.8 -82,9 -79.5,9.5 -77.5,8.5 -78,7 -80,7.5 -82,8.2 -85.5,10 -86,11.5 -88,13.2 -91.5,14 -94.5,16 -96.5,15.7 -100,17 -105.5,20 -105.5,22.5 -109,25.5 -112.5,29 -114.5,31 -113,29 -111,26 -110,23 -112,24.5 -114,27.5 -115,30 -117,32.5 -120.5,34.5 -122.5,37.5 -124,40.5 -124,46 -124.5,48.5 -127,50.5 -130,54.5 -133,57.5 -137,59 -141,60 -146,60.5 -150,59.5 -152,58 -156,56.5 -162,55 -158,57 -157.5,58.7 -162,59.5 -165,61 -164.5,63.5 -161,64.5 -166,65.5 -164,67',
 '-73,78 -60,82 -35,83.5 -20,82 -18,77 -20,72 -22,70 -27,68 -35,65.5 -40,64 -43,60 -48,61 -51,64 -53,67 -54,70 -58,75 -66,76.5',
 '-62,66.5 -64,63 -68,62.5 -72,64 -78,64.5 -74,68 -80,70 -88,70.5 -86,73 -76,73 -68,70.5',
 '-118,69 -102,68.5 -100,72 -110,73.3 -118,72.5',
 '-90,76.5 -78,76 -64,81.5 -75,83 -90,81',
 '-85,22 -82,23 -77,22.5 -74,20 -77.5,19.8 -80,21.5',
 '-74.5,19.9 -70,19.8 -68.4,18.6 -71,18 -74.4,18.4',
 '-77.5,8.5 -76,9.5 -72,11.5 -71.5,12.5 -68,10.5 -64,10.7 -61,10.5 -59.5,8 -57,6 -52,5 -50,1.8 -48.5,-1 -44,-2.5 -39,-3.5 -35,-5.5 -35,-9 -37.5,-12.5 -39,-17.5 -40,-20.5 -42,-23 -45,-23.8 -48.5,-26 -48.5,-28.5 -51,-31 -53,-34 -57,-35 -57.5,-38 -62,-39 -62.5,-41 -65,-41.5 -63.5,-42.8 -65.5,-45 -67.5,-46.5 -66,-48 -69,-50.5 -68.5,-52.3 -71,-54 -74,-52.5 -75.5,-48 -74,-44 -73.5,-41 -73.5,-37 -71.5,-32 -71.5,-28 -70.5,-23 -70.2,-18.5 -71.5,-17.5 -76,-14 -77.5,-11.5 -79.5,-7.5 -81,-6 -81,-4.5 -80,-2 -80.5,0 -79.5,1.5 -78.5,2.5 -77.5,4 -77.5,6.5',
 '-9,37 -9,39 -9.3,43 -8,43.7 -2,43.4 -1.5,46 -2.5,47.3 -4.5,48.5 -1.5,48.7 1.5,50 4,51.5 5,53.3 8.5,53.8 8.5,55.5 8,57 10.5,57.7 10.5,55 12.5,54.5 14,54 18.5,54.6 21,55.5 21,57 24,57.2 23.5,59.3 28,59.5 23,60 21.5,61 21.5,63.5 25.3,65 22,65.8 17.5,62.5 18.5,60 16.5,57 14,55.5 11,58.5 8,58 5.5,59 5,62 10,64.5 14,67.5 19,70 25,71 31,70 40,67.5 41,66.5 33,66 37,64.5 44,66 44,68.5 53,68.5 59,68.8 69,72.5 72.5,72.5 72,68 75,69 80,72.5 87,74 100,76.5 113,73.5 129,72 141,72.5 150,71.5 160,70 170,70 180,69 180,65 178,64.5 177,62.5 172,61 163,60 162,57.5 163.5,56 156,51 156,57 163,61.5 155,59.5 142,59 135,54.5 141,53 140,48 135,43 131,42.7 129.5,41 129,40 129.5,37 129,35 126.5,34.5 126.5,37.5 125,39.6 121.5,38.9 121.7,40.8 118,39 119,37.3 122.5,37 120,35.5 120.8,32 122,30.5 120.5,27 116.5,23 113,22.2 110.5,21 108,21.6 106.5,20 106,18 108.5,15 109,11.5 105,8.7 104.8,10.5 100.8,13.5 99.2,10 100.3,6.5 103.5,1.3 101,2.7 98.5,8 98.5,13 97.5,16.5 94.5,16 94,19 92,21.5 90,22 88,21.7 86.5,20 84.5,18.5 80.3,15.5 80,10.5 77.5,8.1 76.5,9.5 74,14.5 72.8,19 72.6,21.4 69,22.5 67.5,24 64,25.3 57.5,25.6 56.3,27 51.5,27.9 50,30 48,30 48.5,28.5 50,26 51.5,24.5 54,24.2 56.3,26.2 57,23.6 59.7,22.5 57.8,19 55,17 52,15.8 48.5,14 45,12.7 43.5,12.7 42.7,15.6 39,21.5 35,28 34.2,27.8 32.5,29.9 32.3,31.2 34.5,31.6 35.8,34.5 36,36.6 32.5,36.1 29,36.6 26.3,38.5 26.5,40 29,41.2 31,41.1 33.5,42 38,41 41.5,41.5 41.5,42.5 37.5,44.8 39,47 35,46.3 35.5,45.3 32.6,45.4 33.5,44.4 30.7,46.5 29,44.8 28.5,43.5 27.7,42.5 26.1,40.8 23.5,40.2 24,38.2 22.5,36.4 21,38.5 19.5,40.5 19.4,41.8 16,43.6 13.6,45.2 12.3,44.6 14,42.5 16,41.4 18.5,40.2 16.5,39 15.6,38 16,40 13,41.3 11,42.5 10,44 8.5,44.4 6.5,43.2 3,43.3 3.2,42 0.5,40.5 -0.3,39.3 0.2,38.7 -2.1,36.7 -5.6,36 -6.4,36.8 -7.5,37.2',
 '-5.9,35.8 -2,35.1 1,36.5 10,37.3 11,35 10,33.8 15,32.3 19.5,30.5 20,32.5 23,32.6 25,31.6 29,30.9 32.3,31.2 32.5,29.9 34,26.5 37,21 38.5,18 39.5,15.5 43.3,12.5 43.2,11.5 51.2,11.8 51,10.4 48,4.5 44,1 41.5,-2 40,-4 39.3,-7 40.5,-10.5 40.5,-15 37,-17.8 35.3,-22 35.5,-24.5 32.6,-26 32,-29 30,-31.5 27,-33.6 22.5,-34 20,-34.8 18.4,-34 18,-32 16.5,-28.6 15,-26 14.5,-22.5 11.8,-17.3 13.5,-12 13.2,-9 12,-6 12.2,-4.5 9.2,-1 9.6,2.5 9.8,4 8.5,4.5 5.8,4.3 4.5,6.3 1.5,6.1 -2,4.8 -4.8,5.2 -7.5,4.4 -9,5 -11.5,6.9 -13.2,8.9 -15,10.9 -16.7,12.4 -17.5,14.7 -16.5,16.2 -16,19 -17,21 -15,23.7 -13,27 -10,29 -9.8,31.5 -8.5,33.2 -6.8,34',
 '49.3,-12 50.5,-15.5 49.5,-17.5 47.5,-24.5 45,-25.5 43.7,-23.5 43.3,-21.5 44.5,-16.2 46.5,-15.5 48,-13.5',
 '-5.7,50 1.4,51.3 1.7,52.7 0.3,53.4 -0.2,54.2 -1.6,55.6 -2.5,56 -1.8,57.6 -3.2,58.6 -5,58.6 -6.2,57.5 -5.6,56.3 -5,55.8 -4.8,54.8 -3.3,54.9 -3,53.5 -4.5,53.2 -4.5,52.2 -5.2,51.7 -3,51.4 -4.2,51.2',
 '-6,52.2 -6,53.9 -5.6,54.7 -7.3,55.3 -8.5,54.6 -9.9,54 -9.5,53 -10.3,51.9 -9.5,51.5 -8,51.8',
 '-22.5,63.9 -24,65.5 -22,66.4 -16.5,66.5 -14.5,65.5 -13.6,65 -15,64.3 -18.5,63.4',
 '79.9,6.2 81.8,7.4 81.3,8.6 80,9.8 79.7,8',
 '130.8,31.2 131.6,33.5 133,34.1 135,33.5 136.8,34.3 139.8,35 140.8,35.8 141,38.3 142,39.5 141.5,41.4 140,40.5 139.9,39 138.6,37.8 137,37 136,35.7 133,35.6 131,34.4 129.8,33.2 130.2,31.4',
 '140,41.5 141.2,41.8 143.2,42 145.5,43.3 141.8,45.4 140.5,43.2',
 '120.2,22.6 120.9,22 121.9,25 121,25 120.1,23.5',
 '120,18.5 122.3,18.5 122.2,16 124,13.8 121.8,13.9 120.5,14.5 120,16',
 '122,7 126.5,6.2 126.6,9 125.5,9.8 123.6,8.6',
 '95.3,5.6 97.5,5.2 100.4,2.2 104,-1 106,-3 105.8,-5.8 104.5,-5.8 102,-4 100.4,-1 98.7,1.7 96,4',
 '105.2,-6.8 108,-6.3 111,-6.5 114.5,-7.6 114.4,-8.7 110,-8.2 106.4,-7.4',
 '109,1.5 110.3,1.7 113,3.2 115.5,5.3 117,7 119.2,5.2 118,4.3 118.5,1 117.5,.5 116.5,-2.5 116,-4 113,-3.2 110.3,-3 109.4,-.5',
 '119.4,-5.5 120.4,-5.5 120.8,-2.6 121.5,-4.7 123,-4.5 121.2,-1.5 123.3,-.9 124.9,1.6 123,.9 120.2,.7 119.6,-.7 118.8,-2.8',
 '131,-1.3 134.2,-.9 138,-1.6 141,-2.6 145.8,-5.3 147.5,-6.2 147.7,-8.1 150,-10.6 146,-8.1 143.3,-9.1 142,-9.2 141,-9.1 138,-8.4 137.7,-5.2 133.5,-3.9 132,-2.8',
 '113.5,-22 114.2,-26 115,-30 115.6,-33.6 115,-34.4 118,-35 123.5,-33.9 126,-32.3 131,-31.5 134.2,-32.8 135.9,-34.9 137.8,-33 137.6,-35.6 139.5,-35.9 140.6,-38 143.5,-38.8 146.3,-39.1 148,-37.8 150,-37.4 150.9,-34.5 152.6,-32 153.6,-28.2 153,-25.3 150.8,-22.6 149.5,-22.3 146.3,-19 145.3,-15 143.5,-14 142.5,-10.8 141.6,-12.8 141.6,-17 139.5,-17.4 137,-15.8 135.5,-15 136.8,-12.3 132.6,-11.5 131,-12.2 129.5,-14.9 127,-13.8 125,-15 122.2,-17.4 121.5,-19.7 117,-20.6',
 '144.6,-40.7 148.3,-40.9 148,-43.2 146.5,-43.6 145.2,-42.2',
 '172.7,-34.4 174.5,-36.4 175.9,-37.5 178.5,-37.7 177,-39.5 176.8,-40 175,-41.4 174.6,-39.9 173.8,-39.2 174.5,-38 173.5,-35.5',
 '172.7,-40.5 174.3,-41.7 173,-43.8 171.3,-44.5 169.5,-46.6 166.5,-46 168.4,-44 171,-42.3'];
var HM_W=360, HM_H=161;
function hmXY(lon,lat){return [lon+180,(84-lat)*1.15];}
var hmPolys;
function hmPolygons(){
  return hmPolys||(hmPolys=HERO_LAND.map(function(p){return p.split(' ').map(function(q){var a=q.split(',').map(Number);return hmXY(a[0],a[1]);});}));
}
/* closed Catmull-Rom curve through the points: rounded coastlines instead of sharp corners */
function hmSmooth(P){
  var n=P.length,f=function(v){return v.toFixed(2);},d='M'+f(P[0][0])+' '+f(P[0][1]);
  for(var i=0;i<n;i++){
    var p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
    d+='C'+f(p1[0]+(p2[0]-p0[0])/6)+' '+f(p1[1]+(p2[1]-p0[1])/6)+' '+f(p2[0]-(p3[0]-p1[0])/6)+' '+f(p2[1]-(p3[1]-p1[1])/6)+' '+f(p2[0])+' '+f(p2[1]);
  }
  return d+'Z';
}
var hmDots;
function heroLand(){
  if(hmDots) return hmDots;
  var polys=hmPolygons();
  function inside(x,y){return polys.some(function(P){var c=false;for(var i=0,j=P.length-1;i<P.length;j=i++){if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;}return c;});}
  var d='',row=0;
  var px=0,py=0,f=function(v){return (+v.toFixed(1)).toString().replace(/^(-?)0\./,'$1.');};
  for(var y=1;y<HM_H;y+=1.6,row++) for(var x=(row%2)*.9+.45;x<HM_W;x+=1.8) if(inside(x,y)){d+='m'+f(x-px)+' '+f(y-py)+'h0';px=+x.toFixed(1);py=+y.toFixed(1);}
  return hmDots=d;
}
function heroMap(){
  var hub=hmXY(OFFICES[0][3],OFFICES[0][4]);
  var arcs=OFFICES.slice(1).map(function(o,i){
    var e=hmXY(o[3],o[4]),dx=e[0]-hub[0],dy=e[1]-hub[1],len=Math.sqrt(dx*dx+dy*dy);
    var cx=(hub[0]+e[0])/2,cy=Math.min(hub[1],e[1])-len*.32;
    return '<path class="hm-arc" pathLength="1" style="animation-delay:'+(i*.6)+'s" d="M'+hub.join(' ')+'Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+e.join(' ')+'"/>';
  }).join('');
  var cities=OFFICES.map(function(o,i){
    var c=hmXY(o[3],o[4]);
    return '<g class="hm-city" transform="translate('+c.join(' ')+')"><circle class="halo" r="2.6" style="animation-delay:'+(i*.5)+'s"/><circle class="core" r="'+(i?1.1:1.7)+'"/></g>';
  }).join('');
  var fill=hmPolygons().map(hmSmooth).join('');
  var pulses=arcs.replace(/hm-arc/g,'hm-pulse');
  var one='<svg viewBox="0 0 '+HM_W+' '+HM_H+'" preserveAspectRatio="xMidYMid meet"><path class="hm-fill" d="'+fill+'"/><path class="hm-land" d="'+heroLand()+'"/>'+arcs.replace(/hm-arc/g,'hm-arc hm-glow')+arcs+pulses+cities+'</svg>';
  return '<div class="hero-map" aria-hidden="true"><div class="hm-strip">'+one+one+one+'</div>'+heroSparks()+'</div>';
}
/* drifting specks of light */
function heroSparks(){
  var s='';for(var i=0;i<26;i++){var x=(i*97%100),y=(i*53%90)+5;s+='<i style="left:'+x+'%;top:'+y+'%;animation-delay:'+(i*.37%5).toFixed(2)+'s;animation-duration:'+(4+i%5)+'s"></i>';}
  return '<div class="hs">'+s+'</div>';
}

/* Hero feature: the "Confused? Find your way" guide as a dial. Order matches the guide's situations. */
var HQ_SIT=[
  ['Start a business','Starting or setting up a business'],
  ['Tax, GST or accounts','Tax, GST or accounts'],
  ['Protect a brand or idea','Protecting a name, idea or creation'],
  ['A dispute or notice','A dispute, notice or court case'],
  ['A deal or contract','A deal, contract or investment'],
  ['Stay compliant','Keeping my company compliant']
];
/* The six objects on the desk, drawn in a 100x100 box, same order as HQ_SIT */
var HQ_OBJ=(function(){
  var keys='',r,c,cells='',done=[0,1,2,3,5,6,8],k=0;
  for(r=0;r<4;r++)for(c=0;c<4;c++){var op=c===3, clr=(r===3&&c===0);
    keys+='<rect x="'+(27.4+c*7.6)+'" y="'+(50+r*8.6)+'" width="5.8" height="6.2" rx="1.4" fill="'+(op?'url(#hqKo)':clr?'url(#hqKr)':'url(#hqKg)')+'"/>'+
      '<rect x="'+(27.9+c*7.6)+'" y="'+(50.4+r*8.6)+'" width="4.8" height="1.4" rx=".7" fill="#fff" fill-opacity=".35"/>';}
  for(r=0;r<3;r++)for(c=0;c<5;c++,k++){var x=21+c*12.2,y=42+r*13;
    cells+='<rect x="'+x+'" y="'+y+'" width="8.4" height="8.4" rx="1.6" fill="'+(done.indexOf(k)>-1?'#E6FCF5':'#F8F9FA')+'" stroke="'+(done.indexOf(k)>-1?'#63E6BE':'#DEE2E6')+'" stroke-width=".8"/>';
    if(done.indexOf(k)>-1)cells+='<path class="tk" style="--t:'+(done.indexOf(k)*.35).toFixed(2)+'s" d="M'+(x+1.6)+' '+(y+4.4)+'l2.2 2.3 4.4-4.9" fill="none" stroke="#0CA678" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>';
    if(k===11)cells+='<circle cx="'+(x+4.2)+'" cy="'+(y+4.2)+'" r="6.6" fill="none" stroke="#F03E3E" stroke-width="1.5"/><path d="M'+(x+8)+' '+(y-3)+'v-6l5 2-5 2" fill="#F03E3E" stroke="#C92A2A" stroke-width=".5"/>';}
  return [
    // 1 certificate of incorporation: blue guilloche border, gold seal, ribbons
    '<defs><linearGradient id="hqPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFF4DC"/></linearGradient>'+
    '<radialGradient id="hqGold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".45" stop-color="#F7C948"/><stop offset="1" stop-color="#C98A04"/></radialGradient></defs>'+
    '<g transform="rotate(-7 50 50)"><rect x="9" y="22" width="82" height="58" rx="2.5" fill="url(#hqPaper)"/>'+
    '<rect x="12.5" y="25.5" width="75" height="51" rx="1" fill="none" stroke="#1C7ED6" stroke-width="1.6"/><rect x="15" y="28" width="70" height="46" fill="none" stroke="#74C0FC" stroke-width=".6" stroke-dasharray="1.6 1"/>'+
    '<path d="M35 37h30" stroke="#1864AB" stroke-width="3" stroke-linecap="round"/><path d="M24 46h52M24 51.5h52M24 57h34" stroke="#A5B4C8" stroke-width="1.5" stroke-linecap="round"/>'+
    '<path class="sig" d="M22 69c3-6 5 2 8-1s4-6 7-1 3 2 7-1" fill="none" stroke="#1C3D7A" stroke-width="1.3" stroke-linecap="round"/>'+
    '<path d="M65 70l-3.5 12 5-3 3 4.2 2.3-10.5z" fill="#1971C2"/><path d="M76 70l3.5 12-5-3-3 4.2-2.3-10.5z" fill="#E03131"/>'+
    '<circle cx="70.5" cy="65.5" r="9.4" fill="url(#hqGold)" stroke="#B07D06" stroke-width=".6"/><circle cx="70.5" cy="65.5" r="6.2" fill="none" stroke="#FFF8DB" stroke-width=".9" stroke-dasharray="1.4 1.1"/>'+
    '<path d="M70.5 61.5l1.2 2.5 2.7.3-2 1.8.6 2.7-2.5-1.4-2.5 1.4.6-2.7-2-1.8 2.7-.3z" fill="#FFF8DB"/></g>',
    // 2 calculator with a GST receipt
    '<defs><linearGradient id="hqCalc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B4A63"/><stop offset="1" stop-color="#1A2233"/></linearGradient>'+
    '<linearGradient id="hqLcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3F9D8"/><stop offset="1" stop-color="#8CE99A"/></linearGradient>'+
    '<linearGradient id="hqKg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1F3F5"/><stop offset="1" stop-color="#ADB5BD"/></linearGradient>'+
    '<linearGradient id="hqKo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFA94D"/><stop offset="1" stop-color="#F76707"/></linearGradient>'+
    '<linearGradient id="hqKr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8787"/><stop offset="1" stop-color="#E03131"/></linearGradient></defs>'+
    '<g transform="rotate(6 50 50)"><g class="tape"><path d="M50 6h28v46l-3.5 3-3.5-3-3.5 3-3.5-3-3.5 3-3.5-3-3.5 3-3.5-3z" fill="#FFFFFF" stroke="#E9ECEF" stroke-width=".5"/>'+
    '<text x="64" y="14.2" text-anchor="middle" font-family="Nunito,sans-serif" font-size="4.6" font-weight="900" letter-spacing=".3" textLength="22" lengthAdjust="spacingAndGlyphs" fill="#1971C2">GST INVOICE</text>'+
    '<path d="M55 20h18M55 25.5h12M55 31h18M55 36.5h9" stroke="#A5D8FF" stroke-width="1.4" stroke-linecap="round"/><path d="M55 44h18" stroke="#1864AB" stroke-width="1.8" stroke-linecap="round"/></g>'+
    '<rect x="21" y="25" width="40" height="64" rx="6" fill="url(#hqCalc)"/><rect x="21.6" y="25.6" width="38.8" height="62.8" rx="5.5" fill="none" stroke="#fff" stroke-opacity=".18"/>'+
    '<rect x="26.5" y="31" width="29" height="14" rx="2" fill="url(#hqLcd)" stroke="#2B8A3E" stroke-width=".6"/>'+
    '<text x="53" y="41.6" text-anchor="end" font-family="Nunito,sans-serif" font-size="8.4" font-weight="900" fill="#1B4332">18%</text>'+keys+'</g>',
    // 3 brand notebook: violet cover, glowing idea bulb, TM badge
    '<defs><linearGradient id="hqNb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9775FA"/><stop offset="1" stop-color="#5F3DC4"/></linearGradient>'+
    '<radialGradient id="hqBulb" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#FFF9DB"/><stop offset=".55" stop-color="#FFD43B"/><stop offset="1" stop-color="#FAB005"/></radialGradient></defs>'+
    '<g transform="rotate(8 50 50)"><rect x="20" y="13" width="60" height="74" rx="4" fill="url(#hqNb)"/><rect x="20" y="13" width="11" height="74" rx="3" fill="#4C2A9E"/>'+
    '<path d="M24 20v60" stroke="#B197FC" stroke-width=".8" stroke-dasharray="2 2.4"/><rect x="72" y="13" width="3.6" height="74" fill="#FF922B"/>'+
    '<circle class="glow" cx="52" cy="42" r="16" fill="#FFE066" fill-opacity=".55"/>'+
    '<path d="M52 30a10 10 0 0 0-6 18c1.2 1 1.6 2.2 1.6 3.6v1.6h8.8v-1.6c0-1.4.4-2.6 1.6-3.6a10 10 0 0 0-6-18z" fill="url(#hqBulb)" stroke="#E67700" stroke-width=".8"/>'+
    '<rect x="47.6" y="54.2" width="8.8" height="2.6" rx="1" fill="#CED4DA"/><rect x="48.4" y="57.4" width="7.2" height="2.4" rx="1" fill="#ADB5BD"/>'+
    '<path d="M50 46l2-5 2 5" fill="none" stroke="#E67700" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<rect x="57" y="22" width="15" height="9" rx="4.5" fill="#fff"/><text x="64.5" y="29" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6.8" font-weight="900" fill="#5F3DC4">TM</text>'+
    '<path d="M38 73h28M38 78h18" stroke="#D0BFFF" stroke-width="1.4" stroke-linecap="round"/></g>',
    // 4 legal notice: kraft envelope, red wax seal, NOTICE stamp, postage stamp
    '<defs><linearGradient id="hqEnv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8E3B5"/><stop offset="1" stop-color="#E9C46A"/></linearGradient>'+
    '<radialGradient id="hqWax" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF8787"/><stop offset=".5" stop-color="#E03131"/><stop offset="1" stop-color="#9B1C1C"/></radialGradient></defs>'+
    '<g transform="rotate(-5 50 50)"><rect x="9" y="24" width="82" height="54" rx="2.5" fill="url(#hqEnv)"/>'+
    '<path d="M9 77l31-23M91 77l-31-23" stroke="#C9A24B" stroke-width="1"/><path d="M9 26l41 29 41-29v-1.5H9z" fill="#F1D08A" stroke="#C9A24B" stroke-width=".8"/>'+
    '<circle cx="50" cy="55" r="9" fill="url(#hqWax)"/><circle cx="50" cy="55" r="5.6" fill="none" stroke="#FFC9C9" stroke-opacity=".7" stroke-width="1"/>'+
    '<path d="M46.8 53.5l3.2 3.6 3.2-3.6" fill="none" stroke="#FFE3E3" stroke-width="1.1" stroke-linecap="round"/>'+
    '<rect x="73" y="28" width="13" height="15" fill="#fff" stroke="#fff" stroke-width="1.4" stroke-dasharray="1 1"/><rect x="74.5" y="29.5" width="10" height="12" fill="#4DABF7"/><circle cx="79.5" cy="35.5" r="3" fill="#FFD43B"/>'+
    '<g transform="rotate(-12 31 38)"><rect x="15" y="32" width="34" height="12" rx="1" fill="#fff" fill-opacity=".35" stroke="#E03131" stroke-width="1.4"/>'+
    '<text x="32" y="40.6" text-anchor="middle" font-family="Nunito,sans-serif" font-size="7" font-weight="900" letter-spacing="1" fill="#E03131">NOTICE</text></g></g>',
    // 5 contract being signed: teal headed agreement, fountain pen with gold nib
    '<defs><linearGradient id="hqPen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#343A40"/><stop offset=".5" stop-color="#868E96"/><stop offset="1" stop-color="#212529"/></linearGradient>'+
    '<linearGradient id="hqNib" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E8A317"/><stop offset=".5" stop-color="#FFE8A3"/><stop offset="1" stop-color="#C98A04"/></linearGradient></defs>'+
    '<g transform="rotate(-4 50 50)"><rect x="18" y="8" width="56" height="82" rx="2.5" fill="#FFFFFF"/><rect x="18" y="8" width="56" height="12" rx="2.5" fill="#12B886"/>'+
    '<text x="46" y="16.4" text-anchor="middle" font-family="Nunito,sans-serif" font-size="5.4" font-weight="900" letter-spacing=".8" fill="#fff">AGREEMENT</text>'+
    '<path d="M27 28h38M27 34h38M27 40h38M27 46h30M27 52h38M27 58h24" stroke="#C3CFD9" stroke-width="1.3" stroke-linecap="round"/>'+
    '<rect x="26" y="64" width="10" height="3" rx="1.5" fill="#FFD43B"/><path d="M27 81h32" stroke="#ADB5BD" stroke-width=".8"/>'+
    '<path class="sig" d="M29 78c4-9 6 3 9-2s5-7 8-1 4 3 9-3" fill="none" stroke="#1C7ED6" stroke-width="1.5" stroke-linecap="round"/>'+
    '<g transform="rotate(35 72 56)"><rect x="68" y="16" width="8.6" height="44" rx="4" fill="url(#hqPen)"/><rect x="68" y="38" width="8.6" height="3.2" fill="url(#hqNib)"/>'+
    '<rect x="74.4" y="19" width="1.8" height="16" rx=".9" fill="url(#hqNib)"/><path d="M68.4 60h7.8l-3.9 11.5z" fill="url(#hqNib)"/><path d="M72.3 63v6" stroke="#7A5200" stroke-width=".6"/></g></g>',
    // 6 compliance calendar: green header, metal rings, ticked due dates, red deadline flag
    '<defs><linearGradient id="hqCal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20C997"/><stop offset="1" stop-color="#087F5B"/></linearGradient>'+
    '<linearGradient id="hqRing" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#868E96"/><stop offset=".5" stop-color="#F1F3F5"/><stop offset="1" stop-color="#868E96"/></linearGradient></defs>'+
    '<g transform="rotate(6 50 50)"><rect x="15" y="17" width="70" height="72" rx="4" fill="#FFFFFF"/><path d="M15 34V21a4 4 0 014-4h62a4 4 0 014 4v13z" fill="url(#hqCal)"/>'+
    '<rect x="28.5" y="10" width="4" height="12" rx="2" fill="url(#hqRing)"/><rect x="67.5" y="10" width="4" height="12" rx="2" fill="url(#hqRing)"/>'+
    '<text x="50" y="29" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6.8" font-weight="900" letter-spacing="1.4" fill="#fff">DUE DATES</text>'+cells+'</g>'
  ];
})();
function heroQuest(){
  var items=HQ_SIT.map(function(s,i){
    var a=(-90+60*i)*Math.PI/180;
    return '<button type="button" class="hq-item" data-hq="'+i+'" style="--i:'+i+';left:'+(50+36*Math.cos(a)).toFixed(2)+'%;top:'+(50+36*Math.sin(a)).toFixed(2)+'%" aria-label="'+s[1]+'">'+
      '<svg viewBox="0 0 100 100" aria-hidden="true">'+HQ_OBJ[i]+'</svg><b>'+(i+1)+'</b><span class="hq-cap" aria-hidden="true">'+s[0]+'</span><span class="hq-tip '+(i>=2&&i<=4?'dn':'up')+'" aria-hidden="true"><i>'+(i+1)+'</i>'+s[0]+'</span></button>';
  }).join('');
  return '<div class="media arch hq">'+
    '<div class="hq-desk"><span class="hq-lamp" aria-hidden="true"></span>'+
      '<div class="hq-hub"><small>Chapter I</small><b>What is on your desk?</b></div>'+items+'</div></div>';
}

/* Home: "What we do", rebuilt as four practice-group cards (reference design) */
function whatWeDo(){
  return '<section class="section" id="what-we-do" style="background:var(--ivory)"><div class="container">'+
    '<div class="xhead"><div><span class="eyebrow" data-reveal>What we do</span><h2 class="split" data-split>'+split('Corporate law, tax and compliance services built around <em>how businesses actually work.</em>')+'</h2></div>'+
    '<p class="lead" data-reveal style="--d:.15s">Thirty-one services across corporate law, taxation, litigation and intellectual property, in six groups, for Indian businesses, NRIs and US companies doing business in India. From company incorporation, ROC filings and FEMA compliance to GST and income tax advisory, M&amp;A, contract drafting, NCLT and arbitration matters and trademark registration, each matter is led by the lawyers, company secretaries and chartered accountants who do the work.</p></div>'+
    '<div class="xg3">'+SVC_GROUPS.map(function(g,i){
      var list=g.list.filter(function(k){return !SVC_LEAD[k];}).map(function(k){return {href:hrefOf(k),t:svcBy(k).title};});
      if(g.k==='setup') list.push({href:'#/india-entry',t:'India Entry Desk'});
      return '<div class="xcard" data-reveal style="--d:'+(i%3*.08)+'s"><div class="num">0'+(i+1)+'</div><h3>'+g.t+'</h3><p>'+g.d+'</p><ul>'+
        list.slice(0,5).map(function(s){return '<li><a href="'+s.href+'">'+s.t+'</a><span>&rarr;</span></li>';}).join('')+
        '</ul><a class="more" href="'+groupHref(g)+'">See all in this group <i>&rarr;</i></a></div>';
    }).join('')+'</div></div></section>';
}

/* India Entry: the three paths, shared by the home teaser and the India Entry page */
var IE_ICON={
  cart:'<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6"/></svg>',
  globe:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  team:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 6 4.8"/></svg>',
  arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
var IE_PATHS=[
  ['sell','01','Sell into India','cart','India’s younger buyers pay for quality: premium coffee, chocolate, protein and wellness brands are proving it. We handle market entry strategy, entity set-up, approvals, distribution partners and ongoing compliance.'],
  ['export','02','Export to India','globe','India is a priority market for US exporters in sectors from healthcare and ICT to food, education and clean technology. We explain tariffs, licences, distribution and payment in plain language.'],
  ['offshore','03','Build an offshore team','team','From a 10-person legal or healthcare back office to a 200-person technology centre: strategy, entity, hiring, data protection, incentives and go-live.']
];
var IE_IMG={sell:['1556742049-0cfed4f6a45d','A shopkeeper serving a customer at a retail counter'],export:['1494412574643-ff11b0a5c1c3','Shipping containers stacked at a busy port'],offshore:['1504384308090-c894fdcc538d','A large open-plan office with teams at work']};
function ieCollage(){
  var t=[['/assets/images/offices/delhi.jpg','India Gate, New Delhi','New Delhi'],
    [U('1522202176988-66273c2fd55f',700),'Young professionals working together over coffee','Young, affluent consumers'],
    [U('1494412574643-ff11b0a5c1c3',700),'Shipping containers at a busy port','Tariffs &amp; product rules'],
    [U('1504384308090-c894fdcc538d',700),'A large open-plan office','Capability centres'],
    [U('1495474472287-4d71bcdd2085',700),'Friends sharing cups of premium coffee','Premium coffee &amp; food'],
    [U('1441986300917-64674bd600d8',700),'A fashion and lifestyle retail store','Fashion &amp; lifestyle brands']];
  return '<div class="ie-collage" aria-label="India at a glance">'+t.map(function(x,i){return '<figure class="c'+(i+1)+'" data-reveal="scale" style="--d:'+(i*.07)+'s"><img src="'+x[0]+'" alt="'+x[1]+'" loading="lazy" decoding="async"><figcaption>'+x[2]+'</figcaption></figure>';}).join('')+'</div>';
}
function indiaTeaser(){
  return '<section class="section" style="background:var(--ivory)"><div class="container">'+
    '<div class="xhead"><div><span class="eyebrow" data-reveal>India Entry Desk</span><h2 class="split" data-split>'+split('Coming to India? <em>Start with the right path.</em>')+'</h2></div>'+
    '<div><p class="lead" data-reveal style="--d:.15s;margin-bottom:14px">For US and other foreign companies entering India, we take you from the first question to a running Indian entity, and stay on for compliance, tax and payroll.</p><a class="link" data-reveal href="#/india-entry">Visit the India Entry Desk '+ARROW+'</a></div></div>'+
    '<div class="xg3">'+IE_PATHS.map(function(c,i){return '<a class="xcard x-photo" href="#/india-entry?to='+c[0]+'" data-reveal style="--d:'+(i*.08)+'s"><div class="x-ph"><img src="'+U(IE_IMG[c[0]][0],700)+'" alt="'+IE_IMG[c[0]][1]+'" loading="lazy" decoding="async"></div><div class="num">'+c[1]+'</div><h3>'+c[2]+'</h3><p>'+c[4]+'</p><span class="more">Explore <i>&rarr;</i></span></a>';}).join('')+'</div>'+
  '</div></section>';
}

var V = {};
function questSec(){return '<section class="section quest-sec" data-theme="light"><div class="container">'+
  '<div class="quest-head"><span class="eyebrow" data-reveal>Your guide</span><h2 class="split" data-split>'+split('Confused? <em>Find your way.</em>')+'</h2>'+
  '<p class="lead qh-tap" data-reveal style="--d:.15s"><span>Tap an item on the desk. Each dial takes one tap and leads to your plan.</span></p>'+
  '<p class="qh-seo" data-reveal style="--d:.2s">Not sure whether you need a corporate lawyer, a company secretary or a chartered accountant? Our guide maps everyday business problems to the right legal and tax service, from company incorporation and ROC compliance to GST and income tax notices, trademark registration, contract drafting, legal notice replies and compliance due dates, for businesses in New Delhi and across India.</p>'+
  '<ul class="qh-tags" data-reveal style="--d:.25s"><li>Company incorporation</li><li>ROC &amp; MCA filings</li><li>GST &amp; income tax</li><li>Trademark registration</li><li>Contract drafting</li><li>Legal notice reply</li><li>Compliance calendar</li></ul>'+
  '</div>'+
  '<div class="arch-wrap" data-reveal="scale"><div class="arch-frame"></div>'+heroQuest()+
  '</div><div class="qh-go-row" data-reveal><button type="button" class="btn btn-gold hq-go" data-hq="">Start your guide '+ARROW+'</button></div></div></section>';}
V.home = function(){
  setSchema([faqLD(HOME_FAQS.map(function(f){return [f.q,f.a];}))]);
  var chapters=[
    ['In the court of law','We have dedicated, specialised professionals to fight your legal battles inside the court, with more than 10 lawyers dedicated to each specialisation we offer.','<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M5 5L3 7M19 5l2 2"/>'],
    ['Beyond the courtroom','Business is not just about law. We take care of your needs outside the court too, be it valuation, bookkeeping, taxation or liaisoning, with a clear approach for each.','<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="9" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v10M5 17v-3h14v3"/>'],
    ['Corporate advisory','With 100+ renowned clients, we have reached milestones in corporate advisory: launching IPOs, complex transactions, overseas direct investment and allied matters.','<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 10.5-4M15 18l2 2 5-5"/>'],
    ['Tribunals','Tribunals are complex and need special expertise. Our specialists in each area of law appear before tribunals such as the NCLT, SAT, SEBI, RERA and more.','<path d="M2 5c3-1.5 6.5-1.5 10 1 3.5-2.5 7-2.5 10-1v14c-3-1.5-6.5-1.5-10 1-3.5-2.5-7-2.5-10-1z"/><path d="M12 6v14"/>']
  ];
  var checks=['Court matters handled','Business needs beyond court','Corporate advisory','Tribunal representation'];
  return ''+
  '<section class="hero hero-dark hero-photo" data-theme="dark"><div class="hp-bg" aria-hidden="true"></div>'+'<div class="container hero-grid"><div>'+
    '<span class="eyebrow" data-reveal>Juris Consultants · Corporate Legal Advisory</span>'+
    '<h1 class="split" data-split>'+split('Precision legal &amp; strategic advisory for <em>global business excellence.</em>')+'</h1>'+
    '<p class="lead" data-reveal style="--d:.5s">Corporate lawyers, chartered accountants and company secretaries in New Delhi for company law, tax, M&amp;A, compliance and commercial disputes, advising businesses across India and US companies investing in India.</p>'+
    '<div class="hero-actions" data-reveal style="--d:.65s"><a href="'+BOOK_URL+'" target="_blank" rel="noopener" class="btn btn-gold">Book a consultation '+ARROW+'</a><a href="#/services" class="btn btn-ghost">Explore services</a></div>'+
    '<div class="hero-meta" data-reveal style="--d:.8s"><div><strong>1000+</strong>Cases handled</div><div><strong>7</strong>Global offices</div><div><strong>31</strong>Services</div></div>'+
  '</div>'+
  '<div class="hero-blank">'+
    '<div class="seal hp-seal" aria-hidden="true"><svg class="ring-txt" viewBox="0 0 120 120"><defs><path id="circ" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"/></defs>'+
    '<text textLength="292" lengthAdjust="spacing"><textPath href="#circ">Straight to the point · Juris Consultants · </textPath></text><circle class="dots" cx="60" cy="60" r="36"/></svg>'+
    '<svg class="core" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28.5" fill="none" stroke="#EE4F33" stroke-width="1.2"/><svg x="16" y="15.5" width="28" height="29" viewBox="0 0 35 37"><use href="#jc-mark"/></svg></svg></div>'+
  '</div>'+
  '</div><div class="scroll-cue" aria-hidden="true">Scroll<i></i></div></section>'+

  questSec()+

  '<div class="marquee" aria-label="Laws we work with"><div class="marquee-track">'+
    (function(){var l=['Companies Act, 2013','FEMA, 1999','SEBI (LODR) Regulations','CGST Act, 2017','Insolvency & Bankruptcy Code, 2016','Arbitration & Conciliation Act, 1996','Trade Marks Act, 1999','Indian Contract Act, 1872','LLP Act, 2008'];var s=l.map(function(x){return '<span>'+x+'</span>';}).join('');return s+s;})()+
  '</div></div>'+

  '<section class="section about-home" aria-label="About us"><div class="container about-grid">'+
    '<div class="about-media"><div class="ab-stack" data-reveal="scale"><div class="ab-main"><img src="/assets/images/about-gavel-scales.jpg" alt="Gavel and scales of justice on a lawyer&rsquo;s desk" width="900" height="600" loading="lazy"></div>'+
      '<svg class="ab-line" viewBox="0 0 100 90" aria-hidden="true"><path pathLength="1" d="M0 84V50A50 50 0 0 1 100 50V84a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"/><path class="run" pathLength="1" d="M0 84V50A50 50 0 0 1 100 50V84a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"/></svg>'+
      '<div class="ab-inset"><img src="/assets/images/team-meeting.jpg" alt="Advisers discussing a matter around a laptop" width="979" height="733" loading="lazy"></div><div class="ab-badge"><b><span data-counter="1000">1000</span><sup>+</sup></b><small>Cases handled</small></div><div class="ab-tag"><i></i>Law · Tax · Compliance</div></div></div>'+
    '<div class="about-txt"><span class="eyebrow" data-reveal>Who we are</span>'+
      '<h2 class="split" data-split>'+split('Bridging traditional legal wisdom with <em>modern corporate speed.</em>')+'</h2>'+
      '<p class="about-body" data-reveal>Juris Consultants Private Limited is a corporate law firm in New Delhi where lawyers, company secretaries and chartered accountants work on the same file. You explain your matter once, and the legal, tax and compliance sides are looked at together.</p>'+
      '<dl class="about-pts">'+[
        ['Company law and transactions','Company registration, ROC filings, secretarial compliance, securities law and M&amp;A.'],
        ['Tax and foreign investment','GST and income tax, tax disputes, FEMA and inbound or outbound investment.'],
        ['Disputes and intellectual property','Commercial litigation, NCLT matters, and protection for brands, content and inventions.'],
        ['Who we work with','Start-ups, established Indian businesses, NRIs, and US companies entering India.']
      ].map(function(x,i){return '<div data-reveal style="--d:'+(i*.08)+'s"><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>';}).join('')+'</dl>'+
      '<p class="about-body" data-reveal>Every matter has a named senior professional. Before work begins, you know who is responsible, what happens next and what it will cost.</p>'+
      '<div data-reveal class="about-go"><a href="#/about" class="btn">More about the firm '+ARROW+'</a></div>'+
    '</div>'+
  '</div></section>'+

  whatWeDo()+

  '<section class="htrack-sec dark" aria-label="Core services"><div class="htrack-stage">'+
    '<div class="htrack-head"><div><span class="eyebrow">Our core services</span><h2 style="margin-top:14px">Many services. <em>One team.</em></h2></div><p style="max-width:40ch;margin:0">Most business problems touch more than one area of law. Our teams work together, so you have one firm and one point of contact.</p></div>'+
    (function(){var c=SERVICES.map(function(s){return '<a class="pcard tilt" href="'+hrefOf(s.slug)+'">'+img(s.img,s.title,800,s.mark)+'<div class="body"><span class="idx">'+s.lab+'</span><h3>'+s.title+'</h3><p>'+s.short+'</p>'+practiceDetail(s)+'<span class="go">View service <i>→</i></span></div></a>';}).join('')+
    '<div class="htrack-end"><h3 style="color:#F6F1E6;font-size:2.2rem">Not sure which service you need?</h3><p>Answer a few questions and the guide will point you to the right ones.</p><a class="btn btn-gold" href="#/guide" style="align-self:flex-start">Use the guide '+ARROW+'</a></div>';
      c=c.replace(/loading="lazy"/g,'loading="eager"');
      return '<div class="htrack-wrap">'+ringArrow(-1)+'<div class="htrack"><div class="hgroup">'+c+'</div><div class="hgroup" aria-hidden="true">'+c.replace(/<a /g,'<a tabindex="-1" ')+'</div></div>'+ringArrow(1)+'</div>';})()+
    ''+
  '</div></section>'+

  indiaTeaser()+

  '<section class="section numbers"><div class="container"><div class="two-col">'+
    '<div><span class="eyebrow" data-reveal>The firm in numbers</span><h2 class="split" data-split style="margin-top:16px">'+split('Built for businesses that <em>cross borders.</em>')+'</h2></div>'+
    '<div><p class="lead" data-reveal>Clients come to us at incorporation and stay through growth, fundraising, disputes and expansion abroad. Our offices in Singapore, Houston, New York and Dublin handle inbound investment into India and outbound expansion by Indian companies to the US, Singapore and Ireland.</p><a class="link" data-reveal href="#/about">Read our story '+ARROW+'</a></div>'+
  '</div><div class="stats" style="margin-top:20px">'+
    '<div class="stat" data-reveal><b><span data-counter="1000">0</span><sup>+</sup></b><span>Cases handled</span></div>'+
    '<div class="stat" data-reveal style="--d:.1s"><b><span data-counter="31">0</span></b><span>Services</span></div>'+
    '<div class="stat" data-reveal style="--d:.2s"><b><span data-counter="7">0</span></b><span>Global offices</span></div>'+
    '<div class="stat" data-reveal style="--d:.3s"><b><span data-counter="15">0</span><sup>+</sup></b><span>Lawyers, CS &amp; CAs</span></div>'+
  '</div>'+
  '<div style="margin-top:var(--sec)" data-reveal><span class="eyebrow">Where we appear</span><div class="forums"><span>Supreme Court of India</span><span>High Courts</span><span>NCLT</span><span>NCLAT</span><span>Securities Appellate Tribunal</span><span>SEBI</span><span>RBI</span><span>RERA</span><span>Registrars of Companies (ROCs)</span><span>Regional Directors (RDs)</span><span>Arbitral Tribunals</span></div></div>'+
  '</div></section>'+

  '<section class="section dark tq-sec"><div class="container"><div class="tq2-head"><span class="eyebrow" data-reveal>Testimonials</span><h2 class="split" data-split>'+split('What our <em>clients say</em>')+'</h2>'+
    '<p class="lead" data-reveal style="--d:.15s">Founders, finance heads and global businesses trust us with their law, tax and compliance. Here is what they say about working with our team.</p></div></div>'+testiRow()+'</section>'+
  '<section class="section" style="padding-top:0"><div class="container"><span class="eyebrow" data-reveal>Popular services</span><h2 class="split" data-split style="margin:16px 0 30px">'+split('Most requested <em>services</em>')+'</h2></div>'+mostRequested()+'</section>'+

  '<section class="section" style="background:var(--ivory)"><div class="container"><div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:46px"><div><span class="eyebrow" data-reveal>Insights</span><h2 class="split" data-split style="margin-top:14px">'+split('From the <em>knowledge hub</em>')+'</h2></div></div>'+
    comingSoon()+'</div></section>'+
  clientLogos()+
  homeFaqSec()+
  '<section class="section home-offices" style="background:var(--ivory);padding-top:0"><div class="container"><span class="eyebrow" data-reveal>Offices</span><h2 class="split" data-split style="margin:16px 0 46px">'+split('Visit <em>us</em>')+'</h2>'+officeRow()+'</div></section>'+
  '<div style="background:var(--ivory);padding-top:1px">'+cta()+'</div>'+
  vmvSec();
};

V.about = function(){
  var chap=[
    ['Origin','Built on trust, precision and long-term relationships','Our team of professionals has extensive experience handling complex legal challenges, delivering speedy and high-quality service across commercial and corporate law, financial matters, and petitions before every forum of justice. We build lasting relationships with clients based on trust, professionalism and results that exceed expectations, not one-off transactional engagements.',IMG.books],
    ['Practice','Every service, one file','Company law, securities, litigation, contracts, audit, tax and intellectual property sit together in one firm. A transaction is reviewed for its corporate, tax and regulatory effect at the same time.',IMG.desk],
    ['Reach','From New Delhi to four countries','Our head office in New Delhi and our Noida and Pune offices serve clients across India. Offices in Singapore, Houston, New York and Dublin support companies moving into or out of India.',IMG.tower],
    ['Promise','Confidential, direct, accountable','Every matter has a named senior professional. You know who is responsible, what happens next and what it will cost, before work begins.',IMG.handshake]
  ];
  return pageHero('About us','We have the right workforce, at the right place, <em>for your right work.</em>','Juris Consultants Private Limited is a corporate law, tax and compliance firm headquartered in New Delhi, with offices in Noida, Pune, Singapore, Houston, New York and Dublin. We specialise in company law, securities law, labour law, intellectual property, taxation and foreign exchange law (FEMA) for Indian and international businesses.',IMG.office,[['About']])+
  '<section class="section"><div class="container"><div class="fill-row"><span class="eyebrow" data-reveal>Who we are</span><p class="fill fill-wide" data-fill>We help businesses in India and the US <span class="g">start, grow, raise capital, resolve disputes</span> and <span class="g">expand abroad</span>, with lawyers, company secretaries and chartered accountants working on the same file.</p></div></section>'+
  '<section class="section" style="padding-top:0"><div class="container chap-sec" data-chapters>'+
    '<div class="chap-sticky">'+chap.map(function(c,i){return img(c[3],c[1],1100,c[0][0],(i===0?'on ':'')+'tint');}).join('')+'<span class="label" data-chap-label>'+chap[0][0]+'</span></div>'+
    '<div class="chap-list">'+chap.map(function(c,i){return '<article class="'+(i===0?'on':'')+'"><span class="num">CHAPTER 0'+(i+1)+' — '+c[0].toUpperCase()+'</span><h3>'+c[1]+'</h3><p>'+c[2]+'</p></article>';}).join('')+'</div>'+
  '</div></section>'+
  '<section class="section dark values-sec"><img class="v-bg" src="'+U('1589994965851-a8f479c573a9',1800)+'" alt="" aria-hidden="true" loading="lazy" decoding="async"><div class="container"><span class="eyebrow" data-reveal>Our values</span><h2 class="split values-h" data-split style="margin:12px 0 26px">'+split('Integrity, precision, <em>modern legal innovation</em>')+'</h2>'+
    '<div class="pillars" data-reveal>'+
      '<div class="pillar"><div class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg></div><h3>Integrity</h3><p>Advice that holds up under scrutiny, whether from a regulator, a counterparty or a tribunal.</p></div>'+
      '<div class="pillar"><div class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></div><h3>Precision</h3><p>Every structure and document built around your specific commercial position, not a boilerplate template.</p></div>'+
      '<div class="pillar"><div class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/></svg></div><h3>Modern Legal Innovation</h3><p>Technology-driven workflows and cross-border coordination that keep pace with how business is done today.</p></div>'+
    '</div></div></section>'+
  '<section class="section"><div class="container two-col"><div><span class="eyebrow" data-reveal>Why Juris</span><h2 class="split" data-split style="margin-top:16px">'+split('Four reasons clients <em>stay with us</em>')+'</h2><p class="lead" data-reveal style="margin-top:20px">Experience brings professionalism, real confidentiality and a skilled team. Here is what that means for businesses in India and for companies investing from the US and abroad.</p><figure class="why-ph" data-reveal="scale"><img src="/assets/images/team-meeting.jpg" alt="Juris Consultants lawyers and advisers in a client meeting" width="979" height="733" loading="lazy" decoding="async"><figcaption><b>1,000+</b><span>matters handled by one connected team across 7 offices</span></figcaption></figure></div>'+
    '<ol class="why">'+
      '<li data-reveal><div><h4>Tailored Corporate Strategy</h4><p>Structures built around your commercial goals, not a standard template.</p></div></li>'+
      '<li data-reveal><div><h4>End-to-End Compliance</h4><p>Secretarial and tax compliance managed on a single running calendar.</p></div></li>'+
      '<li data-reveal><div><h4>Pan-India &amp; International Reach</h4><p>Litigation and arbitration support across Indian forums and abroad.</p></div></li>'+
      '<li data-reveal><div><h4>Cross-Border Coordination</h4><p>Offices in New Delhi, Noida, Pune, Singapore, Houston, New York and Dublin working as one team.</p></div></li>'+
    '</ol></div></section>'+
  '<section class="section" style="background:var(--ivory)"><div class="container"><span class="eyebrow" data-reveal>Our offices</span><h2 class="split" data-split style="margin:16px 0 46px">'+split('Seven offices, <em>one standard</em>')+'</h2>'+
    ''+officeRow()+''+
    '<div style="margin-top:50px;display:flex;gap:14px;flex-wrap:wrap" data-reveal><a class="btn" href="#/team">Meet the team '+ARROW+'</a><a class="btn btn-ghost" href="#/services">See our services</a></div>'+
  '</div></section>';
};

V.svclist = function(){
  setSchema([bcLD([['Home',SITE+'/'],['Services',SITE+'/services/']]),{'@type':'ItemList','name':'Juris Consultants services','itemListElement':ALL_SVC.map(function(a,i){return {'@type':'ListItem','position':i+1,'name':a.title,'url':SITE+'/'+pathOf(a.slug)};})}]);
  return pageHero('Services','Every service, <em>in one place.</em>','Corporate law, tax, compliance, disputes, IPR and cross-border services in India, from GST registration and company registration to M&amp;A and NCLT matters, for Indian businesses, NRIs and US companies.',IMG.justice,[['Services']])+
  '<div class="sv-bar"><div class="container"><nav class="sv-jump" aria-label="Service groups">'+SVC_GROUPS.map(function(g){return '<a href="'+groupHref(g)+'" data-to="sv-'+g.k+'">'+g.t+' <small>'+g.list.length+'</small></a>';}).join('')+'</nav>'+
    '<label class="sv-find"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="sv-q" placeholder="Search services" aria-label="Search services"></label></div></div>'+
  SVC_GROUPS.map(function(g,gi){
    return '<section class="section sv-g" id="sv-'+g.k+'"'+(gi%2?' style="background:var(--ivory)"':'')+'><div class="container sg"><div class="sg-l"><span class="eyebrow" data-reveal>'+g.list.length+' services</span><h2 class="split" data-split>'+split(g.t)+'</h2><p class="lead" data-reveal>'+g.d+'</p>'+
      (g.also.length?'<div class="sg-also" data-reveal><b>Often needed with these</b>'+g.also.map(function(k){return '<a href="'+hrefOf(k)+'">'+svcBy(k).title+'</a>';}).join('')+'</div>':'')+
      '<a class="link" data-reveal href="#/guide?need='+g.k+'">Help me choose '+ARROW+'</a></div>'+
      '<div class="sg-grid">'+g.list.map(function(k,i){var c=relCard(svcBy(k),i);return SVC_LEAD[k]?c.replace('class="rcard"','class="rcard lead"').replace('<div class="rbody">','<div class="rbody"><span class="rtag">Overview</span>'):c;}).join('')+'</div></div></section>';}).join('')+
  '<p class="sv-none" hidden>No service matches that search. <a class="link" href="#/contact">Ask our team</a> or <a class="link" href="#/guide">use the guide</a>.</p>'+
  '<section class="section dark"><div class="container two-col"><div><span class="eyebrow" data-reveal>How we work</span><h2 class="split" data-split style="margin-top:16px">'+split('Five steps on <em>every matter</em>')+'</h2><figure class="hw-ph" data-reveal="scale"><img src="'+U('1542744173-8e7e53415bb0',1000)+'" alt="Advisers and a client working through a matter around a table" loading="lazy" decoding="async"><figcaption><b><i>Listen</i> &rarr; <i>Diagnose</i> &rarr; <i>Strategy</i> &rarr; <i>Execute</i> &rarr; <i>Stay compliant</i></b><span>One team, start to finish</span></figcaption></figure></div>'+
  '<ol class="why flow" data-flow>'+
    ['Listen|We read your documents before we meet.','Diagnose|You get the legal position in plain language.','Strategy|Route, timeline and fees, agreed in writing.','Execute|Drafting, filing, negotiation or representation.','Stay compliant|Follow-up filings and reviews go on a calendar.'].map(function(x){x=x.split('|');return '<li data-reveal><i class="fl" aria-hidden="true"></i><div><h4>'+x[0]+'</h4><p style="color:#C2B3B0">'+x[1]+'</p></div></li>';}).join('')+
  '</ol></div></section>'+
  '<div class="cta-gap">'+cta()+'</div>';
};
function initServices(){
  var q=document.getElementById('sv-q'); if(!q) return;
  q.addEventListener('input',function(){
    var t=q.value.trim().toLowerCase(), any=0;
    app.querySelectorAll('.sv-g').forEach(function(g){var n=0;
      g.querySelectorAll('.rcard').forEach(function(c){var s=svcByHref(c.getAttribute('href')), txt=(c.textContent+' '+(s?s.title+' '+s.short+' '+s.offer.join(' '):'')).toLowerCase(), ok=!t||txt.indexOf(t)>-1; c.hidden=!ok; if(ok){n++;c.classList.add('in');}});
      g.hidden=!n; any+=n;});
    app.querySelector('.sv-none').hidden=any>0;
  });
}
function svcByHref(h){var p=(h||'').replace(/\/$/,'').split('/').pop(), k=fromPub(p);return k?svcBy(k):null;}

/* ================= YOUR GUIDE =================
   Ten dials: need, details, sector, background, budget, team, market, timing, services, own words. Then the blueprint.
   Every recommendation is a page in SVC_GROUPS. Answers stay in this browser tab (sessionStorage). */
/* k, name, what it covers, what to know first, services that sector usually needs */
var GD_SECTORS=[
  ['ecom','E-commerce & Retail','Marketplaces, D2C brands and stores, selling in India or to buyers abroad.','100% FDI is open to marketplace models under the automatic route. Inventory-led models are restricted for foreign-owned companies, so the structure comes first.',['trademark-registration','gst-registration-returns','legal-documentation'],'<path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/>'],
  ['mfg','Manufacturing & Industrial','Electronics, auto parts, textiles and other goods made in India for local and export markets.','Most manufacturing is open to 100% FDI under the automatic route. Factory licences, labour rules and supply contracts set the pace.',['contracts-drafting-negotiation','gst-registration-returns','patent-filing'],'<path d="M3 20V10l6 4v-4l6 4V5h5v15z"/><path d="M7 17h2M12 17h2"/>'],
  ['energy','Renewable Energy','Solar, wind, storage and other clean-energy projects and equipment.','Renewable power is open to 100% FDI under the automatic route. Land, grid and power-purchase documents carry most of the risk.',['corporate-transaction-advisory','contracts-drafting-negotiation','risk-assurance-due-diligence'],'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>'],
  ['it','IT, SaaS & Outsourcing','Software products, IT services, back offices and offshore development centres.','Client contracts, IP ownership, data protection and transfer pricing with group companies matter from the first invoice.',['legal-documentation','copyright-registration','international-taxation'],'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M10 9l-2 2 2 2M14 9l2 2-2 2"/>'],
  ['health','Healthcare & Pharma','Medicines, devices, clinics, telemedicine and health-tech.','New pharma projects are open to 100% FDI automatically. Buying into an existing pharma company needs government approval above 74%.',['patent-filing','risk-assurance-due-diligence','contracts-drafting-negotiation'],'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/><path d="M12 10v5M9.5 12.5h5"/>'],
  ['food','Agriculture & Food','Food processing, spices, organic produce and AgriTech.','Food businesses need FSSAI registration or a licence, and exporters need an import-export code (IEC).',['trademark-registration','gst-registration-returns','contracts-drafting-negotiation'],'<path d="M12 21V9"/><path d="M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zM12 16c4 0 6-2 6-6-4 0-6 2-6 6z"/>'],
  ['logistics','Logistics & Supply Chain','Freight, warehousing, cold chain and cross-border delivery.','Warehouse leases, carrier liability and multi-state GST registration are the usual starting points.',['contracts-drafting-negotiation','gst-registration-returns','tds-compliance'],'<path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'],
  ['edu','Education & Skilling','EdTech, certification, training and cross-border programmes.','Formal schools and degree institutions generally run on a not-for-profit basis. EdTech and training companies have more freedom.',['company-law-secretarial-compliances','copyright-registration','legal-documentation'],'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5"/>'],
  ['realty','Real Estate & Infrastructure','Commercial space, co-working, construction and development.','Foreign investors cannot trade in land and property for profit, but construction development is open with conditions. RERA applies to many projects.',['risk-assurance-due-diligence','contracts-drafting-negotiation','litigation-dispute-resolution'],'<path d="M4 21V5l8-2v18M12 9h8v12M2 21h20"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>'],
  ['travel','Tourism & Hospitality','Hotels, wellness retreats, medical travel and tours.','Hotels and tourism are open to 100% FDI under the automatic route. Local licences and operator agreements come next.',['trademark-registration','contracts-drafting-negotiation','gst-registration-returns'],'<path d="M10 13L3 10l1-2 8 1 5-5c1-1 3-1 3 0s0 2-1 3l-5 5 1 8-2 1-3-7-4 3v3l-2 1-1-4z"/>'],
  ['fin','Fintech & Lending','Digital lending, payments, wallets and NBFCs.','Lending and most payment models need RBI registration, or a regulated partner, before launch.',['nbfc-fintech-advisory-services','legal-documentation','company-law-secretarial-compliances'],'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>']
];
var GD_WHO=[
  ['founder','First-time founder','I have an idea and want to start properly.',['setup','ip','deals']],
  ['owner','Indian business owner','My company, LLP or firm is already running.',['tax','compliance','deals']],
  ['foreign','Foreign company','We want to sell, invest or build a team in India.',['setup','tax','compliance']],
  ['nri','NRI or OCI','I live abroad and have business or tax matters in India.',['tax','setup','deals']],
  ['investor','Investor or lender','I am putting money into a business.',['deals','disputes','tax']],
  ['inhouse','Finance, legal or HR lead','I look after compliance for my organisation.',['compliance','tax','disputes']]
];
/* plain-language wording for each service, shown in step 3 */
var GD_SAY={'startup-incorporation':'Register a company or LLP in India','india-entry-services-business-setup':'Set up in India from abroad','global-business-setup':'Take my business overseas',
  'taxation-compliance-advisory':'I need an all-round tax review','gst-registration-returns':'GST registration or returns','income-tax-compliance':'Income tax returns or assessment','tds-compliance':'TDS deduction and returns','corporate-tax':'Company tax','tax-planning':'Plan tax before a decision','tax-advisory':'A written tax opinion','international-taxation':'Tax across borders','tax-litigation-support':'A tax notice or appeal','accounting-auditing-assurance':'Accounts, audit or assurance',
  'ipr-startup-advisory':'I am not sure what to protect','trademark-registration':'My brand name or logo','copyright-registration':'Software, content, music or film','patent-filing':'An invention','design-registration':'The look of a product','ip-protection':'Someone is copying my work',
  'litigation-dispute-resolution':'A court case, arbitration or recovery','insolvency-resolution-services':'A company in financial distress',
  'corporate-transaction-advisory':'Structure a joint venture or investment','mergers-acquisitions':'Buy, sell or merge a business','risk-assurance-due-diligence':'Check a business before I invest','contracts-drafting-negotiation':'Draft or negotiate a contract','legal-documentation':'Policies, terms and employment papers','founder-agreements':'An agreement between co-founders','investor-funding-advisory':'Raise money from investors',
  'company-law-secretarial-compliances':'Annual filings and board records','startup-compliance':'A compliance calendar for my start-up','nbfc-fintech-advisory-services':'Rules for an NBFC or fintech'};
var GD_ASK=[
  ['budget','Planned investment',[['b1','Under ₹10 lakh'],['b2','₹10 lakh to ₹50 lakh'],['b3','₹50 lakh to ₹5 crore'],['b4','Above ₹5 crore'],['b0','Not decided']]],
  ['team','Team in India',[['t1','Just me'],['t2','2 to 9 people'],['t3','10 to 49 people'],['t4','50 or more']]],
  ['market','Where you will do business',[['in','Within India'],['out','From India to other countries'],['into','From abroad into India']]],
  ['when','How soon you need to move',[['w1','I am only exploring'],['w2','In the next few weeks'],['w3','Urgent, or I have a notice']]]
];
var GD_PHASE=[['Check and structure','Settle the route before money or signatures move.'],['Set up and protect','Register, sign and secure what you own.'],['Run and stay compliant','Put filings and taxes on one calendar.'],['Resolve','Answer notices, claims and disputes on time.']];
var GD_PH={'tax-planning':0,'tax-advisory':0,'corporate-transaction-advisory':0,'risk-assurance-due-diligence':0,'mergers-acquisitions':0,'india-entry-services-business-setup':0,'taxation-compliance-advisory':0,'ipr-startup-advisory':0,
  'gst-registration-returns':2,'income-tax-compliance':2,'tds-compliance':2,'corporate-tax':2,'international-taxation':2,'accounting-auditing-assurance':2,'company-law-secretarial-compliances':2,'startup-compliance':2,
  'tax-litigation-support':3,'litigation-dispute-resolution':3,'insolvency-resolution-services':3,'ip-protection':3}; /* anything else is phase 1 */
var GD_DOCS={setup:['Identity and address proof of the proposed directors or partners','Proof of the registered office address','Two or three name options','Constitution documents of the parent company, if there is one'],
  tax:['PAN, TAN and GSTIN details','Latest financial statements','Returns filed for the last two years','Any notice or order received'],
  ip:['The name, logo, work, drawing or description to protect','Date of first use, if already in use','Details of the owner or applicant','Any agreement with designers or developers'],
  disputes:['The contract, invoice or order in dispute','All notices and replies, with dates','Proof of payments made or received','Any court or tribunal papers'],
  deals:['Term sheet, letter of intent or draft agreement','Latest shareholding pattern','Financial statements','List of licences, loans and pending cases'],
  compliance:['Incorporation documents and CIN or LLPIN','Last annual filings with the ROC','Registers and minutes of meetings','List of licences and registrations held']};

function gdNew(){return {n:0,sector:'',who:'',need:'',picks:[],a:{},sel:null,name:'',idea:''};}
var GD=(function(){try{var o=JSON.parse(sessionStorage.getItem('jcGuide'));if(o&&o.a&&o.picks&&o.n>=0)return o;}catch(e){}return gdNew();})();
function gdSave(){try{sessionStorage.setItem('jcGuide',JSON.stringify(GD));}catch(e){}}
function gdEsc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function gdRow(list,k){return list.filter(function(x){return x[0]===k;})[0];}
function gdGroup(){return SVC_GROUPS.filter(function(g){return g.k===GD.need;})[0];}
function gdAns(q){var l=gdRow(GD_ASK,q)[2], v=gdRow(l,GD.a[q]);return v?v[1]:'';}

/* Rank services from the answers. The strongest reason is the one shown to the visitor. */
function gdRank(){
  var R={}, a=GD.a, n=GD.need, w=GD.who, g=gdGroup(), S=gdRow(GD_SECTORS,GD.sector);
  function add(k,pts,why){var r=R[k]||(R[k]={k:k,p:0,top:0,why:''});r.p+=pts;if(pts>r.top){r.top=pts;r.why=why;}}
  GD.picks.forEach(function(k){add(k,100,'You chose this');});
  if(g&&!GD.picks.length) g.list.slice(0,3).forEach(function(k,i){add(k,80-i*5,'Matches your need: '+g.t);});
  if(g) g.also.forEach(function(k){add(k,20,'Often needed with '+g.t);});
  if(w==='founder'&&(n==='setup'||n==='deals'||n==='ip')){add('startup-incorporation',45,'First step for a new founder');add('founder-agreements',a.team==='t1'?5:40,'Useful before co-founders start work');}
  if(w==='foreign'&&n!=='disputes'){add('india-entry-services-business-setup',50,'You are entering India from abroad');add('international-taxation',38,'Payments will cross borders');}
  if(w==='nri') add('international-taxation',48,'You have income or business in two countries');
  if(w==='investor'&&n==='deals') add('risk-assurance-due-diligence',50,'Check the business before you commit');
  if(S) S[4].forEach(function(k,i){add(k,32-i*2,'Common in '+S[1]);});
  if(a.market==='out'){add('international-taxation',42,'You will earn or spend outside India');if(n==='setup'||n==='deals')add('global-business-setup',44,'You plan to operate outside India');}
  if(a.market==='into'&&w!=='foreign'&&n!=='disputes') add('india-entry-services-business-setup',44,'The investment comes from abroad');
  if((a.team==='t3'||a.team==='t4')&&n!=='disputes'){add('legal-documentation',36,'A team of 10 or more needs HR policies, including POSH');add('tds-compliance',34,'Salaries bring monthly TDS duties');}
  if(a.budget==='b3'||a.budget==='b4') add('tax-planning',36,'Worth planning tax before an investment of this size');
  if(a.budget==='b4'&&(n==='deals'||n==='setup')) add('risk-assurance-due-diligence',34,'A larger commitment deserves a full check');
  if(a.when==='w3'&&n==='tax') add('tax-litigation-support',95,'You may have a notice to answer');
  return Object.keys(R).map(function(k){return R[k];}).sort(function(x,y){return y.p-x.p;}).slice(0,Math.max(8,GD.picks.length));
}
function gdChosen(){return gdRank().filter(function(r){return !GD.sel||GD.sel.indexOf(r.k)>-1;}).map(function(r){return r.k;});}
/* the plan as plain text, for WhatsApp and the enquiry form */
function gdText(){
  var S=gdRow(GD_SECTORS,GD.sector), W=gdRow(GD_WHO,GD.who), g=gdGroup(), L=['My plan from the Juris Consultants guide'];
  L.push('Sector: '+(S?S[1]:'Other')); if(W)L.push('I am: '+W[1]); if(g)L.push('Need: '+g.t);
  GD_ASK.forEach(function(q){var v=gdAns(q[0]);if(v)L.push(q[1]+': '+v);});
  L.push('Services: '+gdChosen().map(function(k){return svcBy(k).title;}).join(', '));
  if(GD.name)L.push('Project: '+GD.name); if(GD.idea)L.push('Details: '+GD.idea);
  return L.join('\n');
}

/* The guide is a chain of dials, opened over the page by the desk, the "Confused?" button and every guide link.
   GD.n is the number of dials already stamped; ten stamps lead to the blueprint. */
var GD_DIALS=[['need','The matter'],['pick','The details'],['sector','Your sector'],['who','About you'],['budget','The budget'],['team','The team'],['market','The market'],['when','The timing'],['sel','Your services'],['words','Your words']];
var GD_ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
function gdPct(){return Math.round(6+GD.n/GD_DIALS.length*94);}
/* one dial: question, hub hint, options {v,t,h,note,on}, multi = several can be stamped */
function gdLevel(){
  var k=GD_DIALS[GD.n][0], g=gdGroup(), q;
  if(k==='need') return {q:'What is on your desk?',s:'Choose the closest match',list:SVC_GROUPS.map(function(x,i){return {v:x.k,t:HQ_SIT[i][1],h:x.d,on:GD.need===x.k};})};
  if(k==='pick') return {q:'What exactly do you need?',s:'Choose all that apply',multi:1,list:g.list.map(function(x){return {v:x,t:GD_SAY[x],h:svcBy(x).title,on:GD.picks.indexOf(x)>-1};}).concat([{v:'',t:'I am not sure yet',h:'We will suggest services for you'}])};
  if(k==='sector') return {q:'Which sector are you in?',s:'Pick the closest one',list:GD_SECTORS.map(function(x){return {v:x[0],t:x[1],h:x[2],note:'<b>Know first</b> '+x[3],on:GD.sector===x[0]};}).concat([{v:'other',t:'Something else',h:'Another sector, or your own idea',on:GD.sector==='other'}])};
  if(k==='who') return {q:'Which describes you best?',s:'This sets what comes first',list:GD_WHO.map(function(x){return {v:x[0],t:x[1],h:x[2],on:GD.who===x[0]};})};
  if(k==='sel'){
    var r=gdRank(); if(!GD.sel) GD.sel=r.slice(0,Math.max(5,GD.picks.length)).map(function(x){return x.k;});
    return {q:'Services that fit you',s:'Tap to add or remove',multi:1,list:r.map(function(x){var s=svcBy(x.k);return {v:x.k,t:s.title,h:x.why,note:s.short+' <a href="'+hrefOf(x.k)+'">Read more</a>',on:GD.sel.indexOf(x.k)>-1};})};}
  if(k==='words') return {words:1};
  q=gdRow(GD_ASK,k);
  return {q:{budget:'How much do you plan to invest?',team:'How big is the team in India?',market:'Where will you do business?',when:'How soon do you need to move?'}[k],s:'A rough answer is fine',list:q[2].map(function(o){return {v:o[0],t:o[1],h:'',on:GD.a[k]===o[0]};})};
}
function gdLabel(i){
  var k=GD_DIALS[i][0], S=gdRow(GD_SECTORS,GD.sector), W=gdRow(GD_WHO,GD.who);
  if(k==='need') return gdGroup().t;
  if(k==='pick') return !GD.picks.length?'Not sure yet':GD.picks.length>1?GD.picks.length+' needs':GD_SAY[GD.picks[0]];
  if(k==='sector') return S?S[1]:'Other sector';
  if(k==='who') return W[1];
  if(k==='sel') return GD.sel.length+(GD.sel.length>1?' services':' service');
  if(k==='words') return GD.name||'Your words';
  return gdAns(k);
}
function gdPlan(){
  var S=gdRow(GD_SECTORS,GD.sector), W=gdRow(GD_WHO,GD.who), g=gdGroup(), ch=gdChosen(), urgent=GD.a.when==='w3';
  var ph=[0,1,2,3]; if(urgent||GD.need==='disputes') ph=[3,0,1,2];
  var facts=[['Need',g.t],['Sector',S?S[1]:'Other'],['You',W?W[1]:'']].concat(GD_ASK.map(function(q){return [q[1],gdAns(q[0])];}));
  var n=0, road=ph.map(function(i){var l=ch.filter(function(k){return (k in GD_PH?GD_PH[k]:1)===i;}); if(!l.length) return ''; n++;
    return '<li><span class="gd-no">'+n+'</span><div><h4>'+GD_PHASE[i][0]+'</h4><p>'+GD_PHASE[i][1]+'</p>'+l.map(function(k){var s=svcBy(k);return '<a href="'+hrefOf(k)+'"><b>'+s.title+'</b><small>'+s.offer.slice(0,2).join(' · ')+'</small></a>';}).join('')+'</div></li>';}).join('');
  var wa='https://wa.me/917678541283?text='+encodeURIComponent(gdText());
  return '<div class="q-step gd-plan"><svg class="q-seal" viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="42"/><circle cx="45" cy="45" r="36" stroke-dasharray="2 4"/><text x="45" y="56">J</text></svg>'+
    '<h2 tabindex="-1">Your blueprint'+(GD.name?': <em>'+gdEsc(GD.name)+'</em>':' <em>is ready.</em>')+'</h2><p class="q-lead">A starting plan from your answers, in the order most matters like yours run.</p>'+
    '<dl class="gd-facts">'+facts.map(function(f){return f[1]?'<div><dt>'+f[0]+'</dt><dd>'+f[1]+'</dd></div>':'';}).join('')+'</dl>'+
    (GD.idea?'<blockquote class="gd-idea">'+gdEsc(GD.idea)+'</blockquote>':'')+
    '<div class="gd-out"><ol class="gd-road">'+road+'</ol><aside><h4>Keep these ready</h4><ul>'+GD_DOCS[GD.need].map(function(d){return '<li>'+d+'</li>';}).join('')+'</ul>'+(S?'<h4>Know first: '+S[1]+'</h4><p>'+S[3]+'</p>':'')+'</aside></div>'+
    '<p class="gd-note">An informational plan only. It is not legal advice, and using this guide does not create a lawyer–client relationship.</p>'+
    '<div class="q-cta gd-end">'+(urgent?'<a href="tel:+911141555096">Call +91 11 4155 5096</a>':'<a href="#/contact?from=guide&area='+(ch[0]||'')+'">Discuss this plan '+ARROW+'</a>')+
      '<a class="g" href="'+wa+'" target="_blank" rel="noopener">Send it on WhatsApp</a><button type="button" class="g" data-gd="print">Print or save as PDF</button></div></div>';
}
var GD_DIAL='<svg class="d-svg" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="currentColor">'+
  '<circle cx="200" cy="200" r="160" stroke-opacity=".4" stroke-dasharray="1 5"/>'+
  '<circle cx="200" cy="200" r="124" stroke-width="8" stroke-opacity=".45" stroke-dasharray="1.2 10.75"/>'+
  '<circle class="d-spin" cx="200" cy="200" r="112" stroke-opacity=".6" stroke-dasharray="3 9"/>'+
  '<circle class="d-spin2" cx="200" cy="200" r="186" stroke-opacity=".28" stroke-dasharray="2 14"/></svg>';
var GD_STAMP='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="qStampPath" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"/>'+
  '<filter id="qRough" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6"/></filter></defs>'+
  '<g filter="url(#qRough)"><circle class="o" cx="50" cy="50" r="47"/><circle class="i" cx="50" cy="50" r="43"/><circle class="i" cx="50" cy="50" r="27"/>'+
  '<text class="t"><textPath href="#qStampPath">JURIS CONSULTANTS ✦ SELECTED ✦ </textPath></text><text class="j" x="50" y="61">J</text></g></svg>';
function gdDialHTML(lv){
  var rom=GD_ROM[GD.n], stamp='<div class="d-stamp notranslate" aria-hidden="true">'+GD_STAMP+'</div>';
  if(lv.words) return '<div class="d-stage words"><div class="d-dial">'+GD_DIAL+'<div class="d-hub"><label for="gd-name">Project or business name</label><input id="gd-name" data-gd="name" maxlength="120" value="'+gdEsc(GD.name)+'" autocomplete="off">'+
    '<label for="gd-idea">What do you want to do?</label><textarea id="gd-idea" data-gd="idea" maxlength="1200" rows="4">'+gdEsc(GD.idea)+'</textarea><button type="button" class="d-go" data-gd="go">Build my blueprint</button></div></div>'+stamp+'</div>'+
    '<p class="d-note">Optional. It stays in this browser tab until you choose to send it. Please leave out confidential details.</p>';
  var n=lv.list.length, h='<div class="d-stage'+(lv.multi?' multi':'')+(n>9?' many':'')+'"><div class="d-dial">'+GD_DIAL+'<div class="d-needle"></div>'+
    '<div class="d-hub"><span class="d-hk">Chapter '+rom+'</span><b class="d-ht'+(lv.q.length>28?' sm':'')+'">'+lv.q+'</b><span class="d-hs">'+lv.s+'</span></div></div><div class="d-nodes">';
  lv.list.forEach(function(it,i){
    var a=-90+360*i/n, r=a*Math.PI/180, c=Math.cos(r), s=Math.sin(r), side=Math.abs(c)<.2?(s<0?'t':'b'):(c>0?'r':'l');
    h+='<button type="button" class="d-node '+side+(it.on?(lv.multi?' pk':' was'):'')+'" style="left:'+(50+40*c).toFixed(2)+'%;top:'+(50+40*s).toFixed(2)+'%;--i:'+i+'" data-i="'+i+'" data-a="'+a.toFixed(1)+'"'+(lv.multi&&it.v?' aria-pressed="'+!!it.on+'"':'')+'>'+
      '<span class="no" aria-hidden="true">'+(i+1)+'</span><span class="lb"><strong>'+it.t+'</strong>'+(it.h?'<small>'+it.h+'</small>':'')+'</span></button>';
  });
  return h+'</div>'+(lv.multi?'<button type="button" class="d-go" data-gd="go">Continue</button>':'')+stamp+'</div>'+(lv.list.some(function(x){return x.note;})?'<p class="d-note" id="qNote"></p>':'');
}
function gdTrail(){
  var h='<div class="d-trail">';
  for(var i=0;i<GD.n;i++) h+='<button type="button" class="d-chip'+(i===GD.n-1?' new':'')+(i<GD.n-3?' min':'')+'" data-lv="'+i+'" title="'+gdEsc(GD_DIALS[i][1]+': '+gdLabel(i))+'" aria-label="Go back to '+gdEsc(GD_DIALS[i][1]+': '+gdLabel(i))+'"><span class="cs notranslate">'+GD_ROM[i]+'</span><span class="ct">'+gdEsc(gdLabel(i))+'</span></button>';
  if(!GD.n) h+='<button type="button" class="d-fvb" data-founder="1"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l15 9-15 9z"/></svg></span>Meet our founder</button>';
  return h+'</div>';
}
window.JCGuide=(function(){
  var E=null, lv=null, busy=false, quiet=false, needle=0, last=null, timers=[];
  function $(i){return document.getElementById(i);}
  function later(fn,ms){timers.push(setTimeout(fn,reduce?Math.min(ms,150):ms));}
  function render(){
    timers.forEach(clearTimeout); timers=[]; busy=false; needle=0; gdSave();
    var done=GD.n>=GD_DIALS.length; lv=done?null:gdLevel();
    E.chap.textContent=done?'Your plan':'Chapter '+GD_ROM[GD.n]+' of '+GD_ROM[GD_DIALS.length-1]+' · '+GD_DIALS[GD.n][1];
    E.fill.style.width=gdPct()+'%';
    E.body.innerHTML=gdTrail()+(done?gdPlan():gdDialHTML(lv)); pathLinks(E.body);
    E.back.hidden=E.again.hidden=!GD.n; E.card.scrollTop=0; goState();
    var f=E.body.querySelector('.d-node.was')||E.body.querySelector('.d-node,#gd-name,h2'); if(f){quiet=true;f.focus({preventScroll:true});quiet=false;}
  }
  function goState(){var b=E.body.querySelector('.multi .d-go');if(b)b.disabled=!E.body.querySelector('.d-node.pk');}
  /* hub text, note and needle follow the pointer or keyboard focus */
  function hub(t,s,k){
    var h=E.body.querySelector('.d-hub'), b=h.querySelector('.d-ht');
    h.querySelector('.d-hk').textContent=k; b.textContent=t; b.classList.toggle('sm',t.length>28); h.querySelector('.d-hs').textContent=s||'';
    h.classList.remove('swap'); void h.offsetWidth; h.classList.add('swap');
  }
  function aim(a){var nd=E.body.querySelector('.d-needle'), d=(((a+90-needle)%360)+540)%360-180; needle+=d; nd.style.transform='rotate('+needle+'deg)'; nd.classList.add('on');}
  function preview(n){
    if(busy||quiet) return; var i=+n.getAttribute('data-i'), it=lv.list[i], p=$('qNote');
    hub(it.t,it.h,'Option '+(i+1)); aim(+n.getAttribute('data-a'));
    if(p){p.innerHTML=it.note||'';pathLinks(p);}
  }
  function rest(){if(busy||!lv||lv.words) return; hub(lv.q,lv.s,'Chapter '+GD_ROM[GD.n]); E.body.querySelector('.d-needle').classList.remove('on');}
  /* aim, stamp slams onto the choice, the dial turns away and the next one unfolds */
  function turn(el){
    busy=true; var st=E.body.querySelector('.d-stage'), sp=st.querySelector('.d-stamp'), s=st.getBoundingClientRect(), r=el.getBoundingClientRect();
    st.classList.add('locked');
    sp.style.left=(r.left+r.width/2-s.left)+'px'; sp.style.top=(r.top+r.height/2-s.top)+'px'; void sp.offsetWidth; sp.classList.add('go');
    later(function(){st.classList.add('hit');},300); later(function(){st.classList.add('out');},1000); later(function(){GD.n++;render();},1430);
  }
  function choose(n){
    if(busy) return; var i=+n.getAttribute('data-i'), it=lv.list[i], k=GD_DIALS[GD.n][0], v=it.v;
    if(lv.multi&&v){
      var L=k==='pick'?GD.picks:GD.sel, x=L.indexOf(v), on=x<0; if(on)L.push(v);else L.splice(x,1);
      if(k==='pick') GD.sel=null;
      n.classList.toggle('pk',on); n.setAttribute('aria-pressed',on); goState(); gdSave(); return;
    }
    var was;
    if(k==='pick'){was=GD.picks.length?1:0;v=0;GD.picks=[];}
    else if(k in {need:1,sector:1,who:1}){was=GD[k];GD[k]=v;}
    else{was=GD.a[k];GD.a[k]=v;}
    if(was!==v){GD.sel=null;if(k==='need')GD.picks=[];} /* an earlier answer changed: suggestions are worked out again */
    hub(it.t,'Noted','Chapter '+GD_ROM[GD.n]); aim(+n.getAttribute('data-a')); n.classList.add('sel'); turn(n.querySelector('.no'));
  }
  function founder(){
    close(); var home=/^#\/?(home)?\/?(\?|$)/.test(loc()); if(!home) navTo('#/');
    setTimeout(function(){var p=$('fvPill'), b=$('fv'); if(!p||!b) return; if(!p.hidden) p.click(); var h=b.querySelector('.fv-hello'); if(h) h.click();},home?60:500);
  }
  function bind(){
    E={qs:$('quest'),card:$('qCard'),body:$('qBody'),chap:$('qChap'),fill:$('qFill'),back:$('qBack'),again:$('qRestart')};
    var node=function(e){return e.target.closest&&e.target.closest('.d-node');}, off=function(e){if(node(e)&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.d-node'))) rest();};
    E.body.addEventListener('click',function(e){
      var a=e.target.closest('a[href]'), b=e.target.closest('[data-gd]'), c=e.target.closest('.d-chip'), n=node(e);
      if(a){if(a.target!=='_blank'&&!/^tel:/.test(a.getAttribute('href'))) close(1);return;}
      if(e.target.closest('[data-founder]')) return founder();
      if(b){var t=b.getAttribute('data-gd'); if(t==='print') window.print(); else if(t==='go'&&!busy) turn(b); return;}
      if(c){if(!busy){GD.n=+c.getAttribute('data-lv');render();}return;}
      if(n) choose(n);
    });
    E.body.addEventListener('mouseover',function(e){var n=node(e);if(n)preview(n);});
    E.body.addEventListener('mouseout',off);
    E.body.addEventListener('focusin',function(e){var n=node(e);if(n)preview(n);});
    E.body.addEventListener('focusout',off);
    E.body.addEventListener('input',function(e){var t=e.target.getAttribute('data-gd');if(t==='name'||t==='idea'){GD[t]=e.target.value;gdSave();}});
    E.body.addEventListener('keydown',function(e){
      var n=node(e); if(!n||busy) return; var all=[].slice.call(E.body.querySelectorAll('.d-node')), i=all.indexOf(n), j=-1;
      if(e.key==='ArrowRight'||e.key==='ArrowDown') j=(i+1)%all.length; else if(e.key==='ArrowLeft'||e.key==='ArrowUp') j=(i-1+all.length)%all.length;
      if(j>-1){e.preventDefault();all[j].focus({preventScroll:true});}
    });
    E.back.addEventListener('click',function(){if(!busy){GD.n--;render();}});
    E.again.addEventListener('click',function(){if(!busy){GD=gdNew();render();}});
    $('qClose').addEventListener('click',function(){close();});
    E.qs.addEventListener('click',function(e){if(e.target===E.qs) close();});
    addEventListener('hashchange',function(){close(1);});
    addEventListener('keydown',function(e){
      if(E.qs.hidden) return;
      if(e.key==='Escape') close();
      else if(e.key==='Tab'){
        var f=[].filter.call(E.card.querySelectorAll('button,a[href],input,textarea'),function(x){return !x.disabled&&x.offsetParent;}), a=f[0], z=f[f.length-1], at=document.activeElement;
        if(!E.card.contains(at)){e.preventDefault();a.focus();} else if(e.shiftKey&&at===a){e.preventDefault();z.focus();} else if(!e.shiftKey&&at===z){e.preventDefault();a.focus();}
      }
    });
  }
  /* need: a desk object already answers the first dial. fresh: a finished plan starts over instead of reopening. */
  function open(need,fresh){
    if(!E) bind(); if(!E.qs.hidden) return;
    if(need&&SVC_GROUPS.some(function(g){return g.k===need;})){if(need!==GD.need){GD=gdNew();GD.need=need;}GD.n=1;}
    else if(fresh&&GD.n>=GD_DIALS.length) GD=gdNew();
    last=document.activeElement; E.qs.hidden=false; document.documentElement.classList.add('q-open'); render();
  }
  function close(stay){
    if(!E||E.qs.hidden) return; timers.forEach(clearTimeout); timers=[]; busy=false; gdSave();
    E.qs.hidden=true; document.documentElement.classList.remove('q-open'); if(!stay&&last&&last.focus) last.focus({preventScroll:true});
  }
  /* every link to the guide opens the dial over the current page */
  document.addEventListener('click',function(e){
    if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest('a[href]'), m=a&&a.getAttribute('href').match(/^(?:#\/|\/)guide\/?(?:\?need=(\w+))?$/);
    if(m){e.preventDefault();open(m[1]);}
  },true);
  return {open:open};
})();
V.guide = function(q){
  setSchema([bcLD([['Home',SITE+'/'],['Your Guide',SITE+'/guide/']])]);
  if(q&&q.need){var go=function(){setTimeout(function(){window.JCGuide.open(q.need);},60);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();} /* the dial's markup sits below this script */
  return pageHero('Your guide','Turn the dial to <em>a clear plan.</em>','Tell us your need, your sector and who you are. The guide matches your answers to the right legal, tax and compliance services in India and puts them in order.',IMG.desk,[['Your Guide']])+questSec();
};

/* ================= EVENTS =================
   To add photos or videos: put the files in assets/events/<folder>/ and run tools/build.py.
   The build lists the files here; a file name such as "secret-santa.jpg" becomes the caption "Secret santa".
   A folder that is not in EVENTS gets its own album, named after the folder. */
var EVENT_MEDIA={"christmas": ["01-The-team-at-Christmas.jpg", "02-Christmas-dinner.jpg", "03-Christmas-group-photo.jpg", "04-Christmas-team-table.jpg", "05-Certificate-presentation.jpg"], "posh": ["01-POSH-awareness-session.jpg"]};
/* folder, title, filter group, description */
var EVENTS=[
  ['office-life','Everyday at Juris','office','Working days at the office.'],
  ['christmas','Christmas','festival','Christmas with the team.'],
  ['posh','POSH awareness session','office','Training on preventing and reporting sexual harassment at work.'],
  ['diwali','Diwali','festival','Diwali at the office.'],
  ['holi','Holi','festival','Holi with the team.'],
  ['national-days','Independence Day & Republic Day','festival','National days at the office.'],
  ['birthdays','Birthdays & milestones','team','Birthdays, anniversaries and new joiners.'],
  ['outings','Team outings','team','Time together away from the desk.'],
  ['learning','Training & seminars','office','Knowledge sessions, workshops and talks.']
];
function evAlbums(){
  var known=EVENTS.map(function(e){return e[0];});
  return EVENTS.concat(Object.keys(EVENT_MEDIA).filter(function(k){return known.indexOf(k)<0;}).map(function(k){return [k,evCap(k),'team',''];}))
    .map(function(e){return {k:e[0],t:e[1],c:e[2],d:e[3],m:(EVENT_MEDIA[e[0]]||[]).map(function(f){return ['/assets/events/'+e[0]+'/'+encodeURIComponent(f),evCap(f)];})};})
    .sort(function(a,b){return (b.m.length>0)-(a.m.length>0);});
}
function evCap(f){f=f.replace(/\.\w+$/,'').replace(/^\d+[-_ ]+/,'').replace(/[-_]+/g,' ').trim();return gdEsc(f.charAt(0).toUpperCase()+f.slice(1));}
function evVid(u){return /\.(mp4|webm|mov)$/i.test(u);}
V.events = function(){
  setSchema([bcLD([['Home',SITE+'/'],['Events',SITE+'/events/']])]);
  var A=evAlbums(), hasV=A.some(function(a){return a.m.some(function(m){return evVid(m[0]);});});
  var F=[['all','Everything'],['office','At work'],['festival','Festivals'],['team','Team time']]; if(hasV)F.push(['video','Videos']);
  var play='<i class="ev-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></i>';
  return pageHero('Events','Our days, <em>in pictures.</em>','Photos and videos from the Juris Consultants office: working days, festivals, celebrations and time out with the team.',IMG.office,[['Events']])+
  '<section class="section ev-sec"><div class="container"><div class="chips" role="group" aria-label="Filter events">'+F.map(function(f,i){return '<button type="button" class="chip'+(i?'':' on')+'" data-ev="'+f[0]+'" aria-pressed="'+(!i)+'">'+f[1]+'</button>';}).join('')+'</div>'+
  '<div class="ev-list">'+A.map(function(a){return '<article class="ev-al'+(a.m.length?'':' empty')+'" data-c="'+a.c+'" id="ev-'+a.k+'"><header><h2>'+a.t+'</h2>'+(a.d?'<p>'+a.d+'</p>':'')+'</header>'+
    (a.m.length?'<div class="ev-grid">'+a.m.map(function(m){var v=evVid(m[0]);return '<button type="button" class="ev-it" data-src="'+m[0]+'" data-cap="'+m[1]+'"'+(v?' data-v="1"':'')+'>'+(v?'<video src="'+m[0]+'#t=0.5" muted playsinline preload="metadata" aria-hidden="true"></video>'+play:'<img src="'+m[0]+'" alt="'+m[1]+'" loading="lazy" decoding="async">')+'<span>'+m[1]+'</span></button>';}).join('')+'</div>'
      :'<p class="ev-soon">Photos and videos coming soon</p>')+'</article>';}).join('')+
  '</div></div></section>'+
  '<div class="ev-box" id="ev-box" role="dialog" aria-modal="true" aria-label="Photo and video viewer" hidden><button type="button" class="ev-x" data-evb="x" aria-label="Close">&times;</button><button type="button" class="ev-p" data-evb="-1" aria-label="Previous">&#8249;</button><figure><div id="ev-view"></div><figcaption id="ev-cap"></figcaption></figure><button type="button" class="ev-n" data-evb="1" aria-label="Next">&#8250;</button></div>';
};
function initEvents(){
  var box=document.getElementById('ev-box'); if(!box) return;
  var list=[], at=0, from=null, view=document.getElementById('ev-view');
  function show(i){at=(i+list.length)%list.length;var b=list[at],s=b.getAttribute('data-src'),c=b.getAttribute('data-cap'),el=document.createElement(b.hasAttribute('data-v')?'video':'img');
    el.src=s; if(el.tagName==='VIDEO'){el.controls=true;el.autoplay=true;el.playsInline=true;}else el.alt=c;
    view.innerHTML='';view.appendChild(el);document.getElementById('ev-cap').textContent=c;box.classList.toggle('one',list.length<2);}
  function close(){box.hidden=true;view.innerHTML='';document.documentElement.style.overflow='';if(from)from.focus({preventScroll:true});}
  app.querySelector('.ev-sec').addEventListener('click',function(e){
    var it=e.target.closest('.ev-it'), f=e.target.closest('[data-ev]');
    if(it){from=it;list=[].filter.call(app.querySelectorAll('.ev-it'),function(x){return x.offsetParent;});box.hidden=false;document.documentElement.style.overflow='hidden';show(list.indexOf(it));box.querySelector('.ev-x').focus();}
    if(f){var k=f.getAttribute('data-ev');app.querySelectorAll('[data-ev]').forEach(function(x){x.classList.toggle('on',x===f);x.setAttribute('aria-pressed',x===f);});
      app.querySelectorAll('.ev-al').forEach(function(a){var n=0;a.querySelectorAll('.ev-it').forEach(function(x){var ok=k!=='video'||x.hasAttribute('data-v');x.hidden=!ok;if(ok)n++;});
        a.hidden=k==='video'?!n:(k!=='all'&&a.getAttribute('data-c')!==k);});}
  });
  box.addEventListener('click',function(e){var b=e.target.closest('[data-evb]'),v=b&&b.getAttribute('data-evb');if(e.target===box||v==='x')close();else if(b)show(at+(+v));});
  box.addEventListener('keydown',function(e){if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(at+1);else if(e.key==='ArrowLeft')show(at-1);
    else if(e.key==='Tab'){var f=[].filter.call(box.querySelectorAll('button'),function(x){return x.offsetParent;}),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();}});
  addEventListener('hashchange',function(){document.documentElement.style.overflow='';},{once:true});
}

/* Practice page: translucent round arrows either side of the title, to the previous / next practice */
function svcArrow(t,dir){
  var p=dir==='prev', d=p?'M14.5 5.5L8 12l6.5 6.5':'M9.5 5.5L16 12l-6.5 6.5';
  return '<a class="svc-arw '+dir+'" href="'+hrefOf(t.slug)+'" aria-label="'+(p?'Previous':'Next')+' service: '+t.title+'">'+
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'+
    '<span class="tip"><small>'+(p?'Previous':'Next')+' &middot; '+t.n+'</small>'+t.title+'</span></a>';
}

/* Home practice carousel: the same round arrows, either side of its title */
function ringArrow(dir){
  return '<button type="button" class="svc-arw ring-arw '+(dir<0?'prev':'next')+'" data-ring-go="'+dir+'" aria-label="'+(dir<0?'Previous':'Next')+' service">'+
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(dir<0?'M14.5 5.5L8 12l6.5 6.5':'M9.5 5.5L16 12l-6.5 6.5')+'"/></svg></button>';
}

V.service = function(slug){
  var s=SERVICES.filter(function(x){return x.slug===slug;})[0];
  if(!s) return V.notfound();
  var idx=ALL_SVC.indexOf(s), L=ALL_SVC.length;
  var url=SITE+'/'+pathOf(s.slug);
  var subs=(s.cat==='tax'||s.cat==='ip')?SUBS.filter(function(x){return x.parent===s.slug;}):(s.related||[]).map(sub).filter(Boolean);
  /* same group first, then the services that follow in the menu; nothing already listed above */
  var related=s.g.list.map(svcBy).concat(ALL_SVC.slice(idx+1),ALL_SVC).filter(function(x,i,a){return x!==s&&subs.indexOf(x)<0&&a.indexOf(x)===i;}).slice(0,3);
  setSchema([svcLD(s.title,url,s.md),faqLD(s.faq),bcLD([['Home',SITE+'/'],['Services',SITE+'/services/'],[s.title,url]])]);
  var steps=[['Consultation &amp; Assessment','We learn your objective, timeline and the facts, and review the documents before proposing an approach.'],['Legal &amp; Regulatory Review','The matter is checked against the applicable Indian laws, regulator approvals, case law and, for cross-border work, foreign rules.'],['Strategy, Drafting &amp; Structuring','Structures and documents are built around your commercial position, with tax and compliance effects reviewed together.'],['Execution &amp; Ongoing Support','We handle the filing, closing or representation, then keep your follow-up compliance on a single calendar.']];
  return '<section class="svc-hero">'+img(s.img,s.title,1800,s.mark)+'<span class="svc-num" aria-hidden="true">'+s.n+'</span><div class="container">'+
    crumbs([['Services','#/services'],[s.g.t,groupHref(s.g)],[s.title]])+
    '<div style="margin-top:40px"><span class="eyebrow svc-eb" data-reveal>'+s.g.t+'</span><div class="svc-ttl">'+svcArrow(ALL_SVC[(idx-1+L)%L],'prev')+'<h1 class="split" data-split>'+split(s.title)+'</h1>'+svcArrow(ALL_SVC[(idx+1)%L],'next')+'</div><p class="lead svc-lead" data-reveal style="--d:.3s">'+(HERO_LEAD[s.slug]||s.short)+'</p>'+
    '<div data-reveal style="--d:.45s;display:flex;gap:14px;flex-wrap:wrap;margin-top:30px"><a class="btn btn-gold" '+ctaHref(s)+'>'+(s.cta||'Discuss your matter')+' '+ARROW+'</a><a class="btn btn-ghost" href="#/services">All services</a></div></div></div></section>'+
  '<section class="section"><div class="container two-col"><div><span class="eyebrow" data-reveal>Overview</span><h2 class="split" data-split style="margin-top:16px">'+split('What this service <em>does for you</em>')+'</h2></div><div><p class="lead" data-reveal style="color:var(--text)">'+s.intro+'</p><div class="laws" data-reveal>'+s.laws.map(function(l){return '<span>'+l+'</span>';}).join('')+'</div></div></div></section>'+
  '<section class="section" style="padding-top:0"><div class="container"><span class="eyebrow" data-reveal>Scope of work</span><h2 class="split" data-split style="margin:16px 0 36px">'+split('What we <em>handle</em>')+'</h2><ul class="offer-list">'+s.offer.map(function(o,i){return '<li data-reveal style="--d:'+(i%2*.08)+'s">'+o+'</li>';}).join('')+'</ul></div></section>'+
  bfSec(s,s.personas,[s.kw],s.img)+
  (subs.length?'<section class="section" style="padding-top:0"><div class="container"><span class="eyebrow" data-reveal>Specialist service pages</span><h2 class="split" data-split style="margin:16px 0 36px">'+split('Related <em>services</em>')+'</h2><div class="rel-grid">'+subs.map(function(x,i){return relCard(x,i);}).join('')+'</div></div></section>':'')+
  '<section class="section" style="padding-top:0"><div class="container">'+expertBox(s.expert,'Senior counsel on this service')+'</div></section>'+
  '<section class="section dark"><div class="container two-col"><div style="position:sticky;top:120px"><span class="eyebrow" data-reveal>The process</span><h2 class="split" data-split style="margin-top:16px">'+split('How your matter <em>moves</em>')+'</h2><p data-reveal style="margin-top:20px;max-width:40ch">Scroll through the stages. The line fills as each step is completed.</p><figure class="pc-ph" data-reveal><img src="'+U('1554224155-6726b3ff858f',900)+'" alt="Reviewing filings and financial documents" loading="lazy" decoding="async"><figcaption><b>4 stages</b>One accountable team from first call to closing</figcaption></figure></div>'+
    '<div class="steps" data-steps><span class="fillbar"></span>'+steps.map(function(st,i){return '<div class="step"><span class="dot">'+(i+1)+'</span><h4>'+st[0]+'</h4><p style="color:#C2B3B0;max-width:44ch;margin:0">'+st[1]+'</p></div>';}).join('')+'</div></div></section>'+
  '<section class="section">'+faqBlock(s.faq,s.slug)+'</section>'+
  '<section class="section" style="background:var(--ivory)"><div class="container"><div style="display:flex;justify-content:space-between;align-items:end;margin-bottom:40px;flex-wrap:wrap;gap:20px"><h2 class="split" data-split>'+split('More <em>services</em>')+'</h2><a class="link" href="#/services">All services '+ARROW+'</a></div><div class="grid-3 rel-sm">'+related.map(function(r){return svcCard(r);}).join('')+'</div></div></section>'+
  '<div style="background:var(--ivory);padding-top:1px">'+cta()+'</div>';
};

function bfCol(hid){
  var T=[[hid,'Our practice at work'],['1542744173-8e7e53415bb0','Board and promoter meetings'],['1600880292089-90a7e086ee0c','Deals closed with partners'],['1522202176988-66273c2fd55f','Founders and startups'],['1519389950473-47ba0277781c','Teams in India and abroad']];
  return '<div class="bf-col" data-reveal>'+T.map(function(t,i){return '<figure class="bf-t t'+i+'"><img src="'+U(t[0],i?520:820)+'" alt="'+t[1]+'" loading="lazy" decoding="async" onerror="this.parentNode.style.display=\'none\'"><figcaption>'+t[1]+'</figcaption></figure>';}).join('')+'</div>';
}
function bfLow(t){return t.split(' ').map(function(w){return /^(India|Indian|NRIs?|LLPs?|MSMEs?|[A-Z]{2,}\S*)$/.test(w)?w:w.toLowerCase();}).join(' ');}
function bfList(a){a=a.map(bfLow);return a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0];}
function bfSec(s,who,kws,hid){
  var txt='Our <b>'+s.title+'</b> service is built for '+bfList(who)+'. '+s.short+' '+
    'One team of lawyers, chartered accountants and company secretaries reviews the legal, tax and regulatory sides together, from our New Delhi head office and five offices abroad. '+
    'Clients come to us for '+kws.map(function(k){return '<em>'+k.replace(/\bindia\b/g,'India')+'</em>';}).join(', ')+'.';
  return '<section class="section bf-sec" style="padding-top:0"><div class="container bf-grid"><div class="bf-l"><span class="eyebrow" data-reveal>Who needs this</span><h2 class="split" data-split style="margin-top:14px">'+split('Built <em>for</em>')+'</h2>'+
    '<p class="bf-txt" data-reveal>'+txt+'</p>'+
    '<div class="laws" data-reveal>'+who.map(function(w){return '<span>'+w+'</span>';}).join('')+'</div>'+
    '<ul class="bf-pts" data-reveal><li><b>1,000+</b>matters handled</li><li><b>6</b>offices worldwide</li><li><b>One</b>team for legal, tax and compliance</li></ul></div>'+
    '<div class="bf-r">'+bfCol(hid)+'</div></div></section>';
}
V.sub = function(slug){
  var s=sub(slug); if(!s) return V.notfound();
  var p=s.pn, url=SITE+'/'+pathOf(s.slug);
  setSchema([svcLD(s.title,url,s.md),faqLD(s.faq),bcLD([['Home',SITE+'/'],['Services',SITE+'/services/'],[s.title,url]])]);
  var rel=(s.related||[]).map(sub).filter(Boolean);
  return '<section class="svc-hero">'+img(p.img,s.title,1800,p.mark)+'<span class="svc-num" aria-hidden="true">'+s.n+'</span><div class="container">'+
    crumbs([['Services','#/services'],[s.g.t,groupHref(s.g)],[s.title]])+
    '<div style="margin-top:40px"><span class="eyebrow" data-reveal>'+s.g.t+'</span><h1 class="split" data-split>'+split(s.h1)+'</h1><p class="lead svc-lead" data-reveal style="--d:.3s">'+(HERO_LEAD[s.slug]||s.short)+'</p>'+
    '<div data-reveal style="--d:.45s;display:flex;gap:14px;flex-wrap:wrap;margin-top:30px"><a class="btn btn-gold" '+ctaHref(s)+'>'+s.cta+' '+ARROW+'</a><a class="btn btn-ghost" href="#/services">All services</a></div></div></div></section>'+
  '<section class="section"><div class="container two-col"><div><span class="eyebrow" data-reveal>Overview</span><h2 class="split" data-split style="margin-top:16px">'+split(s.title+' <em>at Juris</em>')+'</h2></div><div><p class="lead" data-reveal style="color:var(--text)">'+s.overview[0]+'</p><p data-reveal>'+s.overview[1]+'</p><div class="laws" data-reveal>'+s.laws.map(function(l){return '<span>'+l+'</span>';}).join('')+'</div></div></div></section>'+
  '<section class="section" style="padding-top:0"><div class="container"><span class="eyebrow" data-reveal>Scope of work</span><h2 class="split" data-split style="margin:16px 0 36px">'+split('What we <em>handle</em>')+'</h2><ul class="offer-list">'+s.offer.map(function(o,i){return '<li data-reveal style="--d:'+(i%2*.08)+'s">'+o+'</li>';}).join('')+'</ul></div></section>'+
  bfSec(s,s.who,(s.also||[]).slice(0,3),p.img)+
  '<section class="section dark"><div class="container two-col"><div style="position:sticky;top:120px"><span class="eyebrow" data-reveal>How it works</span><h2 class="split" data-split style="margin-top:16px">'+split('Our <em>process</em>')+'</h2><figure class="pc-ph" data-reveal><img src="'+U('1554224155-6726b3ff858f',900)+'" alt="Reviewing filings and financial documents" loading="lazy" decoding="async"><figcaption><b>How it works</b>One accountable team from first call to closing</figcaption></figure></div>'+
    '<div class="steps" data-steps><span class="fillbar"></span>'+s.steps.map(function(st,i){return '<div class="step"><span class="dot">'+(i+1)+'</span><h4>'+st[0]+'</h4><p style="color:#C2B3B0;max-width:44ch;margin:0">'+st[1]+'</p></div>';}).join('')+'</div></div></section>'+
  '<section class="section"><div class="container">'+expertBox(s.expert,'Expert on this service')+'</div></section>'+
  '<section class="section" style="padding-top:0">'+faqBlock(s.faq,s.slug)+'</section>'+
  '<section class="section" style="background:var(--ivory)"><div class="container">'+
    '<div style="display:flex;justify-content:space-between;align-items:end;margin-bottom:40px;flex-wrap:wrap;gap:20px"><h2 class="split" data-split>'+split('Often needed <em>together</em>')+'</h2><a class="link" href="#/services">All services '+ARROW+'</a></div><div class="grid-3 rel-sm">'+rel.map(function(r){return svcCard(r);}).join('')+'</div></div></section>'+
  '<div style="background:var(--ivory);padding-top:1px">'+cta()+'</div>';
};

/* India Entry Desk (content from the reference site) */
V['india-entry'] = function(){
  var FAQ=[
    ['Can a US company own 100% of an Indian company?','Yes, in most sectors under the automatic FDI route. Some sectors have caps or need government approval, and the share allotment must be reported to the RBI in Form FC-GPR within 30 days.'],
    ['Do I need an Indian partner to enter India?','No, but a distributor, franchise partner or joint-venture partner can speed up entry in consumer and regulated sectors.'],
    ['How long does it take to set up an Indian subsidiary?','Incorporation itself takes about one to two weeks once documents are ready; collecting notarised and apostilled foreign documents usually takes longer. Bank account, tax registrations and FDI reporting follow.'],
    ['Do you help with state incentives?','Yes. We assess eligibility, prepare applications and liaise with state agencies. Many schemes start at a minimum investment or headcount, so we only promise incentives when you qualify.']
  ];
  setSchema([{'@type':'Service','name':'India Entry Desk','serviceType':'India market entry and business setup','areaServed':'IN','provider':{'@type':'LegalService','name':'Juris Consultants Private Limited','url':SITE+'/'}},faqLD(FAQ),bcLD([['Home',SITE+'/'],['India Entry',SITE+'/india-entry/']])]);
  var steps=[['Strategy','Which work to move, which city and state, and which incentives apply.'],['Company formation','Private limited company, registered office and a resident director.'],['Bank, tax and FDI','Bank account, tax registrations and foreign investment filings.'],['Office, IT, hiring, payroll','Workspace and IT, recruitment and payroll under the new Labour Codes.'],['Data protection','Security and DPDP compliance set up for US client data.'],['Government liaison','State incentive applications where you qualify.'],['Go-live and scale','Delivery, ongoing compliance, and build-operate-transfer if you want it.']];
  return pageHero('India Entry Desk','From the first question about India <em>to a running operation.</em>','India market entry for US and other foreign companies: we help you choose the right entry route, set up your Indian subsidiary or office, stay compliant under FEMA and Indian tax law, and keep growing. Three paths, one team.',IMG.tower,[['India Entry']])+
  '<section class="section"><div class="container"><div class="xg3">'+IE_PATHS.map(function(c,i){return '<a class="ie-path has-ph" href="#/india-entry?to='+c[0]+'" data-to="'+c[0]+'" data-reveal style="--d:'+(i*.08)+'s"><span class="ip-ph"><img src="'+U(IE_IMG[c[0]][0],700)+'" alt="'+IE_IMG[c[0]][1]+'" loading="lazy" decoding="async"></span><span class="pi">'+IE_ICON[c[3]]+'</span><span><b>'+c[2]+'</b><small>Path '+c[1]+'</small></span><span class="go">'+IE_ICON.arrow+'</span></a>';}).join('')+'</div></div></section>'+
  '<section class="section" style="background:var(--ivory)"><div class="container ie-sec"><div><span class="eyebrow" data-reveal>Why India, why now</span><h2 class="split" data-split style="margin:14px 0 20px">'+split('A large market that <em>rewards preparation.</em>')+'</h2>'+
    '<p data-reveal>India combines a young, increasingly affluent consumer base with one of the world’s largest pools of skilled professionals for offshore work. Consumers are buying premium coffee, chocolate, protein, wellness and fashion brands that were hard to find a few years ago, and India is now the leading destination for global capability centres (GCCs), including many US companies’ first offshore centre.</p>'+
    '<p data-reveal>The opportunity is real, but so are the hurdles: tariffs and product rules, sector-specific FDI conditions, a federal structure where each state has its own incentives and labour rules, and compliance under the Companies Act, FEMA and Indian tax law that starts the day you incorporate. Our job is to make those hurdles predictable for US and other foreign companies.</p></div>'+
    ieCollage()+'</div></section>'+
  '<section class="section" id="sell"><div class="container ie-sec"><div><span class="eyebrow" data-reveal>Path 01</span><h2 class="split" data-split style="margin:14px 0 20px">'+split('Sell your product <em>in India.</em>')+'</h2>'+
    '<p data-reveal>For consumer brands, the first decision is the route to market: an importer or distributor, a master franchise partner, e-commerce marketplaces, or your own Indian subsidiary.</p>'+
    '<p data-reveal>We start with a short market-entry note: route options, landed-cost model, licences (FSSAI, BIS, Legal Metrology), trademark position and the entity you will eventually need. Then we execute: entity set-up, regulatory approvals, banking, warehousing and distribution agreements, and ongoing compliance.</p>'+
    '<p data-reveal><b>Make in India?</b> For some products, local manufacturing beats importing on cost, duty and market access. We compare both and explain production-linked incentives and state manufacturing policies where they apply.</p></div>'+
    '<div class="xcard" data-reveal><h3>Our services for brands entering India</h3><ul>'+['Market entry strategy and route-to-market note','Entity set-up: subsidiary, JV or branch','Trademark registration before launch','FSSAI, BIS, CDSCO and labelling approvals','Bank account, GST and import registrations','Distribution, franchise and supply agreements','Warehousing and logistics contracts','Ongoing tax and company law compliance'].map(function(t){return '<li>'+t+'<span>&#10003;</span></li>';}).join('')+'</ul></div></div></section>'+
  '<section class="section" id="export" style="background:var(--ivory)"><div class="container">'+
    '<div class="xhead"><div><span class="eyebrow" data-reveal>Path 02</span><h2 class="split" data-split>'+split('Explore India as <em>an export market.</em>')+'</h2></div><p class="lead" data-reveal>These are best-prospect sectors for exporters to India. If you are in one of them, India deserves a serious look.</p></div>'+
    '<div class="xg4">'+['Aerospace &amp; defence','Mining &amp; critical minerals','Education services','Environmental technology','Healthcare &amp; life sciences','Information &amp; communication technology','Food &amp; agriculture value chain','Travel &amp; tourism'].map(function(t,i){return '<div class="xcard" data-reveal style="--d:'+((i%4)*.06)+'s;padding:24px"><div class="num">'+(i<9?'0':'')+(i+1)+'</div><h3 style="font-size:1.3rem;margin:0">'+t+'</h3></div>';}).join('')+'</div>'+
    '<div class="ie-sec" style="margin-top:50px"><div><h3 style="font-size:1.8rem;margin-bottom:10px">What exporters need to get right</h3><ul class="xticks"><li><b>Tariffs and IGST.</b> Imports attract basic customs duty, the social welfare surcharge and IGST at the product’s GST rate, which is mostly 5% or 18% after the September 2025 GST rate changes.</li><li><b>Importer and licences.</b> The importer needs an IEC; many products need sector licences or certification.</li><li><b>Partner selection.</b> Due diligence on Indian partners matters. We run it.</li><li><b>Payment.</b> Payments to and from India go through authorised dealer banks under FEMA, with invoices and import documents for each remittance.</li></ul></div>'+
    '<form class="cform ie-form" data-demo novalidate aria-label="Export to India enquiry"><div class="ief-ph"><img src="'+U('1573497019940-1c28c88b4f3e',900)+'" alt="A smiling adviser ready to take your call" loading="lazy" decoding="async"><div class="ief-cap"><span class="eyebrow">Quick enquiry</span><h3>Is India right for my product?</h3><p>Tell us what you sell. Our India Entry Desk will come back with the route, licences and costs.</p></div></div><div class="field"><label for="ex-n">Name</label><input id="ex-n" required></div><div class="field"><label for="ex-e">Work email</label><input id="ex-e" type="email" required></div><div class="field"><label for="ex-c">Company</label><input id="ex-c"></div><div class="field"><label for="ex-s">Sector</label><select id="ex-s"><option>Healthcare &amp; life sciences</option><option>ICT</option><option>Food &amp; agriculture</option><option>Education</option><option>Environmental technology</option><option>Aerospace &amp; defence</option><option>Mining &amp; critical minerals</option><option>Travel &amp; tourism</option><option>Consumer goods</option><option>Other</option></select></div><div class="field full"><label for="ex-p">What do you sell?</label><textarea id="ex-p"></textarea></div><div class="field full"><button class="btn" type="submit">Send enquiry '+ARROW+'</button></div></form></div>'+
  '</div></section>'+
  '<section class="section dark" id="offshore"><div class="container two-col"><div style="position:sticky;top:120px"><span class="eyebrow" data-reveal>Path 03</span><h2 class="split" data-split style="margin:14px 0 20px">'+split('Set up your offshore <em>centre in India.</em>')+'</h2>'+
    '<p data-reveal style="color:#C2B3B0">We focus on mid-market companies that want a team of 10 to 200 people in India, a size the large consultancies often under-serve. We take you from the first conversation to a working team, with the Indian entity, payroll and compliance in place.</p>'+
    '<p data-reveal style="color:#C2B3B0">Our closest fit is offshore legal teams for US law firms and healthcare back offices for remote radiology support, prior authorisation and revenue cycle work. We also set up technology, finance and operations teams.</p>'+
    '<a class="btn btn-gold" data-reveal href="#/contact" style="margin-top:10px">Plan my offshore centre '+ARROW+'</a><figure class="os-ph" data-reveal="scale"><img src="'+U('1519389950473-47ba0277781c',1000)+'" alt="An offshore team working together at laptops" loading="lazy" decoding="async"><figcaption><b>10 to 200 people</b><span>Legal, healthcare, tech &amp; finance teams</span></figcaption></figure></div>'+
    '<div class="steps" data-steps><span class="fillbar"></span>'+steps.map(function(st,i){return '<div class="step"><span class="dot">'+(i+1)+'</span><h4>'+st[0]+'</h4><p style="color:#C2B3B0;max-width:44ch">'+st[1]+'</p></div>';}).join('')+'</div></div></section>'+
  '<section class="section"><div class="container"><div class="xhead"><div><span class="eyebrow" data-reveal>Entry structures</span><h2 class="split" data-split>'+split('Which entity should <em>a foreign company use?</em>')+'</h2></div></div>'+
    '<div class="ie-tblwrap" data-reveal><table class="ie-tbl"><thead><tr><th>Structure</th><th>What it can do</th><th>Approval</th><th>Best for</th></tr></thead><tbody>'+
    [['Wholly owned subsidiary','Any permitted business; can hire, invoice and own assets','Automatic route in most sectors; FC-GPR after allotment','Most companies, offshore centres, brands'],['Joint venture company','As above, with an Indian partner','As above; sector caps apply','Regulated sectors, distribution-led entry'],['LLP','Business with flexible ownership','Only where the 100% automatic route applies','Professional services'],['Branch office','Specified activities; parent liable','RBI framework via an AD bank','Export/import, consultancy'],['Liaison office','Representation only; no revenue','RBI framework via an AD bank','Market testing'],['Project office','Executing a specific contract','Conditions under the RBI framework','Infrastructure and EPC projects']].map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+
    '</tbody></table></div><p style="color:var(--muted);margin-top:18px">Our <a class="link" href="#/services/company-registration">incorporation</a>, <a class="link" href="#/services/corporate-transactions">transaction</a> and <a class="link" href="#/services/international-tax">international tax</a> teams handle each route.</p></div></section>'+
  '<section class="section" style="padding-top:0">'+faqBlock(FAQ)+'</section>';
};

/* Reviews & testimonials (structure from the reference site) */
/* Sample reviews: placeholders until verified client testimonials are collected (keep the tag) */
var TPH={'Sourabh Deorah':'/assets/images/clients/sourabh-deorah.jpg','Manish Sanwal':'/assets/images/clients/manish-sanwal.jpg','Vikram Singh':'/assets/images/clients/vikram-singh.jpg'};
var RV_FACE=['1573497019940-1c28c88b4f3e','1618077360395-f3068be8e001','1607746882042-944635dfe10e','1580489944761-15a19d654956','1560250097-0b93528c311a','1500648767791-00dcc994a43e','1519085360753-af0119f7cbe7','1507003211169-0a1dd7228f2d','1534528741775-53994a69daeb'];
var RV_SAMPLES=[["GST", "GST Registration & Returns", "Finance Head, D2C apparel brand · Mumbai", "We had six months of GSTR-2B mismatches and a notice on input tax credit. The team reconciled everything, drafted the reply and the notice was closed without a demand. Clear, quick and straight to the point."], ["IT", "Income Tax Compliance", "Director, family-owned manufacturing company · Ludhiana", "Our tax audit and returns used to be a last-minute scramble. This year everything was filed well before the due date, and when a scrutiny notice came, they handled the hearing end to end. We finally sleep easy in September."], ["TM", "Trademark Registration", "Co-founder, specialty coffee start-up · Bengaluru", "We got an objection on our brand name two weeks before launch. They filed a strong reply, attended the hearing and our trademark was accepted. The advice was practical, never padded, and the fees were fixed upfront."], ["CL", "Company Law & Secretarial Compliances", "CFO, SaaS company · Gurugram", "They took over our ROC filings, board minutes and statutory registers after a messy year with another firm. Within a month we were fully compliant, and the annual calendar they set up means nothing slips any more."], ["M&A", "Mergers & Acquisitions", "Managing Partner, mid-market private equity fund · New Delhi", "On a time-bound acquisition they ran legal and tax diligence in parallel and flagged the three issues that actually mattered. The share purchase agreement protected us exactly where we needed it. A genuinely commercial legal team."], ["IE", "India Entry Services & Business Setup", "VP Operations, US healthcare services company · Texas", "Setting up an Indian subsidiary looked daunting from Houston. They handled incorporation, FDI reporting, bank account and hiring contracts, and kept us updated every week. Our offshore team went live on schedule."], ["LIT", "Litigation & Dispute Resolution", "Promoter, logistics company · Pune", "A key customer withheld payments for over a year. Their notice and recovery strategy led to a settlement before trial, and we recovered almost the full amount. They told us honestly what to expect at every stage."], ["SU", "Start-up Incorporation & Funding", "Founder, edtech start-up · Hyderabad", "From incorporation and founder agreements to our seed round documents, one team handled it all. They explained every clause of the term sheet in plain language and closed the round in three weeks."], ["NB", "NBFC & Fintech Advisory", "Chief Compliance Officer, digital lending platform · New Delhi", "Their team guided us through RBI's digital lending guidelines and rebuilt our KYC and grievance processes. The RBI inspection went smoothly. Precise advice from people who understand both law and product."]];
/* Reviews: chat-style client messages. SAMPLES ONLY: replace with real messages shared with the client's written consent (names and numbers hidden). */
var CHATS=[
 {app:'wa',city:'New Delhi',area:'GST',m:[
  ['day','Today'],
  ['in','Got the GST order today. Demand dropped completely 🙏','4:12 pm'],
  ['in','Honestly I had lost sleep over that ASMT notice. Your reply was so clear the officer closed it in one hearing.','4:13 pm','❤️'],
  ['out','Great news! We\'ll set up monthly reconciliation so it doesn\'t come back.','4:20 pm']]},
 {app:'wa',city:'Bengaluru',area:'Start-up incorporation',m:[
  ['in','Pvt Ltd done, PAN TAN done, bank account opened in 9 days 😄','11:02 am'],
  ['in','Our CA friend said it would take a month. Thank you team!','11:02 am'],
  ['out','Welcome to the founders club 🎉 Founder agreement draft by Friday.','11:15 am'],
  ['in','Perfect 👍','11:16 am']]},
 {app:'ig',city:'Gurugram',area:'Trademark',m:[
  ['in','Just saw the TM status changed to Registered!!','9:41 pm'],
  ['in','After the opposition I really thought we\'d have to rebrand all 4 outlets. You guys fought it so well 🙌','9:42 pm','❤️'],
  ['out','So happy for you! Renewal reminder is on our calendar for 2035 😊','9:58 pm']]},
 {app:'wa',city:'Faridabad',area:'Insolvency (IBC)',m:[
  ['day','18 March'],
  ['in','NCLT admitted our Section 9 petition today.','1:05 pm'],
  ['in','Debtor called within an hour asking to settle. ₹1.4 crore stuck for 2 years. Paisa vasool 😅','1:07 pm','👍'],
  ['out','We\'ll draft the settlement terms tonight so you get paid before withdrawal.','1:12 pm']]},
 {app:'wa',city:'Houston',area:'India entry',m:[
  ['in','Board approved the India subsidiary. Your FDI note answered every question they had.','8:30 am'],
  ['in','The landed-cost comparison of branch vs subsidiary was the deciding slide.','8:31 am','❤️'],
  ['out','Thank you! We\'ll start the apostille checklist with your Delaware team today.','8:46 am']]},
 {app:'wa',city:'Ludhiana',area:'Mergers & restructuring',m:[
  ['in','Merger of the two group companies approved by the RD. No NCLT needed 👌','5:47 pm'],
  ['in','Saved us almost 6 months. Papa is very happy 😊','5:48 pm'],
  ['out','Pleasure working with your family. Post-merger filings are on track.','6:02 pm','🙏']]},
 {app:'ig',city:'Mumbai',area:'Contracts',m:[
  ['in','The distributor finally signed YOUR version of the agreement 😂','3:22 pm'],
  ['in','Exclusivity limited to 2 states and payment in 30 days. Exactly what we wanted.','3:23 pm','❤️'],
  ['out','Well negotiated on your side too! Calendar reminder set for the renewal window.','3:40 pm']]},
 {app:'wa',city:'Noida',area:'NBFC licensing',m:[
  ['in','RBI CoR received!!! 🎉🎉','10:10 am'],
  ['in','Three rounds of queries and you had every answer ready. Thank you for staying with us.','10:11 am'],
  ['out','Congratulations! Let\'s plan the first-year compliance calendar this week.','10:25 am','👍']]},
 {app:'wa',city:'Dublin',area:'International tax',m:[
  ['in','Refund credited with interest. And I didn\'t have to fly to Delhi once.','7:55 pm'],
  ['in','The DTAA explanation finally made sense to me. Recommending you to my cousins here 😄','7:56 pm','❤️'],
  ['out','Thank you so much! We\'ll do next year\'s return with the TRC in advance.','8:10 pm']]},
 {app:'wa',city:'Pune',area:'Audit & due diligence',m:[
  ['in','Investor\'s diligence team said ours was the cleanest data room they have seen this year.','12:18 pm'],
  ['in','Your red-flag list two months ago is the reason. Term sheet signed 🤝','12:19 pm'],
  ['out','Fantastic! Closing checklist coming your way tonight.','12:33 pm','🙏']]},
 {app:'wa',city:'New Delhi',area:'Litigation & arbitration',m:[
  ['in','Got the Section 9 interim order. Vendor can\'t encash the bank guarantee 🙏','2:44 pm'],
  ['in','Sunday evening call with your partner made all the difference. Means a lot.','2:45 pm','❤️'],
  ['out','Arbitration notice goes out tomorrow. We\'re on it.','2:59 pm']]},
 {app:'ig',city:'Ahmedabad',area:'Company law',m:[
  ['in','ROC filings for all 3 subsidiaries done 10 days before due date. First time in years 😅','6:05 pm'],
  ['out','Due-date tracker is shared with you now, so no more surprises.','6:18 pm'],
  ['in','Lifesaver. Thank you!','6:19 pm','👍']]}
];
function chatCard(c,i){
  var ig=c.app==='ig', I=function(d,f){return '<svg viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';};
  var back=I('<path d="M15 5l-7 7 7 7"/>'), vid=I('<rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 11l6-3v8l-6-3"/>'), call=I('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'), dots=I('<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',1);
  /* the sender is never written into the page: a blurred stand-in is shown instead */
  var av='<span class="ch-av"></span>';
  var head='<div class="ch-top">'+back+av+'<span class="ch-id notranslate" aria-hidden="true"><b>Name hidden here</b><small>private</small></span><span class="ch-ic">'+(ig?call+vid:vid+call+dots)+'</span></div>';
  var meta='<div class="ch-meta"><span class="ch-tag">Sample</span>'+c.city+' &middot; '+c.area+'</div>';
  var body=c.m.map(function(x){
    if(x[0]==='day') return '<div class="ch-day">'+x[1]+'</div>';
    return '<div class="ch-b '+x[0]+'"><span>'+x[1]+'</span><time>'+x[2]+(x[0]==='out'?' <i class="tick">&#10003;&#10003;</i>':'')+'</time>'+(x[3]?'<em class="ch-r">'+x[3]+'</em>':'')+'</div>';
  }).join('');
  var foot=ig?'<div class="ch-in"><span class="ch-cam">'+I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>')+'</span><span class="ch-field">Message...</span>'+I('<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>')+I('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.6"/><path d="M21 16l-5-5-9 10"/>')+'</div>'
    :'<div class="ch-in"><span class="ch-field">'+I('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 10h.01M15 10h.01"/>')+'<span>Message</span>'+I('<path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.3 3.3 0 0 1 4.7 4.7L10 17.4a1.7 1.7 0 0 1-2.4-2.4L15 7.6"/>')+I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>')+'</span><span class="ch-mic">'+I('<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>')+'</span></div>';
  return '<figure class="ch '+(ig?'ch-ig':'ch-wa')+'" data-reveal style="--d:'+(i%4*.06)+'s">'+head+meta+'<div class="ch-body">'+body+'</div>'+foot+'</figure>';
}
function chatWall(){
  return '<section class="section ch-sec"><div class="container"><div class="ch-head"><div><span class="eyebrow" data-reveal>On WhatsApp &amp; Instagram</span><h2 class="split" data-split>'+split('From their phones, <em>after the work was done.</em>')+'</h2></div>'+
    '<p data-reveal>Messages clients send us when a matter closes: GST notices, trademarks, NCLT, India entry, funding and more. <b>Sample layout:</b> these chats are illustrative and will be replaced with real messages shared with each client’s consent, with names and numbers hidden.</p></div>'+
    '<div class="ch-wall">'+CHATS.map(chatCard).join('')+'</div></div></section>';
}
V.reviews = function(){
  setSchema([{'@type':'WebPage','name':'Reviews & testimonials'},bcLD([['Home',SITE+'/'],['Reviews & Testimonials',SITE+'/reviews/']])]);
  return pageHero('Reviews &amp; testimonials','What our clients say, <em>in their own words.</em>','Client reviews and testimonials for our corporate law, tax and compliance work in India and the US, published with each client\'s permission.',IMG.handshake,[['Reviews &amp; Testimonials']])+chatWall()+
  '<section class="section" style="background:var(--ivory)"><div class="container"><div class="xhead"><div><span class="eyebrow" data-reveal>Testimonials</span><h2 class="split" data-split>'+split('Client <em>testimonials</em>')+'</h2></div></div>'+
    '<div class="xg3">'+TESTI.map(function(t,i){return '<div class="tq rv-q" data-reveal style="--d:'+(i*.08)+'s"><span class="mark">“</span><p>'+t.text+'</p><div class="rv-who"><span class="ini">'+(TPH[t.name]?'<img src="'+TPH[t.name]+'" alt="'+t.name+'" loading="lazy">':ini2(t.name))+'</span><div><b>'+t.name+'</b><small>'+t.tag+'</small></div></div></div>';}).join('')+
    RV_SAMPLES.map(function(t,i){return '<div class="tq rv-q rv-sample" data-reveal style="--d:'+(i%3*.08)+'s"><span class="rv-tag">Sample review</span><span class="mark">“</span><small class="rv-svc">'+t[1]+'</small><p>'+t[3]+'</p><div class="rv-who"><span class="ini">'+(RV_FACE[i]?'<img src="https://images.unsplash.com/photo-'+RV_FACE[i]+'?w=160&h=160&fit=crop&crop=faces&q=70" alt="" loading="lazy">':t[0])+'</span><div><b>'+t[2].split(' · ')[0]+'</b><small>'+t[2].split(' · ')[1]+'</small></div></div></div>';}).join('')+'</div></div></section>'+
  '<section class="section"><div class="container"><div class="xhead"><div><span class="eyebrow" data-reveal>Video</span><h2 class="split" data-split>'+split('Video <em>testimonials</em>')+'</h2></div><p class="lead" data-reveal>Short videos from clients describing the problem, the work and the result.</p></div>'+
    '<div class="xg3">'+[1,2,3].map(function(i){return '<div data-reveal style="--d:'+(i*.06)+'s;aspect-ratio:16/10"><div class="xslot"><div><b>Video testimonial '+i+'</b><small>Embed a client video</small></div></div></div>';}).join('')+'</div></div></section>'+
  '<section class="section dark"><div class="container"><div class="xhead"><div><span class="eyebrow" data-reveal>Client stories</span><h2 class="split" data-split>'+split('How engagements <em>actually go.</em>')+'</h2></div><p class="lead" data-reveal style="color:#C2B3B0">Each story follows the same structure: the situation, what we did, the outcome. Each is published only with the client’s written consent.</p></div>'+
    '<div class="xg3">'+[['Company law','Regularising five years of missed ROC filings'],['India entry','A US brand’s route to its first Indian stores'],['Offshore centre','A 25-person legal support team for a US law firm']].map(function(c,i){return '<div class="xcard" data-reveal style="--d:'+(i*.08)+'s"><span class="xpill" style="background:rgba(246,162,147,.12);color:var(--gold-l)">'+c[0]+' · coming soon</span><h3 style="margin-top:14px">'+c[1]+'</h3><p>Situation · What we did · Outcome. Story to be published with client consent.</p></div>';}).join('')+'</div></div></section>'+
  '<section class="section" id="leave"><div class="container two-col"><div><span class="eyebrow" data-reveal>Your feedback</span><h2 class="split" data-split style="margin:14px 0 20px">'+split('Worked with us? <em>Tell others how it went.</em>')+'</h2><p class="lead" data-reveal>Honest reviews help other businesses choose an adviser. We read every one, and we never edit what you say.</p></div>'+
    '<form class="cform" data-demo novalidate aria-label="Leave a review"><div class="field"><label for="rv-n">Name</label><input id="rv-n" required></div><div class="field"><label for="rv-c">Company and role</label><input id="rv-c"></div><div class="field full"><label for="rv-s">Service used</label><select id="rv-s">'+SERVICES.map(function(s){return '<option>'+s.title+'</option>';}).join('')+'</select></div><div class="field full"><label for="rv-t">Your review</label><textarea id="rv-t" required></textarea></div><label class="consent"><input type="checkbox" required> I agree that Juris Consultants may publish this review with my name and company.</label><div class="field full"><button class="btn" type="submit">Submit review '+ARROW+'</button></div></form></div></section>';
};

V.faq = function(){
  setSchema([bcLD([['Home',SITE+'/'],['FAQ',SITE+'/faq/']])]);
  var PAL=['#F76707','#1C7ED6','#0CA678','#7048E8','#D6336C','#1098AD','#F59F00','#E03131'];
  var groups=[{title:'About the firm',k:'firm',faq:HOME_FAQS.map(function(f){return [f.q,f.a];})}]
    .concat(ALL_SVC.map(function(s){return {title:s.title,slug:s.slug,k:s.g.k,faq:s.faq.concat(FAQ_X[s.slug]||[])};}))
    .filter(function(g){return g.faq&&g.faq.length;});
  var total=groups.reduce(function(a,g){return a+g.faq.length;},0);
  var chips=[['all','All topics'],['firm','About the firm']].concat(SVC_GROUPS.map(function(g){return [g.k,g.t];}));
  var cards=groups.map(function(g,n){
    return '<article class="fqp-g" data-k="'+g.k+'" style="--c:'+PAL[n%PAL.length]+'"><header><span class="fqp-ic">'+(n<9?'0':'')+(n+1)+'</span><h3>'+g.title+'</h3><em>'+g.faq.length+'</em></header>'+
      g.faq.map(function(f,i){return '<details name="fqp'+n+'"><summary><b>Q'+(i+1)+'</b><span>'+f[0]+'</span><i aria-hidden="true"></i></summary><div class="fqp-a">'+f[1]+'</div></details>';}).join('')+
      (g.slug?'<a class="fqp-link" href="'+hrefOf(g.slug)+'">'+'View service'+' <span aria-hidden="true">&rarr;</span></a>':'<a class="fqp-link" href="#/contact">Ask us directly <span aria-hidden="true">&rarr;</span></a>')+'</article>';}).join('');
  return pageHero('Resources','Questions, <em>answered.</em>','All '+total+' questions clients ask us about company law, GST and income tax, trademarks, FDI, disputes and our firm, in one place.',IMG.books,[['FAQ']])+
  '<section class="section fqp-sec"><div class="container">'+
    '<div class="fqp-bar"><label class="fqp-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="Search '+total+' questions, e.g. GST, trademark, NCLT" aria-label="Search FAQs" oninput="fqpFilter()"></label>'+
    '<div class="fqp-chips" role="group" aria-label="Filter FAQs">'+chips.map(function(c,i){return '<button type="button" data-f="'+c[0]+'"'+(i===0?' class="on"':'')+' onclick="[].forEach.call(this.parentNode.children,function(b){b.classList.remove(\'on\')});this.classList.add(\'on\');fqpFilter()">'+c[1]+'</button>';}).join('')+'</div>'+
    '<span class="fqp-count" aria-live="polite">'+total+' questions</span></div>'+
    '<div class="fqp-wrap">'+cards+'</div><p class="fqp-none" hidden>No questions match that search. <a href="#/contact">Ask our team directly</a>.</p>'+
    '<div class="fqp-foot"><p>Did not find your answer? A member of the relevant practice team responds within one business day.</p><a class="btn btn-gold" href="#/contact">Contact us '+ARROW+'</a></div>'+
  '</div></section>'+cta();
};
window.fqpFilter=function(){
  var sec=document.querySelector('.fqp-sec'); if(!sec)return;
  var q=(sec.querySelector('.fqp-search input').value||'').trim().toLowerCase(), on=sec.querySelector('.fqp-chips .on'), k=on?on.getAttribute('data-f'):'all', shown=0;
  [].forEach.call(sec.querySelectorAll('.fqp-g'),function(g){
    var okK=k==='all'||g.getAttribute('data-k')===k, any=0;
    [].forEach.call(g.querySelectorAll('details'),function(d){var m=okK&&(!q||d.textContent.toLowerCase().indexOf(q)>-1||g.querySelector('h3').textContent.toLowerCase().indexOf(q)>-1);d.hidden=!m;if(m)any++;});
    g.hidden=!any; shown+=any;});
  sec.querySelector('.fqp-count').textContent=shown+' question'+(shown===1?'':'s');
  sec.querySelector('.fqp-none').hidden=shown>0;
};

V.glossary = function(){
  setSchema([bcLD([['Home',SITE+'/'],['Glossary',SITE+'/glossary/']]),{'@type':'DefinedTermSet','name':'Indian legal and tax glossary','url':SITE+'/glossary/','hasDefinedTerm':GLOSSARY.map(function(t){return {'@type':'DefinedTerm','name':t[0],'description':t[1]};})}]);
  return pageHero('Resources','Legal &amp; tax <em>glossary.</em>','Plain-English definitions of the terms that come up most in company, tax, FEMA and start-up work.',IMG.books,[['Glossary']])+
  '<section class="section"><div class="container"><dl class="gl">'+GLOSSARY.map(function(t){return '<div data-reveal><dt>'+t[0]+'</dt><dd>'+t[1]+'</dd></div>';}).join('')+'</dl><p class="kwline">General information only, not legal advice. Statutes and thresholds change, so confirm the position for your matter with our team.</p></div></section>'+cta();
};

/* Team page opener: photo capsule with orbiting icons, then firm figures */
var OFFICE_ADDR=OFFICES;
/* Offices map: [name, role, time zone, longitude, latitude, label dx, dy, anchor, arc control x, y] */
var OFFICES=[
  ['New Delhi','Head office · India','Asia/Kolkata',77.2,28.6,0,-11,'middle'],
  ['Noida','India','Asia/Kolkata',77.4,28.5,9,4,'start',212,70],
  ['Pune','India','Asia/Kolkata',73.9,18.5,-9,8,'end',222,82],
  ['Singapore','Asia Pacific','Asia/Singapore',103.8,1.35,0,19,'middle',282,82],
  ['Houston','United States','America/Chicago',-95.4,29.8,-4,19,'start',128,-44],
  ['New York','United States','America/New_York',-74.0,40.7,0,-10,'middle',150,-50],
  ['Dublin','Ireland','Europe/Dublin',-6.3,53.3,0,-10,'middle',186,8]];
/* coarse coastlines (lon,lat), only used to scatter the land dots */
var LAND=[
 '-112,68 -95,69 -82,68 -78,62 -94,59 -82,52 -79,55 -65,60 -56,52 -66,45 -70,42 -76,35 -81,31 -80,25 -84,30 -97,28 -97,22 -87,21 -83,10 -79,9 -86,13 -105,20 -112,29',
 '-79,9 -72,12 -60,9 -50,0 -35,-6 -39,-15 -48,-25 -72,-25 -75,-15 -81,-5',
 '-55,60 -44,60 -22,68 -55,68',
 '-17,15 -17,21 -9,32 -6,36 11,37 20,31 32,31 37,22 43,12 51,11 40,-3 40,-15 35,-25 14,-25 12,-6 9,4 -8,5',
 '44,-13 50,-15 47,-25 44,-22',
 '-9,37 -9,43 -2,44 -5,48 2,51 8,54 9,57 5,59 11,64 20,68 100,68 125,68 125,52 122,40 118,38 122,30 114,22 108,21 107,11 103,9 101,13 103,2 98,8 98,16 90,22 80,15 77,8 72,20 67,25 57,25 52,30 48,30 56,25 59,22 52,17 44,12 35,28 36,36 27,37 23,37 19,42 13,45 16,40 12,42 8,44 3,43 -1,37',
 '-5,50 1,51 0,53 -2,56 -3,58 -6,57 -3,54 -5,52',
 '-10,51.5 -6,52 -6,55 -10,54',
 '95,5 106,-6 98,0','105,-6 115,-8 106,-7','109,1 117,7 119,1 115,-4 110,-2','119,-5 125,1 123,-5',
 '114,-22 122,-18 125,-15 125,-25 114,-25','120,18 122,18 126,7 122,7'];
function omXY(lon,lat){return [(lon+110)/235*300,(68-lat)*1.9];}
var omDots;
function omLand(){
  if(omDots) return omDots;
  var polys=LAND.map(function(p){return p.split(' ').map(function(q){return omXY.apply(null,q.split(',').map(Number));});});
  function inside(x,y){return polys.some(function(P){var c=false;for(var i=0,j=P.length-1;i<P.length;j=i++){if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;}return c;});}
  var d='',row=0;
  var px=0,py=0,f=function(v){return (+v.toFixed(1)).toString().replace(/^(-?)0\./,'$1.');};
  for(var y=2;y<176;y+=4.2,row++) for(var x=(row%2)*2.4+1;x<300;x+=4.8) if(inside(x,y)){d+='m'+f(x-px)+' '+f(y-py)+'h0';px=+x.toFixed(1);py=+y.toFixed(1);}
  return omDots=d;
}
function officeCard(){
  var hub=omXY(OFFICES[0][3],OFFICES[0][4]);
  var arcs=OFFICES.slice(1).map(function(o,i){
    var e=omXY(o[3],o[4]), d='M'+hub.join(' ')+'Q'+o[8]+' '+o[9]+' '+e.join(' ');
    return '<path class="om-arc" pathLength="1" style="transition-delay:'+(i*.25)+'s,0s,0s" d="'+d+'"/><path class="om-comet" pathLength="1" d="'+d+'"/><path class="om-head om-pl" d="M5 0L1.2-.9-1.4-4.6H-2.6L-1.3-.9-3.6-.8-4.6-2H-5.4L-4.8 0-5.4 2H-4.6L-3.6.8-1.3.9-2.6 4.6H-1.4L1.2.9Z"/>';
  }).join('');
  var cities=OFFICES.map(function(o,i){
    var c=omXY(o[3],o[4]);
    return '<g class="om-city'+(i?'':' hub on')+'" transform="translate('+c.join(' ')+')"><circle class="halo" r="6"/>'+(i?'':'<circle class="halo" r="6"/>')+
      '<circle class="core" r="'+(i?3.2:5)+'"/><text x="'+o[5]+'" y="'+o[6]+'" text-anchor="'+o[7]+'">'+o[0]+'</text></g>';
  }).join('');
  return '<div class="th-card a om" data-reveal><h4><span>Offices in <strong>7</strong> cities</span><i aria-hidden="true"></i></h4>'+
    '<svg class="om-map" viewBox="0 -20 300 196" role="img" aria-label="Map of offices: New Delhi, Noida, Pune, Singapore, Houston, New York and Dublin"><path class="om-land" d="'+omLand()+'"/>'+arcs+cities+'</svg>'+
    '<div class="om-info"><div><b>'+OFFICES[0][0]+'</b><small>'+OFFICES[0][1]+'</small></div><time></time></div>'+
    '<div class="om-tabs">'+OFFICES.map(function(o){return '<button type="button" aria-label="Show '+o[0]+' office"></button>';}).join('')+'</div></div>';
}
function initOfficeMap(card){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cities=card.querySelectorAll('.om-city'), arcs=card.querySelectorAll('.om-arc'), comets=card.querySelectorAll('.om-comet'), heads=card.querySelectorAll('.om-head');
  var tabs=card.querySelectorAll('.om-tabs button'), info=card.querySelector('.om-info');
  var cur=0, t=0, last=0, hold=false, seen=false, pinged=false, STEP=3.2, FLY=1.5;
  function clock(){
    var time='';
    try{time=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:OFFICES[cur][2]}).format(new Date());}catch(e){}
    info.querySelector('time').innerHTML=time?time+'<small>local time</small>':'';
  }
  function select(i){
    cur=i;t=0;pinged=false;
    cities.forEach(function(c,k){c.classList.toggle('on',k===i);c.classList.remove('ping');});
    arcs.forEach(function(a,k){a.classList.toggle('on',i===0||k===i-1);});
    tabs.forEach(function(b,k){b.style.setProperty('--p',still&&k===i?1:0);});
    info.querySelector('b').textContent=OFFICES[i][0];info.querySelector('small').textContent=OFFICES[i][1];
    info.classList.remove('swap');void info.offsetWidth;info.classList.add('swap');
    clock();
  }
  /* head office selected: light travels in from every city; otherwise out to the chosen one */
  function fly(){
    var k=Math.min(t/FLY,1), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    comets.forEach(function(c,n){
      var on=(cur===0||n===cur-1)&&k<1, q=cur===0?1-e:e, len=c.getTotalLength(), pt=c.getPointAtLength(q*len);
      c.style.opacity=heads[n].style.opacity=on?1:0;
      c.style.strokeDashoffset=cur===0?-q:.16-q;
      var qq=Math.min(1,Math.max(0,q)), pa=c.getPointAtLength(Math.max(0,Math.min(qq-.012,.976))*len), pb=c.getPointAtLength(Math.min(1,Math.max(qq+.012,.024))*len), ang=Math.atan2(pb.y-pa.y,pb.x-pa.x)*180/Math.PI+(cur===0?180:0); heads[n].setAttribute('transform','translate('+pt.x.toFixed(2)+' '+pt.y.toFixed(2)+') rotate('+ang.toFixed(1)+')');
    });
    if(k===1&&!pinged){pinged=true;cities[cur].classList.add('ping');}
  }
  function frame(now){
    if(!card.isConnected) return;
    var dt=Math.min((now-last)/1000,.05);last=now;
    if(seen){
      t+=dt;fly();
      if(!hold){tabs[cur].style.setProperty('--p',Math.min(t/STEP,1));if(t>=STEP)select((cur+1)%OFFICES.length);}
      else if(t>FLY+.8){t=0;pinged=false;cities[cur].classList.remove('ping');}
    }
    requestAnimationFrame(frame);
  }
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){select(i);});
    b.addEventListener('pointerenter',function(){hold=true;select(i);tabs[i].style.setProperty('--p',1);});
    b.addEventListener('pointerleave',function(){hold=false;t=0;});
  });
  select(0);
  var iv=setInterval(function(){if(card.isConnected)clock();else clearInterval(iv);},20000);
  new IntersectionObserver(function(en,ob){
    if(!card.isConnected){ob.disconnect();return;}
    var vis=en[0].isIntersecting;
    if(vis) card.classList.add('run');
    if(!still){if(vis&&!seen){last=performance.now();t=-.6;}seen=vis;}
  },{threshold:.3}).observe(card);
  if(!still) requestAnimationFrame(frame);
}
/* Team hero: all team members standing together, like a group photo, on a painted wash */
function teamGroup(){
  var ppl=TEAM.filter(function(t){return PROFILE[t[0]]&&PROFILE[t[0]][3];});
  var front=ppl.slice(0,7), back=ppl.slice(7);
  var fig=function(t,i,row){return '<figure class="tg-p" style="--i:'+i+'"><span class="tg-ph"><img src="'+PROFILE[t[0]][3]+'" alt="'+t[0]+', '+t[1]+'" decoding="async"></span><figcaption class="tg-tag"><b>'+t[0]+'</b><small>'+t[1]+'</small></figcaption></figure>';};
  var order=function(a){var o=[];a.forEach(function(x,i){if(i%2)o.push(x);else o.unshift(x);});return o;};
  return '<div class="tg" data-reveal="scale" role="img" aria-label="The Juris Consultants team"><i class="tg-w w1"></i><i class="tg-w w2"></i><i class="tg-w w3"></i>'+
    '<img class="tg-art" src="/assets/images/team-illustration.jpg" alt="Illustration of the Juris Consultants team" decoding="async" onload="this.parentNode.classList.add(\'has-art\')" onerror="this.remove()">'+
    '<div class="tg-row back">'+order(back).map(function(t,i){return fig(t,i+7);}).join('')+'</div>'+
    '<div class="tg-row front">'+order(front).map(function(t,i){return fig(t,i);}).join('')+'</div>'+
    '<span class="tg-cap"><b>'+ppl.length+'</b> professionals &middot; one team &middot; 7 offices</span></div>';
}
function teamHero(){
  var icon=function(cls,d){return '<span class="th-ico '+cls+'" aria-hidden="true"><svg viewBox="0 0 24 24">'+d+'</svg></span>';};
  return '<section class="th" aria-label="Our team"><div class="container">'+
    '<div class="th-head th-new">'+crumbs([['Team']])+'<h1 class="th-big th-catchy" data-reveal><span class="tc-eb">Our team &middot; New Delhi &middot; 7 offices</span><span class="tc-l1">Meet the minds behind <em>every matter.</em></span><span class="tc-l2">Corporate lawyers, company secretaries and chartered accountants, committed to advice that is <b>straight to the point</b>.</span></h1></div>'+
    '<div class="th-duo solo">'+teamGroup()+'</div>'+
    '</div></section>';
}

/* One row per person: big badge text, small badge text, focus chips, optional photo path.
   PLACEHOLDER people (see TEAM) also have placeholder chips here. */
var PROFILE={"Shashank Pashine": ["8+", "years in corporate &amp; secretarial law", ["Corporate law", "Secretarial", "NCLT &amp; NCLAT"], "/assets/images/team/shashank-pashine.png"], "Ritu Panchal": ["6+", "years in contracts &amp; business law", ["Contract law", "Business law", "Capital markets"], "/assets/images/team/ritu-panchal.png"], "Rajiv Rustgi": ["27+", "years of experience", ["M&amp;A", "Corporate restructuring", "Tax structuring"], "/assets/images/team/rajiv-rustgi.png"], "Mohd Zafar": ["9+", "years in corporate &amp; SEBI laws", ["SEBI &amp; listing", "Cross-border investment", "Insolvency (IBC)"], "/assets/images/team/mohd-zafar.png"], "Shubhra Gulati": ["7+", "years in indirect tax", ["GST", "Customs &amp; excise", "Tax litigation"], "/assets/images/team/shubhra-gulati.png"], "Niddhi": ["Law", "Contracts &amp; litigation", ["Contract drafting", "Real estate", "Civil &amp; criminal cases"], "/assets/images/team/niddhi.png"], "Vikas Gupta": ["SC", "Advocate, Supreme Court", ["Infrastructure contracts", "IPR", "Arbitration"], "/assets/images/team/vikas-gupta.png"], "Tanuj Goyal": ["7.5+", "years in taxation", ["Direct tax", "GST advisory", "Tax investigations"], "/assets/images/team/tanuj-goyal.png"], "Manu T.R": ["10+", "years as Advocate-on-Record", ["Supreme Court", "Arbitration", "Real estate"], "/assets/images/team/manu-tr.png"], "Gagan Deep Mehta": ["22+", "years in litigation &amp; transactions", ["Litigation", "Contracts", "Cross-border legal services"], "/assets/images/team/gagan-deep-mehta.png"], "Shruti Singh": ["4.5+", "years in corporate legal", ["Secretarial", "ROC &amp; MCA", "Compliance audit"], "/assets/images/team/shruti-singh.png"], "Rakesh Jain": ["30+", "years of international experience", ["International taxation", "CFO services", "Audit"], "/assets/images/team/rakesh-jain.png"], "Ankur Dinesh Garg": ["20+", "years in technology &amp; AI", ["Artificial intelligence", "Digital platforms", "Analytics"], "/assets/images/team/ankur-dinesh-garg.png"]};
var RITU_ART='<svg class="th-cut" viewBox="0 -4 983 804" role="img" aria-label="Ritu Panchal at a laptop in the office"><defs><clipPath id="th-clip"><path d="M270 250H713A270 275 0 0 1 713 800H270A270 275 0 0 1 270 250Z"/><path d="M272 345C270 300 290 265 299 215C305 165 318 130 334 95C352 55 385 20 425 8C455 -1 485 0 515 7C560 18 598 45 624 85C648 122 662 165 672 205C682 245 700 300 728 345Z"/></clipPath></defs><image href="/assets/images/ritu-panchal.png" width="983" height="800" clip-path="url(#th-clip)"/></svg>';
/* Personal profile links go here. Until then each icon opens the firm page (or x.com). */
var SOCIAL_LINKS={ /* 'Ritu Panchal':{linkedin:'https://...',instagram:'https://...',twitter:'https://...'} */ };
var SOCIALS=[
 ['linkedin','LinkedIn','https://www.linkedin.com/company/juris-consultants-private-limited/','<path d="M5 9.5V19M5 5.5v.01M10 19V9.5M10 13.5c0-2.3 1.6-4 3.8-4S18 11 18 13.5V19"/>'],
 ['instagram','Instagram','https://www.instagram.com/jurisconsultants/','<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.01"/>'],
 ['twitter','X (Twitter)','https://x.com/','<path d="M4 4l12 16h4L8 4zM4 20l6.8-7M20 4l-6.8 7"/>']
];
function person(t,i){
  var p=PROFILE[t[0]]||['','',[],''], flip=i%2===1, ini=initials(t[0]);
  var own=SOCIAL_LINKS[t[0]]||{};
  var icons=SOCIALS.map(function(s,k){return '<a class="th-ico soc i'+(k+1)+'" href="'+(own[s[0]]||s[2])+'" target="_blank" rel="noopener" aria-label="'+t[0]+' on '+s[1]+'" data-tip="'+s[1]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+s[3]+'</svg></a>';}).join('');
  var cut=false;
  var photo=p[3]?'<div class="media"><img src="'+p[3]+'" alt="'+t[0]+'" loading="lazy"></div>':'<div class="media noimg" data-mark="'+ini+'" aria-hidden="true"></div>';
  return '<article class="pr'+(flip?' flip':'')+'">'+
    '<div class="th-visual pr-vis'+(cut?' cut':'')+'" data-reveal><i class="th-ring r1"></i><i class="th-ring r2"></i>'+(cut?RITU_ART:'<div class="th-photo'+(p[3]?' ring-ph':'')+'">'+photo+'</div>')+icons+
      '<div class="th-badge"><b>'+p[0]+'</b><span>'+p[1]+'</span></div></div>'+
    '<div class="pr-info">'+
      '<div class="pr-item" data-reveal><h3>'+t[0]+'</h3><span class="pr-role">'+t[1]+'</span></div>'+
      '<div class="th-card pr-item" data-reveal style="--d:.15s"><h4>Focus areas</h4><ul>'+p[2].map(function(c){return '<li>'+c+'</li>';}).join('')+'</ul></div>'+
      '<details class="th-tag pr-item pr-more" data-reveal style="--d:.3s"><summary><span class="pv">'+t[2]+'</span></summary>'+(t[4]?'<p>'+t[4]+'</p>':'')+'</details>'+
    '</div></article>';
}

V.team = function(){
  var leads=TEAM.filter(function(t){return t[3];}), rest=TEAM.filter(function(t){return !t[3];});
  var head=function(eye,title){return '<span class="eyebrow" data-reveal>'+eye+'</span><h2 class="split" data-split style="margin:16px 0 20px">'+split(title)+'</h2>';};
  return teamHero()+
  '<section class="section pr-sec"><div class="container">'+head('Leadership','Our <em>leadership</em>')+
    '<div class="pr-grid">'+leads.map(person).join('')+'</div>'+
    '<div class="line-draw" data-reveal style="margin:var(--sec) 0"></div>'+head('Professionals','The wider <em>team</em>')+
    '<div class="pr-grid">'+rest.map(function(t,i){return person(t,i+leads.length);}).join('')+'</div>'+
  '</div></section>';
};

/* Blog placeholder: the publishing service will fill #blog-feed later */
function comingSoon(){return '<div id="blog-feed" class="soon" data-reveal><b>Coming <em>soon</em></b><p>Our articles and insights will appear here.</p></div>';}

V.insights = function(){
  return pageHero('Insights','Notes from <em>the practice.</em>','Guides on company compliance, GST and income tax, FEMA, cross-border tax and setting up a business in India, written by our lawyers and chartered accountants.',IMG.books,[['Insights']])+
  '<section class="section"><div class="container">'+comingSoon()+'</div></section>';
};

V.contact = function(q){
  var pre=(q&&q.area)||'';
  var svg=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';};
  /* chat bubbles around the phone: class, link, extra attributes, icon, label, detail */
  var bubbles=[
    ['b1','tel:+911141555096','','<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>','Call us','+91 11 4155 5096'],
    ['b2','#/contact',' data-chat','<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>','Live chat','Talk to our team now'],
    ['b3','mailto:contact@jurisconsultants.in','','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/>','Email','contact@jurisconsultants.in'],
    ['b4','https://wa.me/917678541283',' target="_blank" rel="noopener"','<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1a5 5 0 0 1-3-3l1-1-1-2z"/>','WhatsApp','+91 76785 41283']
  ];
  return '<div class="ct"><section class="ct-top"><img class="ct-bgph" src="'+U('1497366811353-6870744d04b2',1800)+'" alt="" aria-hidden="true"><div class="container ct-grid">'+
    '<div class="ct-title" data-reveal><span class="eyebrow">Get in touch</span><h1 class="split" data-split>'+split('Contact <em>us</em>')+'</h1>'+
      '<p class="ct-tag">Need help? We are here for you 24/7.</p><p>Call, chat, email or WhatsApp us, or send the form and our team in New Delhi will get back to you.</p></div>'+
    '<div class="ct-stage" data-reveal="scale">'+
      '<span class="ct-ring" style="width:440px;height:440px;left:50%;top:80px;margin-left:-220px"></span><span class="ct-ring" style="width:320px;height:320px;left:50%;top:140px;margin-left:-160px"></span>'+
      '<div class="ct-phone rp" aria-hidden="true"><span class="rp-btn l1"></span><span class="rp-btn l2"></span><span class="rp-btn l3"></span><span class="rp-btn r1"></span><div class="ct-screen rp-screen"><span class="rp-island"></span><div class="rp-status"><b>9:41</b><span><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor"/><rect x="2.5" y="2.5" width="15" height="7" rx="1.5"/><rect x="23.5" y="4" width="2" height="4" rx="1"/></svg></span></div><div class="rp-head"><img src="'+U('1573497019940-1c28c88b4f3e',160)+'" alt=""><div><b>Juris Consultants</b><small><i></i>Online</small></div><img class="rp-logo" src="/assets/logos/jc-mark.svg" alt=""></div><div class="rp-msgs"><p class="in">Hello! How can we help you today?</p><p class="out">We are entering India and need a subsidiary set up.</p><p class="in">Happy to help. Share a few details and our team will call you back.</p><p class="in typing"><i></i><i></i><i></i></p></div><div class="rp-input"><span>Type a message…</span><em></em></div></div><span class="rp-glare"></span></div>'+
      bubbles.map(function(b){return '<a class="ct-b '+b[0]+'" href="'+b[1]+'"'+b[2]+'><span class="ic">'+svg(b[3])+'</span><span><b>'+b[4]+'</b><small>'+b[5]+'</small></span><span class="go">'+svg('<path d="M5 12h14M13 6l6 6-6 6"/>')+'</span></a>';}).join('')+
    '</div>'+
    '<form class="cform ct-form" id="cform" data-reveal="scale" novalidate>'+
      '<div class="ct-fph"><img src="'+U('1517245386807-bb43f82c33c4',900)+'" alt="Two colleagues discussing a matter over a laptop" decoding="async"><span>We read every enquiry</span></div><div class="ct-fh"><span class="eyebrow">Enquiry form</span><h2>Tell us about your matter</h2></div>'+
      '<div class="field full"><label for="f-name">Full name</label><input id="f-name" name="name" autocomplete="name" required></div>'+
      '<div class="field"><label for="f-mail">Email</label><input id="f-mail" type="email" name="email" autocomplete="email" required></div>'+
      '<div class="field"><label for="f-ph">Phone</label><input id="f-ph" type="tel" name="phone" autocomplete="tel"></div>'+
      '<div class="field full"><label for="f-area">Service</label><select id="f-area" name="area"><option value="">Not sure yet</option>'+SVC_GROUPS.map(function(g){return '<optgroup label="'+g.t+'">'+g.list.map(function(k){return '<option value="'+k+'"'+(k===pre?' selected':'')+'>'+svcBy(k).title+'</option>';}).join('')+'</optgroup>';}).join('')+'</select></div>'+
      '<div class="field full"><label for="f-msg">Message</label><textarea id="f-msg" name="message" placeholder="A short description is enough. Please do not attach confidential documents.">'+(q&&q.from==='guide'&&GD.need?gdEsc(gdText()):'')+'</textarea></div>'+
      '<label class="consent"><input type="checkbox" required> I understand that contacting the firm through this form does not create a lawyer–client relationship.</label>'+
      '<div class="ct-act"><label class="ct-up"><input type="file" name="file" hidden>'+svg('<path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6 1.5A3.8 3.8 0 0 1 17.5 18"/><path d="M12 12v8M9 15l3-3 3 3"/>')+'<span>Upload file</span></label>'+
      '<button class="btn btn-gold" type="submit">Send message '+ARROW+'</button></div>'+
    '</form>'+
  '</div></section>'+
  '<section class="ct-base"><div class="container ct-base-grid">'+
    '<div class="ct-info ct-cards">'+
      '<div class="cb-card"><span class="cb-ic">'+svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')+'</span><div><h4>Our address</h4><p>E-92, 1st Floor, South Extension Part-1, New Delhi, India</p><a class="cb-link" href="https://maps.google.com/?q=E-92+South+Extension+Part+1+New+Delhi" target="_blank" rel="noopener">Get directions &rarr;</a></div></div>'+
      '<div class="cb-card"><span class="cb-ic">'+svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')+'</span><div><h4>Our contacts</h4><p><a href="mailto:contact@jurisconsultants.in">contact@jurisconsultants.in</a><a href="tel:+911141555096">+91 11 4155 5096</a><a href="tel:+919999630777">+91 99996 30777</a></p></div></div>'+
      '<div class="cb-card"><span class="cb-ic">'+svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>')+'</span><div><h4>Follow us</h4><div class="ct-soc cb-soc">'+SOCIALS.map(function(s){return '<a href="'+s[2]+'" target="_blank" rel="noopener" aria-label="'+s[1]+'" class="s-'+s[1].toLowerCase().replace(/[^a-z]/g,'')+'">'+svg(s[3])+'</a>';}).join('')+'</div></div></div>'+
    '</div>'+
  '</div></section></div>'+
  '<section class="section" style="background:var(--ivory)"><div class="container"><span class="eyebrow" data-reveal>Offices</span><h2 class="split" data-split style="margin:16px 0 46px">'+split('Visit <em>us</em>')+'</h2>'+officeRow()+'</div></section>';
};

V.policy = function(kind){
  var t = kind==='privacy'?'Privacy policy':'Cancellation &amp; refund policy';
  return pageHero('Legal',t,'How Juris Consultants handles '+(kind==='privacy'?'the information you share with us.':'cancellations and refunds of professional fees.'),IMG.signing,[[t]])+
  '<section class="section"><div class="container prose">'+
  '<div class="note">Mockup note: replace this outline with the firm’s approved policy text.</div>'+
  (kind==='privacy'?
   '<h2>Information we collect</h2><p>Details you share through enquiries, calls or email, such as your name, contact details and a description of your matter.</p><h2>How we use it</h2><p>To respond to enquiries, carry out engagements and meet our professional and legal obligations.</p><h2>Confidentiality</h2><p>Client information is handled in line with professional duties of confidentiality.</p><h2>Contact</h2><p>Questions about this policy: <a href="mailto:contact@jurisconsultants.in">contact@jurisconsultants.in</a>.</p>'
   :'<h2>Engagement terms</h2><p>Fees, scope and timelines are set out in each engagement letter.</p><h2>Cancellation</h2><p>Describe how a client may cancel an engagement and how work completed to date is billed.</p><h2>Refunds</h2><p>Describe when and how refunds of advance fees are made, and the timeline for processing.</p><h2>Contact</h2><p><a href="mailto:contact@jurisconsultants.in">contact@jurisconsultants.in</a></p>')+
  '</div></section>';
};

V.notfound = function(){
  return '<section class="phero" style="min-height:80vh"><div class="container"><span class="eyebrow">404</span><h1>This page is <em>not on file.</em></h1><p class="lead">The page you are looking for may have moved.</p><a class="btn btn-gold" href="#/">Back to home '+ARROW+'</a></div></section>';
};

/* ================= ROUTER ================= */
var META = {
  home:['Corporate Law, Tax & IPR Firm in New Delhi | Juris Consultants','Corporate law firm in New Delhi for company law, M&A, litigation, GST, income tax, IPR and start-ups, advising Indian businesses and US companies in India.',''],
  about:['About Juris Consultants | Lawyers, Company Secretaries & CAs','New Delhi corporate law and tax firm of advocates, company secretaries and chartered accountants, with offices in India, Singapore, the US and Ireland.','about/'],
  svclist:['Legal, Tax & Compliance Services in India | Juris Consultants','31 legal, tax and compliance services in India: company registration, GST, income tax, trademarks, contracts, M&A, litigation, insolvency and NBFC.','services/'],
  guide:['Your Guide: Find the Right Legal & Tax Service | Juris Consultants','Answer a few questions on your sector, team and need, and get an ordered plan of the legal, tax and compliance services your business in India needs.','guide/'],
  events:['Events & Life at Juris Consultants | Photos & Videos','Photos and videos of working days, festivals, celebrations and team outings at Juris Consultants, a corporate law and tax firm in New Delhi.','events/'],
  team:['Our Team | Lawyers, Company Secretaries & CAs | Juris Consultants','Meet the Juris Consultants team of corporate lawyers, company secretaries and chartered accountants in New Delhi, advising Indian, NRI and US clients.','team/'],
  insights:['Insights on Compliance, GST & Cross-Border Tax | Juris Consultants','Guides on company compliance, GST, income tax, FEMA and international tax, and on setting up a business in India for foreign and US companies.','insights/'],
  contact:['Contact Juris Consultants | New Delhi, Pune, Singapore, USA, Dublin','Speak to a senior counsel. Call +91-11-4155 5096 or email contact@jurisconsultants.in. Offices in New Delhi, Noida, Pune, Singapore, Houston, New York and Dublin.','contact/'],
  glossary:['Legal & Tax Glossary: FEMA, NCLT, GST, TDS | Juris Consultants','Plain-English definitions of FEMA, NCLT, SAT, ROC, TDS, GST, ESOP, SHA, SPA, DTAA and other legal and tax terms used in Indian business.','glossary/'],
  'india-entry':['India Market Entry for Foreign Companies | Juris Consultants','India market entry for foreign and US companies: selling, exporting or an offshore centre, with entity set-up, FDI approvals and ongoing compliance.','india-entry/'],
  reviews:['Client Reviews & Testimonials | Juris Consultants','Client reviews and testimonials for Juris Consultants, a New Delhi corporate law, tax and compliance firm advising Indian businesses, NRIs and US companies.','reviews/'],
  faq:['Frequently Asked Questions | Juris Consultants','Answers on company registration, ROC filings, GST, income tax, trademarks, FDI and insolvency in India, from the lawyers and CAs at Juris Consultants.','faq/'],
  privacy:['Privacy Policy | Juris Consultants','How Juris Consultants Private Limited collects, uses, stores and protects personal data shared through this website, enquiries and client engagements.','privacy-policy/'],
  refund:['Cancellation & Refund Policy | Juris Consultants','Cancellation and refund terms for consultations and professional engagements with Juris Consultants Private Limited, New Delhi.','cancellation-policy/']
};
var META_KW={"home": "corporate law firm in New Delhi, best corporate law firm in Delhi, top law firms in India, corporate lawyers in Delhi, company law firm India, law firm near me, legal and tax consultants in Delhi, company secretary services Delhi, chartered accountant firm Delhi, GST consultant in Delhi, income tax consultant Delhi, trademark registration in India, company registration in India, M&A lawyers India, startup lawyers in India, FEMA and FDI advisory, legal services for US companies in India, India entry for foreign companies, NCLT lawyers Delhi, insolvency lawyers India, which is the best law firm for startups in India, how to register a company in India, who can help a US company set up in India, corporate law and tax firm with CA and CS, Juris Consultants, Juris Consultants New Delhi", "about": "about Juris Consultants, Juris Consultants Private Limited, corporate law firm New Delhi, law firm with lawyers CA and CS, company secretaries in Delhi, chartered accountants in Delhi, full service law firm India, law firm history and values, trusted legal advisors India, corporate lawyers for startups and MNCs, who are Juris Consultants, law firm offices in India Singapore USA Ireland", "svclist": "legal services India, business legal services Delhi, GST registration, GST return filing, income tax return filing, TDS return filing, tax planning services, corporate tax filing, international taxation consultant, trademark registration, copyright registration, patent filing India, design registration, company registration online, startup incorporation India, founders agreement, startup compliance checklist, investor funding legal advisor, legal documentation for startups, affordable legal services for small business, online legal and tax services India", "team": "Juris Consultants team, corporate lawyers in Delhi, company secretaries Delhi, chartered accountants Delhi, experienced advocates New Delhi, best corporate lawyers in Delhi, tax experts India, legal team for startups, partners and associates, who leads Juris Consultants", "insights": "legal insights India, GST guides, company compliance guide, ROC filing deadlines, income tax updates India, FEMA guide, cross-border tax India, India business setup guide, startup legal checklist, compliance calendar India, Income-tax Act 2025 changes, legal blog India", "contact": "contact Juris Consultants, law firm New Delhi contact, book a legal consultation, free legal consultation Delhi, corporate lawyer near me, tax consultant near me, law firm in Pune, law firm in Singapore, Indian law firm in Houston, Indian law firm in New York, Indian law firm in Dublin, Juris Consultants phone number, Juris Consultants address", "glossary": "legal glossary, tax glossary India, legal terms explained, FEMA meaning, NCLT meaning, ROC meaning, GST terms, TDS meaning, ESOP meaning, DTAA meaning, what is a board resolution, what is due diligence, company law terms India", "india-entry": "India market entry, how to set up a business in India, foreign company in India, FDI in India, wholly owned subsidiary in India, liaison office in India, branch office in India, US company expanding to India, India entry strategy, FEMA compliance for foreign companies, transfer pricing India, how can a foreign company start business in India, cost of setting up a company in India, India subsidiary registration", "reviews": "Juris Consultants reviews, client testimonials, law firm reviews New Delhi, best rated law firm Delhi, corporate lawyer reviews, is Juris Consultants good, Juris Consultants feedback", "faq": "legal FAQ India, company registration FAQ, ROC filing FAQ, GST FAQ, income tax FAQ, trademark FAQ, FDI FAQ, insolvency FAQ India, how long does company registration take in India, how much does trademark registration cost, do I need a lawyer or a CA, what documents are needed for GST registration", "privacy": "privacy policy, Juris Consultants privacy policy, data protection policy, DPDP Act privacy notice", "refund": "cancellation policy, refund policy, Juris Consultants refund policy, consultation cancellation"};
function kwx(t,a){t=(t||'').replace(/&amp;/g,'&').toLowerCase();var o=(a||[]).slice();
  if(t)o=o.concat([t+' in Delhi',t+' in New Delhi',t+' in India','best '+t+' firm in Delhi',t+' consultant near me','top '+t+' services India','online '+t+' services',t+' for startups',t+' for foreign companies in India',t+' for NRIs',t+' fees in India',t+' process and documents',t+' checklist','how to choose a '+t+' consultant','what is '+t,'who provides '+t+' in Delhi',t+' lawyer and CA','Juris Consultants '+t]);
  var seen={};return o.filter(function(k){k=(k||'').trim();var l=k.toLowerCase();if(!k||seen[l])return false;seen[l]=1;return true;}).slice(0,32).join(', ');}

function setMeta(title,desc,path,kw){
  var url='https://jurisconsultants.in/'+path;
  document.title=title;
  function up(a,k,v){var e=document.querySelector('meta['+a+'="'+k+'"]');if(!e){e=document.createElement('meta');e.setAttribute(a,k);document.head.appendChild(e);}e.setAttribute('content',v);}
  up('name','description',desc); up('name','keywords',kw||'');
  var c=document.querySelector('link[rel="canonical"]'); if(c) c.setAttribute('href',url);
  up('property','og:title',title); up('property','og:description',desc); up('property','og:url',url);
  up('name','twitter:title',title); up('name','twitter:description',desc);
}
function parse(){
  var h=loc().slice(1); var q={};
  var parts=h.split('?'); if(parts[1]) parts[1].split('&').forEach(function(kv){kv=kv.split('=');q[kv[0]]=decodeURIComponent(kv[1]||'');});
  var seg=parts[0].replace(/^\/+|\/+$/g,'').split('/');
  return {seg:seg,q:q};
}
function view(){
  setSchema(null);
  var r=parse(), s=r.seg[0]||'home', html, nav=s, label='';
  if(s==='privacy-policy')s='privacy'; else if(s==='cancellation-policy')s='refund'; else if(s==='about-us')s='about'; else if(s==='contact-us')s='contact';
  var key=(s==='services'||s==='practice-areas')&&r.seg[1]?fromPub(r.seg[1])||(svcBy(r.seg[1])?r.seg[1]:null):null;
  if(s==='home'){html=V.home();setMeta.apply(null,META.home.concat([META_KW.home]));label='Home';}
  /* old /practice-areas/ addresses and long slugs move to the merged Services section */
  else if(s==='practice-areas'&&!r.seg[1]){navTo('#/services',1);return null;}
  else if(key&&(s==='practice-areas'||pubSlug(key)!==r.seg[1])){navTo(hrefOf(key),1);return null;}
  else if(s==='services'&&!r.seg[1]){html=V.svclist();setMeta.apply(null,META.svclist.concat([META_KW.svclist]));label='Services';}
  else if(key){var sv=area(key), sb=sv?null:sub(key);nav='services';
    html=sv?V.service(key):V.sub(key);
    if(sv){setMeta(sv.mt,sv.md,pathOf(sv.slug),kwx(sv.title,[sv.kw,sv.title.replace(/&amp;/g,'&')+' India'].concat(sv.also||[])));label=sv.title;}
    else if(sb){setMeta(sb.mt.indexOf('Juris')>-1?sb.mt:sb.mt+' | Juris Consultants',sb.md,pathOf(sb.slug),kwx(sb.title,[sb.kw].concat(sb.also||[])));label=sb.title;}}
  else if(s==='disclaimer'){showDisc();return null;}
  else if(META[s]&&(V[s]||s==='privacy'||s==='refund')){html=s==='contact'||s==='guide'?V[s](r.q):(s==='privacy'||s==='refund')?V.policy(s):V[s]();setMeta.apply(null,META[s].concat([META_KW[s]]));if(!document.getElementById('ld-dyn')){var nm={about:'About',contact:'Contact',team:'Team',insights:'Insights',privacy:'Privacy Policy',refund:'Cancellation & Refund Policy'}[s];if(nm){var ld=[bcLD([['Home',SITE+'/'],[nm,SITE+'/'+META[s][2]]])];if(s==='team')ld.push({'@type':'ItemList','name':'Juris Consultants team','itemListElement':TEAM.map(function(t,i){var ph=PROFILE[t[0]]&&PROFILE[t[0]][3];return {'@type':'ListItem','position':i+1,'item':{'@type':'Person','name':t[0],'jobTitle':t[1],'worksFor':{'@id':SITE+'/#organization'},'image':ph?SITE+'/'+ph:undefined}};})});setSchema(ld);}}label=META[s][0].split('|')[0].trim();}
  else {html=V.notfound();setMeta('Page not found | Juris Consultants','Page not found.','');label='Not found';}
  return {html:html,nav:nav,label:label};
}

var app=document.getElementById('app'), veil=document.getElementById('veil'), first=true, busy=false;
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function render(){
  var v=view(); if(!v) return;
  var go=function(){
    app.innerHTML=v.html; window.__v=v; pathLinks(document);
    document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',a.getAttribute('data-nav')===v.nav);});
    document.body.classList.remove('nav-open'); document.getElementById('burger').setAttribute('aria-expanded','false');
    window.scrollTo(0,0);
    setup();
  };
  if(first||reduce){first=false;go();return;}
  if(busy) {go();return;}
  busy=true;
  document.getElementById('veil-label').textContent=v.label;
  veil.classList.remove('leave'); veil.classList.add('cover');
  setTimeout(function(){go();veil.classList.add('leave');veil.classList.remove('cover');
    setTimeout(function(){veil.classList.remove('leave');busy=false;},480);},400);
}
window.addEventListener('hashchange',render);

/* ================= BEHAVIOURS ================= */
var io;
var stories=[], hs=[], fills=[], pars=[], stepsEls=[], chapSecs=[];
function setup(){
  // header theme: dark hero pages
  var header=document.getElementById('header');
  header.classList.toggle('on-dark',!!app.querySelector('.phero,.svc-hero'));
  initGateway(app.querySelector('.gate'));
  // split reveal & reveal
  if(io) io.disconnect();
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.hasAttribute('data-counter-wrap'))count(e.target);}});},{threshold:.14,rootMargin:'0px 0px -6% 0px'});
  app.querySelectorAll('[data-reveal],[data-split],.line-draw').forEach(function(el){io.observe(el);});
  document.querySelectorAll('[data-giant]').forEach(function(el){io.observe(el);});
  // counters
  app.querySelectorAll('[data-counter]').forEach(function(el){
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(el);o.disconnect();}});},{threshold:.6});o.observe(el);
  });
  // fill text: wrap words
  fills=[].slice.call(app.querySelectorAll('[data-fill]'));
  fills.forEach(function(p){
    if(p.dataset.ready) return; p.dataset.ready=1;
    if(window.JC_LANG){p._w=[];return;}
    var out='';
    p.childNodes.forEach(function(n){
      var gold=n.nodeType===1&&n.classList.contains('g');
      var t=n.textContent; t.split(/(\s+)/).forEach(function(w){ if(!w.trim()){out+=w;return;} out+='<span class="wd'+(gold?' g':'')+'">'+w+'</span>'; });
    });
    p.innerHTML=out; p._w=[].slice.call(p.querySelectorAll('.wd'));
  });
  stories=[].slice.call(app.querySelectorAll('[data-story]'));
  stories.forEach(function(s){var p=s.querySelector('[data-ribbon]'); if(p){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p._L=L;s._rib=p;}});
  hs=[].slice.call(app.querySelectorAll('[data-hscroll]'));
  sizeH();
  stories.forEach(playStory);
  app.querySelectorAll('.htrack').forEach(initRing);
  // round arrows beside "Thirteen practices": turn the 3D ring, or scroll the card row on small screens
  app.querySelectorAll('[data-ring-go]').forEach(function(b){b.addEventListener('click',function(){
    var tr=app.querySelector('.htrack'), d=+b.getAttribute('data-ring-go'); if(!tr) return;
    if(tr._step&&tr.classList.contains('ring')) tr._step(d);
    else{var c=tr.querySelector('.pcard');tr.scrollBy({left:d*((c?c.offsetWidth:320)+26),behavior:reduce?'auto':'smooth'});}
  });});
  app.querySelectorAll('.om').forEach(initOfficeMap);
  app.querySelectorAll('.offices').forEach(initOffices);
  pars=[].slice.call(app.querySelectorAll('[data-parallax], .svc-hero .media img'));
  app.querySelectorAll('[data-flow]').forEach(initFlow);
  stepsEls=[].slice.call(app.querySelectorAll('[data-steps]'));
  chapSecs=[].slice.call(app.querySelectorAll('[data-chapters]'));
  // tilt
  if(window.matchMedia('(pointer:fine)').matches&&!reduce){
    app.querySelectorAll('.tilt').forEach(function(c){
      c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateX('+(-y*5)+'deg) rotateY('+(x*6)+'deg) translateY(-4px)';});
      c.addEventListener('pointerleave',function(){c.style.transform='';});
    });
  }
  // form
  var f=document.getElementById('cform');
  if(f) f.addEventListener('submit',function(e){e.preventDefault();
    if(!f.checkValidity()){toast('Please add your name, a valid email and tick the acknowledgement.');f.reportValidity&&f.reportValidity();return;}
    toast('Thank you. This is a mockup, so nothing was sent.');f.reset();var u=f.querySelector('.ct-up span');if(u)u.textContent='Upload file';});
  var up=app.querySelector('.ct-up input');
  if(up) up.addEventListener('change',function(){up.parentNode.querySelector('span').textContent=up.files.length?up.files[0].name:'Upload file';});
  // demo forms (India Entry enquiry, review form): nothing is sent from this mockup
  app.querySelectorAll('form[data-demo]').forEach(function(df){df.addEventListener('submit',function(e){e.preventDefault();
    if(!df.checkValidity()){toast('Please fill in the required fields.');df.reportValidity&&df.reportValidity();return;}
    toast('Thank you. This is a mockup, so nothing was sent.');df.reset();});});
  // India Entry: "#/india-entry?to=sell" and path cards scroll to their section
  function jumpTo(id){var t=document.getElementById(id);if(t)setTimeout(function(){t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});},reduce?0:350);}
  app.querySelectorAll('[data-to]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();jumpTo(a.getAttribute('data-to'));});});
  var toQ=(loc().split('?')[1]||'').match(/(?:^|&)to=([\w-]+)/); if(toQ) jumpTo(toQ[1]);
  // hero dial: hover shows the situation in the hub; click opens the guide at that situation
  var hq=app.querySelector('.hq');
  if(hq){
    var hub=hq.querySelector('.hq-hub'), hk=hub.querySelector('small'), hb=hub.querySelector('b');
    var mark=function(i){hq.querySelectorAll('[data-hq]').forEach(function(b){b.classList.toggle('on',i!==null&&b.getAttribute('data-hq')===String(i));});
      if(i===null){hk.textContent='Chapter I';hb.textContent='What is on your desk?';}else{hk.textContent='Option '+(+i+1);hb.textContent=HQ_SIT[i][1];}
      hub.classList.remove('swap');void hub.offsetWidth;hub.classList.add('swap');};
    hq.addEventListener('mouseover',function(e){var b=e.target.closest('[data-hq]');if(b&&b.getAttribute('data-hq')!=='')mark(b.getAttribute('data-hq'));});
    hq.addEventListener('mouseleave',function(){mark(null);});
    hq.addEventListener('focusin',function(e){var b=e.target.closest('[data-hq]');if(b&&b.getAttribute('data-hq')!=='')mark(b.getAttribute('data-hq'));});
    (hq.closest('.quest-sec')||hq).addEventListener('click',function(e){var b=e.target.closest('[data-hq]');if(!b)return;var v=b.getAttribute('data-hq');
      if(window.JCQuest)window.JCQuest.open(v===''?null:+v);});
  }
  // desk dial: as the section scrolls in, the six objects fly in from the screen edges and assemble on the desk
  window._asm=null;
  var qsec=app.querySelector('.quest-sec');
  if(qsec&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    qsec.classList.add('asm');
    var qdesk=qsec.querySelector('.hq-desk'), qits=[].slice.call(qsec.querySelectorAll('.hq-item'));
    var cl=function(v){return v<0?0:v>1?1:v;}, eo=function(t){return 1-Math.pow(1-t,3);};
    window._asm=function(){
      var r=qdesk.getBoundingClientRect(), vw=innerWidth, vh=innerHeight;
      var endTop=vh*.56-r.height/2, p=cl((vh-r.top)/(vh-endTop));
      qsec.style.setProperty('--asm-hub',eo(cl((p-.55)/.45)).toFixed(3));
      var cx=r.left+r.width/2, cy=r.top+r.height/2, m=r.width*.2;
      qits.forEach(function(el,i){
        var fx=r.left+r.width*parseFloat(el.style.left)/100, fy=r.top+r.height*parseFloat(el.style.top)/100;
        var ux=fx-cx, uy=fy-cy, L=Math.sqrt(ux*ux+uy*uy)||1; ux/=L; uy/=L;
        var t=Infinity;
        if(ux>1e-3) t=Math.min(t,(vw+m-fx)/ux); if(ux<-1e-3) t=Math.min(t,(-m-fx)/ux);
        if(uy>1e-3) t=Math.min(t,(vh+m-fy)/uy); if(uy<-1e-3) t=Math.min(t,(-m-fy)/uy);
        if(!isFinite(t)||t<0) t=0;
        var e=eo(cl((p-i*.07)/.65)), k=1-e;
        el.style.transform=k>.001?'translate('+(ux*t*k).toFixed(1)+'px,'+(uy*t*k).toFixed(1)+'px) rotate('+((i%2?-1:1)*38*k).toFixed(1)+'deg) scale('+(1+.35*k).toFixed(3)+')':'';
        el.style.opacity=cl(e*2.5).toFixed(3);
      });
    };
    window._asm();
  }
  if(!window._asmBound){window._asmBound=1;var asmRaf=0,asmGo=function(){if(!asmRaf)asmRaf=requestAnimationFrame(function(){asmRaf=0;if(window._asm)window._asm();});};
    addEventListener('scroll',asmGo,{passive:true});addEventListener('resize',asmGo);}
  var lc=app.querySelector('[data-chat]');
  if(lc) lc.addEventListener('click',function(e){e.preventDefault();toast('Live chat is not connected yet. Please message us on WhatsApp meanwhile.');});
  initServices(); initEvents();
  tick(); onScroll();
}
/* "How we work": the line fills step by step each time the section comes into view */
function initFlow(ol){
  var li=[].slice.call(ol.children), w=[].slice.call(ol.closest('section').querySelectorAll('figcaption b i')), tm=0;
  function set(i){[li,w].forEach(function(l){l.forEach(function(x,j){x.classList.toggle('on',j<=i);x.classList.toggle('now',j===i&&!reduce);x.classList.toggle('run',j<i||(j===i&&!reduce));});});}
  function play(i){set(i);if(i<li.length-1)tm=setTimeout(function(){play(i+1);},1450);else tm=setTimeout(function(){li.concat(w).forEach(function(x){x.classList.remove('now');});},1200);}
  if(reduce||!('IntersectionObserver' in window)){set(li.length-1);return;}
  new IntersectionObserver(function(es){es.forEach(function(e){clearTimeout(tm);if(e.isIntersecting)play(0);else li.concat(w).forEach(function(x){x.classList.remove('on','now','run');});});},{threshold:.3}).observe(ol);
}
function count(el){
  var to=+el.getAttribute('data-counter'),t0=null,d=1600;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/d);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
function sizeH(){
  hs.forEach(function(s){
    var track=s.querySelector('.htrack');
    if(window.innerWidth<=900){s.style.height='';return;}
    var extra=track.scrollWidth-window.innerWidth+window.innerWidth*.08;
    s._extra=Math.max(0,extra);
    s.style.height=(window.innerHeight+s._extra)+'px';
  });
}
function clamp(v){return Math.max(0,Math.min(1,v));}
var ticking=false, lastY=0;
/* split nav links into rolling letters */
if(window.JC_LANG) document.querySelector('.menu a[data-nav="about"]').textContent='About us'; /* "About" alone is left untranslated */
else document.querySelectorAll('.menu>li>a,.nav-link').forEach(function(a){
  var t=a.textContent; a.setAttribute('aria-label',t);
  a.innerHTML='<span class="roll" aria-hidden="true">'+t.split('').map(function(c,i){return '<i style="--i:'+i+'">'+c+'</i>';}).join('')+'</span>';
});
/* Menu: one Services dropdown with all six groups */
(function(){
  var ms=document.getElementById('mega'); if(!ms) return;
  var by={}; SVC_GROUPS.forEach(function(g){by[g.k]=g;});
  function col(ks){return '<div class="mg-col">'+ks.map(function(k){var g=by[k];return '<h5><a href="'+groupHref(g)+'">'+g.t+'</a></h5>'+g.list.map(function(s){return '<a href="'+hrefOf(s)+'">'+svcBy(s).title+'</a>';}).join('');}).join('')+'</div>';}
  ms.innerHTML=col(['setup','compliance','disputes'])+col(['tax'])+col(['deals'])+col(['ip'])+
    '<div class="all"><a href="#/guide">Not sure? Use the guide &rarr;</a><a href="#/services">View all '+ALL_SVC.length+' services &rarr;</a></div>';
  document.querySelectorAll('.menu li.has-mega').forEach(function(li){
    var m=li.querySelector('.mega'), t;
    function shut(){li.classList.remove('open');}
    li.addEventListener('mouseenter',function(){clearTimeout(t);document.querySelectorAll('.menu li.has-mega.open').forEach(function(o){if(o!==li)o.classList.remove('open');});li.classList.add('open');});
    li.addEventListener('mouseleave',function(){t=setTimeout(shut,180);});
    m.addEventListener('click',function(e){if(e.target.closest('a')){shut();if(document.activeElement)document.activeElement.blur();}});
    addEventListener('keydown',function(e){if(e.key==='Escape'){shut();if(li.contains(document.activeElement))document.activeElement.blur();}});
    addEventListener('hashchange',shut);
    li.querySelector('a').addEventListener('click',function(){shut();this.blur();});
  });
})();
function onScroll(){ if(!ticking){ticking=true;requestAnimationFrame(update);} }
/* "What we do": plays by itself once the section is on screen */
function drawStory(s){
    var n=+s.getAttribute('data-story');
    var p0=s._p0||0, INTRO=.36, p=p0;
    var fxOn=!reduce&&s.querySelector('.fcover');
    if(fxOn){
      var q=clamp(p0/INTRO); p=clamp((p0-INTRO)/(1-INTRO));
      var ez=function(x){return 1-Math.pow(1-clamp(x),3);};
      /* one step after another: file rises, opens, page lifts out, page flips, copy + checklist land */
      var qt=q, q=clamp((qt-.3)/.7);
      var up=ez(q/.18), fl=ez((q-.18)/.24), out=ez((q-.42)/.2), tn=ez((q-.62)/.2), lf=ez((q-.7)/.3);
      s.classList.add('fx');
      var cf=s.querySelector('.casefile');
      cf.style.opacity=String(up); cf.style.transform='translate3d(0,'+((1-up)*150)+'px,0) scale('+(.9+.1*up)+')';
      var cv=s.querySelector('.fcover');
      cv.style.transform='rotate(-4deg) rotateX('+(-178*fl)+'deg)';
      cv.style.opacity=q>.42?String(clamp(1-(q-.42)/.14)):'1';
      cv.style.pointerEvents='none'; cv.style.setProperty('--ct',fl<.5?'1':'0');
      var dc=s.querySelector('.doc');
      var base=5*(1-out)+(-17)*out, ty=base*(1-tn), sc=(.88+.12*out)*(1+.04*out*(1-tn));
      dc.style.transform='rotate(1.5deg) translateY('+ty+'%) scale('+sc+') rotateY('+(180*(1-tn))+'deg)';
      s.style.setProperty('--dc',String(clamp((tn-.5)/.4)));
      s.querySelectorAll('.checks li').forEach(function(li,k){var v=ez((q-.82-.045*k)/.1);li.style.opacity=String(v);li.style.transform='translate3d('+((1-v)*-16)+'px,0,0)';});
      var lc=s.querySelector('.story-grid>div:first-child');
      lc.style.opacity=String(lf); lc.style.transform='translate3d('+((1-lf)*34)+'vw,0,0)';
      var hd2=s.querySelector('.story-head'); if(hd2) hd2.style.opacity=String(ez((qt-.25)/.1));
      var big=s.querySelector('.story-big'), stg=s.querySelector('.story-stage'), eb=s.querySelector('.story-head .eyebrow');
      if(big&&stg&&eb){
        var sr=stg.getBoundingClientRect(), er=eb.getBoundingClientRect(), bf=parseFloat(getComputedStyle(big).fontSize)||130;
        var gw=Math.min(1240,innerWidth*.92), sx0=(innerWidth-gw)/2, sy0=sr.height*.5-bf*.55;
        var mv=ez((qt-.1)/.2), sk=(30/bf), scl=1+(sk-1)*mv;
        var ex=er.left-sr.left, ey=er.top-sr.top-8;
        var bx=sx0+(ex-sx0)*mv, by=sy0+(ey-sy0)*mv;
        var ap=ez(qt/.07);
        big.style.opacity=String(ap*(1-clamp((qt-.22)/.07)));
        big.style.transform='translate3d('+bx+'px,'+by+'px,0) scale('+scl+')';
      }
    } else if(s.classList.contains('fx')){ s.classList.remove('fx'); }
    var idx=Math.min(n-1,Math.floor(p*n*0.999));
    s.querySelectorAll('.chapter').forEach(function(c,i){c.classList.toggle('active',i===idx);c.classList.toggle('past',i<idx);});
    s.querySelectorAll('.story-rail b').forEach(function(b,i){b.style.transform='scaleX('+clamp(p*n-i)+')';});
    var now=s.querySelector('[data-count-now]'); if(now) now.textContent='0'+(idx+1);
    s.querySelectorAll('.checks li').forEach(function(li,i){li.classList.toggle('done',p*n>i+.55);});
    var pct=Math.round(clamp((p*n-.55)/(n-.55))*100);
    var bar=s.querySelector('.doc-bar b'); if(bar) bar.style.width=pct+'%';
    var pt=s.querySelector('[data-pct]'); if(pt) pt.textContent=pct+'%';
    var st=s.querySelector('.stamp'); if(st) st.classList.toggle('on',p>.9);
    if(s._rib) s._rib.style.strokeDashoffset=s._rib._L*(1-p);
}
function playStory(s){
  var n=+s.getAttribute('data-story'), INTRO=3.2, STEP=4, total=INTRO+n*STEP, t=reduce?INTRO+STEP*.9:.35, last=0, raf=0, on=false;
  function paint(){ s._p0=t<INTRO?.36*t/INTRO:.36+.64*(t-INTRO)/(total-INTRO); drawStory(s); }
  function frame(now){
    raf=0; if(!on||!s.isConnected||window.innerWidth<=900){last=0;return;}
    t=Math.min(total,t+(last?Math.min(.05,(now-last)/1000):0)); last=now; paint();
    if(t<total) raf=requestAnimationFrame(frame); else last=0;
  }
  function kick(){ if(!raf&&!reduce&&t<total) raf=requestAnimationFrame(frame); }
  s.querySelectorAll('.story-rail i').forEach(function(bar,i){bar.addEventListener('click',function(){t=INTRO+STEP*(i+(reduce?.9:.15));paint();kick();});});
  new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.intersectionRatio>=.15){on=true;kick();} else if(!e.isIntersecting) on=false;
  });},{threshold:[0,.15]}).observe(s);
  addEventListener('resize',function(){ if(s.isConnected&&window.innerWidth>900){paint();kick();} });
  if(window.innerWidth>900) paint();
}
/* Practice areas: cards turn on a 3D arc; the front one is spotlit */
function initRing(track){
  if(track.dataset.ring||reduce||window.innerWidth<=900) return; track.dataset.ring=1;
  var sec=track.closest('.htrack-sec'), group=track.querySelector('.hgroup'), cards=[].slice.call(group.children), N=cards.length, total=N-1;
  var off=0, wait=0, goal=null, hold=false, seen=false, start=0, last=0, raf=0, front=-1, down=null, moved=0;
  cards.forEach(function(c){c.classList.remove('tilt');c.setAttribute('draggable','false');});
  var ctl=document.createElement('div'); ctl.className='ring-ctl';
  ctl.innerHTML='<span></span>';
  track.after(ctl); track.classList.add('ring'); sec.classList.add('has-ring');
  var label=ctl.querySelector('span');
  function step(dir){wait=0;goal=Math.round(goal===null?off:goal)+dir;kick();}
  track._step=step; // driven by the round arrows beside the section title
  function draw(now){
    var k=Math.min(1,(now-start)/1500), spread=1-Math.pow(1-k,4), f=((Math.round(off)%N)+N)%N;
    cards.forEach(function(c,i){
      var d=((i-off)%N+N*1.5)%N-N/2, a=Math.abs(d), near=Math.max(0,1-a), lit=Math.max(0,Math.min(1,1.5-a));
      c.style.transform='translate3d('+(d*462*spread)+'px,'+((1-spread)*90)+'px,'+(-Math.min(a,4)*120-(1-near)*70)+'px) rotateY('+(Math.max(-3,Math.min(3,d))*-7*spread)+'deg)';
      c.style.opacity=String(Math.max(0,Math.min(1,3.6-a))*Math.min(1,k*3));
      c.style.filter=near>.999?'none':'saturate('+(.85+.15*near).toFixed(3)+') brightness('+(.9+.1*near).toFixed(3)+')';
      c.style.zIndex=String(100-Math.round(a*10));
      c.style.pointerEvents=a<2.6?'':'none';
    });
    if(f!==front){ if(cards[front]) cards[front].classList.remove('front'); front=f; cards[f].classList.add('front');
      label.innerHTML=f<total?'<b>'+(f<9?'0':'')+(f+1)+'</b> / '+total:'<b>?</b> ask us'; }
  }
  function frame(now){
    raf=0; if(!seen||!track.isConnected||window.innerWidth<=900){last=0;return;}
    if(!start) start=now;
    var dt=last?Math.min(.05,(now-last)/1000):0; last=now;
    if(goal!==null){off+=(goal-off)*Math.min(1,dt*5); if(Math.abs(goal-off)<.003){off=goal;goal=null;}}
    else if(!hold&&!down&&now-start>1500){wait+=dt; if(wait>2.4){wait=0;goal=Math.round(off)+1;}}
    draw(now); raf=requestAnimationFrame(frame);
  }
  function kick(){ if(!raf) raf=requestAnimationFrame(frame); }
  group.addEventListener('mouseover',function(){hold=true;}); group.addEventListener('mouseout',function(){hold=false;});
  cards.forEach(function(c,i){c.addEventListener('focusin',function(){hold=true;var d=((i-off)%N+N*1.5)%N-N/2;goal=off+d;kick();});c.addEventListener('focusout',function(){hold=false;});});
  track.addEventListener('dragstart',function(e){e.preventDefault();});
  track.addEventListener('pointerdown',function(e){down={x:e.clientX,off:off};moved=0;goal=null;track.classList.add('drag');});
  addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-down.x;moved=Math.max(moved,Math.abs(dx));off=down.off-dx/462;});
  function release(){if(!down)return;down=null;track.classList.remove('drag');if(moved>6) goal=Math.round(off);}
  addEventListener('pointerup',release); addEventListener('pointercancel',release);
  track.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation();}},true);
  new IntersectionObserver(function(es){es.forEach(function(e){seen=e.isIntersecting;if(seen)kick();});},{threshold:.25}).observe(track);
  addEventListener('resize',function(){
    var narrow=window.innerWidth<=900;
    track.classList.toggle('ring',!narrow); sec.classList.toggle('has-ring',!narrow); ctl.style.display=narrow?'none':'';
    if(narrow) cards.forEach(function(c){c.removeAttribute('style');}); else kick();
  });
  draw(0); cards.forEach(function(c){c.style.opacity='0';});
}
function update(){
  ticking=false;
  var y=window.scrollY, vh=window.innerHeight, H=document.documentElement.scrollHeight-vh;
  document.getElementById('progress').style.transform='scaleX('+(H>0?y/H:0)+')';
  var hd=document.getElementById('header');
  hd.classList.toggle('scrolled',y>30);
  if(Math.abs(y-lastY)>6){hd.classList.toggle('hide',y>lastY&&y>140);lastY=y;}
  var wide=window.innerWidth>900;
  // horizontal
  hs.forEach(function(s){
    if(!wide) return;
    var r=s.getBoundingClientRect(), p=clamp(-r.top/(s._extra||1));
    s.querySelector('.htrack').style.transform='translate3d('+(-p*(s._extra||0))+'px,0,0)';
    var b=s.querySelector('.htrack-progress b'); if(b) b.style.width=(p*100)+'%';
  });
  // fill words
  fills.forEach(function(p){
    var r=p.getBoundingClientRect(), prog=clamp((vh*.85-r.top)/(r.height+vh*.35));
    var k=Math.floor(prog*p._w.length);
    p._w.forEach(function(w,i){w.classList.toggle('on',i<k);});
  });
  // parallax
  if(!reduce) pars.forEach(function(el){
    var r=el.parentElement.getBoundingClientRect(); var sp=parseFloat(el.getAttribute('data-parallax'))||.18;
    if(r.bottom<0||r.top>vh) return; el.style.transform='translate3d(0,'+(-r.top*sp)+'px,0)';
  });
  // steps
  stepsEls.forEach(function(s){
    var r=s.getBoundingClientRect(), p=clamp((vh*.6-r.top)/r.height);
    s.querySelector('.fillbar').style.height=(p*(r.height-20))+'px';
    s.querySelectorAll('.step').forEach(function(st){var sr=st.getBoundingClientRect();st.classList.toggle('on',sr.top<vh*.6);});
  });
  // about chapters
  chapSecs.forEach(function(sec){
    var arts=sec.querySelectorAll('.chap-list>article'), meds=sec.querySelectorAll('.chap-sticky .media'), cur=0;
    arts.forEach(function(a,i){var r=a.getBoundingClientRect(); if(r.top<vh*.55) cur=i;});
    arts.forEach(function(a,i){a.classList.toggle('on',i===cur);});
    meds.forEach(function(m,i){m.classList.toggle('on',i===cur);});
    var lab=sec.querySelector('[data-chap-label]'); if(lab){var t=arts[cur].querySelector('.num').textContent.split('— ')[1]||'';lab.textContent=t.charAt(0)+t.slice(1).toLowerCase();}
  });
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',function(){sizeH();onScroll();});

function tick(){
  document.querySelectorAll('[data-tz]').forEach(function(el){
    try{el.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:el.getAttribute('data-tz')}).format(new Date())+' local';}catch(e){}
  });
}
setInterval(tick,30000);

window.JC_TOAST=toast;
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show');},3600);}

/* Disclaimer (Bar Council of India) */
var disc=document.getElementById('disclaimer');
function showDisc(){disc.classList.add('show');document.getElementById('agree').focus();}
document.getElementById('agree').addEventListener('click',function(){disc.classList.remove('show');try{sessionStorage.setItem('jc-agree','1');}catch(e){} if(loc().replace(/\/$/,'')==='#/disclaimer') history.back();});

/* Hero: "Global gateway to India" — globe with arcs converging on New Delhi */
function initGateway(box){
  var cv=box&&box.querySelector('.gate-cv'); if(!cv||box.dataset.gw) return; box.dataset.gw=1;
  var ctx=cv.getContext('2d'), W=0,H=0,dpr=1,R=0,R0=0,cx=0,cy=0, raf=0, vis=true, tStart=0, pn={x:.5,y:.5,tx:.5,ty:.5,l:0,tl:0};
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MASK='0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000007f800ffc0000000000000000000000000000000000017ff3fffffe00000000000004000000000000000000061df0ffffff0000f8000000003c000000000000000030027c3ffffff80002000000000060000000000000000038afc007ffff00000000030007ffc001d80000000000e88b7b003fffe000000000c003ffffec00000080180009fc33fc00fffa00000300041dffffffeffc80100fffbfe725d8f00fff800001ff000edfffffffffffdfe0ffffffffff87c1ff8000007ffebffdfffffffffffff31fffffffffd1f80fc01e000f9ebfffffffffffffffff00fffffffff8034078000003e7fffffffffffffffffff01fdffffffe01e0038000007e7ffffffffffffffff2f0007807ffffe01e4000000007e3ffffffffffffff82200001001fffff80fe000000182c7fffffffffffffe00f000080007fffff9ff8000003820ffffffffffffffc00e000000007fffff9ffc000006cfffffffffffffffffc08000000003ffffffffc000000dfffffffffffffffff4000000000017ffffff460000007fffffffffffffffff400000000000fffffffc10000007ffffffffffffffffe400000000000fffffff600000007f7f97cffffffffffc000000000000ffffffe00000007f19f03cffffffffff8c00000000000ffffffc00000003c26f7fe7ffffffffe0800000000000ffffff000000007c02dffe7fffffff8408000000000007fffff0000000018740ffe7fffffffe630000000000003fffff000000001fe022ffffffffffc4f0000000000001ffffc000000003ff000ffffffffffc180000000000000ffff8000000007ffef7ffffffffffe0000000000000003fc04000000007ffffffdffffffffe0000000000000005f80400000001fffffefe7fffffffc0000000000000002f80000000001fffffe7f41ffffffc0000000000000000780c00000003ffffff7ff07fffff20000000000000000786100000007ffffffbfe07fcff0000000000000000003cc020000003ffffff9fe03f07e8000000000000000000fc000000003ffffff9f801e07f02000000000000000000f000000007ffffffde001c01f020000000000000000003000000003ffffffe8001c01f8200000000000000000010f0000003fffffff3000c013008000000000000000000aff000001fffffffe000a0120000000000000000000001ff800000fffffffe00020000080000000000000000001fff00000687ffffc000002c1800000000000000000001fff80000001ffff800000143800000000000000000003fff80000001ffff000000187a00000000000000000003fffe0000003fffe0000000c7818000000000000000003ffffc000001fffc00000006762b800000000000000007fffff000000fffc000000020101e00000000000000003fffff800000fffc00000001c001f08000000000000001fffff000000fffc000000000880d02000000000000001ffffe0000007ffc000000000000000000000000000000ffffe000000fffc20000000001c400000000000000000ffffe000000fffc2000000000fc6004000000000000003fffc000000fff8e000000001fe6000000000000000001fffc000000fff0e000000001ffe000000000000000001fffc0000007ff0c00000000ffff808000000000000001fff00000007ff0c00000001ffff800000000000000001ffc00000007fe0800000001ffffc00000000000000001ffc00000003fc0000000001ffffe00000000000000003ff800000003fc0000000001ffffe00000000000000003ff800000001f80000000000ffffe00000000000000003ff000000001f00000000000f07fc00000000000000003f8000000000000000000000801f800800000000000007fc000000000000000000000000f800400000000000007e00000000000000000000000000000600000000000007a00000000000000000000000003000c00000000000003c0000000000000000000000000100180000000000000780000000000000000000000000000300000000000000780000000000000000000000000000000000000000000f00000000000000000800000000000000000000000000e000000000000000000000000000000000000000000007000000000000000000000000000000000000000000003000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000c00000000000001e00020ff9ffe000000000000000000c0000000000013fff87fffffffff00000000000000003e00000001ffffffff3fffffffffffc000000000038400f000001ffffffffffffffffffffffe000000ffff4ffffc000007ffffffffffffffffffffff800001ffffffffe000001ffffffffffffffffffffffff00004fffffffffe00070fffffffffffffffffffffffff000000fffffffffe0080ffffffffffffffffffffffffc000007fffffffffffffffffffffffffffffffffffffff80ff803ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff', GW=180, GH=90, STEP=2, D=Math.PI/180;
  function vec(lat,lon){lat*=D;lon*=D;return [Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)];}
  /* land dots */
  var land=[];
  for(var r=0;r<GH;r++){for(var c=0;c<GW;c++){
    var nib=parseInt(MASK.charAt(r*(GW/4)+(c>>2)),16);
    if((nib>>(3-(c&3)))&1){var lat=90-STEP*(r+.5), lon=-180+STEP*(c+.5), v=vec(lat,lon);
      land.push({v:v,lat:lat,d:0,in:(lat>6&&lat<36&&lon>67&&lon<92)});}
  }}
  /* cities → hub */
  var HUB={n:'New Delhi',lat:28.6,lon:77.2,v:vec(28.6,77.2)};
  var CITIES=[
    {n:'New York',lat:40.7,lon:-74,o:1,dx:-8,dy:-9,al:'right'},
    {n:'London',lat:51.5,lon:-0.1,o:0,dx:-8,dy:-9,al:'right'},
    {n:'Dubai',lat:25.2,lon:55.3,o:1,dx:-9,dy:12,al:'right'},
    {n:'Singapore',lat:1.35,lon:103.8,o:1,dx:9,dy:14,al:'left'},
    {n:'Tokyo',lat:35.7,lon:139.7,o:0,dx:9,dy:-8,al:'left'},
    {n:'Sydney',lat:-33.9,lon:151.2,o:0,dx:9,dy:-8,al:'left'}
  ];
  var N=56;
  CITIES.forEach(function(ct,i){
    ct.v=vec(ct.lat,ct.lon); var A=ct.v,B=HUB.v,dot=Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])),om=Math.acos(dot),s=Math.sin(om),h=.10+.28*om/Math.PI;
    ct.arc=[]; for(var k=0;k<=N;k++){var t=k/N,a=Math.sin((1-t)*om)/s,b=Math.sin(t*om)/s,e=1+h*Math.sin(Math.PI*t);
      ct.arc.push([(A[0]*a+B[0]*b)*e,(A[1]*a+B[1]*b)*e,(A[2]*a+B[2]*b)*e]);}
    ct.off=i*.55; ct.per=4.6+i*.35;
  });
  land.forEach(function(L){var B=HUB.v,dd=L.v[0]*B[0]+L.v[1]*B[1]+L.v[2]*B[2];L.d=Math.acos(Math.max(-1,Math.min(1,dd)));});
  /* stars */
  var stars=[]; for(var d=0;d<110;d++){var zz=Math.random();stars.push({x:Math.random(),y:Math.random(),z:zz,s:zz*1.5+.4,p:Math.random()*6});}
  /* interaction */
  var lonOff=0, tgtOff=0, tiltOff=0, tgtTilt=0, drag=false, lastX=0;
  box.addEventListener('pointerdown',function(e){drag=true;lastX=e.clientX;try{box.setPointerCapture(e.pointerId);}catch(_){}} );
  box.addEventListener('pointermove',function(e){var q=box.getBoundingClientRect();tgtTilt=((e.clientY-q.top)/q.height-.5)*-10;pn.tx=(e.clientX-q.left)/q.width;pn.ty=(e.clientY-q.top)/q.height;pn.tl=1;if(drag){tgtOff+=(e.clientX-lastX)*.35;lastX=e.clientX;}});
  function up(){drag=false;tgtOff=0;}
  box.addEventListener('pointerup',up); box.addEventListener('pointercancel',up);
  box.addEventListener('pointerleave',function(){tgtTilt=0;pn.tl=0;pn.tx=.5;pn.ty=.5;});
  function size(){
    dpr=Math.min(2,window.devicePixelRatio||1); W=box.offsetWidth; H=box.offsetHeight;
    cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
    R0=R=Math.min(W*.40,H*.335); cx=W/2; cy=H*.41;
  }
  var l0=0,t0=0;
  function P(v){ // world → screen (x,y,z)
    var x1=v[0]*Math.cos(l0)-v[2]*Math.sin(l0), z1=v[0]*Math.sin(l0)+v[2]*Math.cos(l0);
    var y2=v[1]*Math.cos(t0)-z1*Math.sin(t0), z2=v[1]*Math.sin(t0)+z1*Math.cos(t0);
    return [cx+x1*R, cy-y2*R, z2, x1, y2];
  }
  function seen(p){return p[2]>0||(p[3]*p[3]+p[4]*p[4])>1;}
  function line(pts,style,w){ // pts of world vectors, break on hidden
    ctx.strokeStyle=style; ctx.lineWidth=w; ctx.beginPath(); var pen=false;
    for(var i=0;i<pts.length;i++){var p=P(pts[i]); if(p[2]>0){ if(!pen){ctx.moveTo(p[0],p[1]);pen=true;} else ctx.lineTo(p[0],p[1]); } else pen=false;}
    ctx.stroke();
  }
  var EASE=function(x){return 1-Math.pow(1-x,3);};
  var SM=function(x,a,b){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
  var ORB=[{rx:1.52,ry:.30,rot:-24,sp:.34,ph:0.6,dir:1},{rx:1.40,ry:.24,rot:30,sp:.26,ph:3.4,dir:-1}];
  var shoot={on:0,t0:0,x:0,y:0,vx:0,vy:0}, lastShoot=0;
  /* ring of angular radius rho on the sphere around the hub */
  var hv=HUB.v, e1=(function(){var u=Math.abs(hv[1])<.9?[0,1,0]:[1,0,0];var c=[hv[1]*u[2]-hv[2]*u[1],hv[2]*u[0]-hv[0]*u[2],hv[0]*u[1]-hv[1]*u[0]],m=Math.sqrt(c[0]*c[0]+c[1]*c[1]+c[2]*c[2]);return [c[0]/m,c[1]/m,c[2]/m];})();
  var e2=[hv[1]*e1[2]-hv[2]*e1[1],hv[2]*e1[0]-hv[0]*e1[2],hv[0]*e1[1]-hv[1]*e1[0]];
  function ringAt(rho){var pts=[],cr=Math.cos(rho),sr=Math.sin(rho);for(var a=0;a<=360;a+=8){var c=Math.cos(a*D),s=Math.sin(a*D);pts.push([hv[0]*cr+(e1[0]*c+e2[0]*s)*sr,hv[1]*cr+(e1[1]*c+e2[1]*s)*sr,hv[2]*cr+(e1[2]*c+e2[2]*s)*sr]);}return pts;}
  function orbitPass(o,front,t,e){
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(o.rot*D);
    var a0=front?0:Math.PI, a1=a0+Math.PI, rx=o.rx*R, ry=o.ry*R, a;
    ctx.lineWidth=front?1:.8; ctx.strokeStyle='rgba(246,162,147,'+((front?.34:.14)*e)+')';
    if(!front) ctx.setLineDash([2,6]);
    ctx.beginPath(); for(a=a0;a<=a1+.01;a+=.06){var x=Math.cos(a)*rx,y=Math.sin(a)*ry; if(a===a0)ctx.moveTo(x,y); else ctx.lineTo(x,y);} ctx.stroke(); ctx.setLineDash([]);
    var ang=o.ph+t*o.sp*o.dir, sf=Math.sin(ang)>0;
    if(sf===front){
      for(var k=0;k<18;k++){var aa=ang-o.dir*k*.045,u=1-k/18;ctx.fillStyle='rgba(249,187,176,'+(u*u*.55*e)+')';ctx.beginPath();ctx.arc(Math.cos(aa)*rx,Math.sin(aa)*ry,1.7*u+.2,0,7);ctx.fill();}
      var sx=Math.cos(ang)*rx, sy=Math.sin(ang)*ry, gg=ctx.createRadialGradient(sx,sy,0,sx,sy,14);
      gg.addColorStop(0,'rgba(255,235,185,'+(.9*e)+')'); gg.addColorStop(1,'rgba(255,235,185,0)');
      ctx.fillStyle=gg; ctx.beginPath(); ctx.arc(sx,sy,14,0,7); ctx.fill();
      ctx.fillStyle='rgba(255,247,222,'+e+')'; ctx.beginPath(); ctx.arc(sx,sy,2.2,0,7); ctx.fill();
    }
    ctx.restore();
  }
  function frame(now){
    raf=0; if(!tStart) tStart=now; var t=still?3.2:now/1000;
    var ip=still?1:Math.min(1,(now-tStart)/3000), e=EASE(ip), ae=SM(ip,.28,.7);
    lonOff+=(tgtOff-lonOff)*.08; tiltOff+=(tgtTilt-tiltOff)*.06;
    pn.x+=(pn.tx-pn.x)*.14; pn.y+=(pn.ty-pn.y)*.14; pn.l+=(pn.tl-pn.l)*.12;
    l0=(66+38*Math.sin(t*.11)+lonOff)*D; t0=(20+tiltOff)*D;
    R=R0*(.88+.12*e);
    var lx=pn.x*W, ly=pn.y*H, i,k,q,a,pts,p,g;
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation='source-over';

    /* stars: three depth layers with pointer parallax and twinkle */
    for(i=0;i<stars.length;i++){var s=stars[i];
      var sx=s.x*W+(.5-pn.x)*s.z*22-lonOff*s.z*.5, sy=s.y*H+(.5-pn.y)*s.z*22;
      var tw=.55+.45*Math.sin(t*(.6+s.z*.9)+s.p);
      ctx.fillStyle='rgba(244,232,200,'+(tw*(.22+s.z*.45)*e)+')'; ctx.fillRect(sx,sy,s.s,s.s);}
    /* shooting star */
    if(!still&&!shoot.on&&now-lastShoot>6200&&ip>=1){shoot.on=1;shoot.t0=now;shoot.x=W*(.1+Math.random()*.4);shoot.y=H*(.04+Math.random()*.2);shoot.vx=.55+Math.random()*.2;shoot.vy=.26;lastShoot=now;}
    if(shoot.on){var sl=(now-shoot.t0)/950; if(sl>=1) shoot.on=0; else{
      var hx=shoot.x+shoot.vx*sl*W*.7, hy=shoot.y+shoot.vy*sl*W*.7, tx=hx-shoot.vx*90,ty=hy-shoot.vy*90, al=Math.sin(sl*Math.PI);
      g=ctx.createLinearGradient(tx,ty,hx,hy); g.addColorStop(0,'rgba(255,236,190,0)'); g.addColorStop(1,'rgba(255,244,214,'+(al*.85)+')');
      ctx.strokeStyle=g; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(hx,hy); ctx.stroke();}}

    /* back half of orbit rings (behind the globe) */
    orbitPass(ORB[0],false,t,e); orbitPass(ORB[1],false,t,e);

    /* atmosphere halo */
    g=ctx.createRadialGradient(cx,cy,R*.92,cx,cy,R*1.5); g.addColorStop(0,'rgba(238,79,51,.26)'); g.addColorStop(.45,'rgba(160,149,146,.09)'); g.addColorStop(1,'rgba(238,79,51,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,R*1.5,0,7); ctx.fill();
    /* globe body with directional light */
    g=ctx.createRadialGradient(cx-R*.4,cy-R*.46,R*.08,cx,cy,R); g.addColorStop(0,'#F2F1F0'); g.addColorStop(.55,'#E7E5E3'); g.addColorStop(1,'#423434');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.fill();
    /* graticule */
    for(q=-60;q<=60;q+=30){pts=[];for(a=-180;a<=180;a+=6)pts.push(vec(q,a));line(pts,'rgba(246,162,147,.10)',.8);}
    for(q=-180;q<180;q+=30){pts=[];for(a=-90;a<=90;a+=6)pts.push(vec(a,q));line(pts,'rgba(246,162,147,.10)',.8);}
    /* scanning latitude */
    var scan=-70+((t*13)%150);
    pts=[];for(a=-180;a<=180;a+=5)pts.push(vec(scan,a)); line(pts,'rgba(248,179,167,'+(.22*ae)+')',1);

    /* land: lit by the light, revealed outward from Delhi, lifted by scan band and pointer */
    var reach=e*3.5;
    for(i=0;i<land.length;i++){var Ld=land[i]; p=P(Ld.v); if(p[2]<=0) continue;
      var rv=Math.max(0,Math.min(1,(reach-Ld.d)/.55)); if(rv<=0) continue;
      var nz=p[2], lam=Math.max(0,-.42*p[3]+.52*p[4]+.74*nz), sb=Math.max(0,1-Math.abs(Ld.lat-scan)/5);
      var dx=p[0]-lx, dy=p[1]-ly, lf=pn.l*Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/84);
      var sz=(Ld.in?2.3:1.55)*(.55+.45*nz)*(1+lf*1.7+sb*.7)*(.35+.65*rv);
      var al=Math.min(1,((.16+.6*nz*nz)*(.4+.6*lam)+sb*.55+lf*.7)*rv), cr,cg,cb;
      if(Ld.in||lf>.15){cr=248;cg=218;cb=146;if(Ld.in) al=Math.min(1,al+.2);} else {cr=Math.round(122+116*lam);cg=Math.round(150+78*lam);cb=Math.round(214-14*lam);}
      ctx.fillStyle='rgba('+cr+','+cg+','+cb+','+al+')'; ctx.fillRect(p[0]-sz/2,p[1]-sz/2,sz,sz);}

    /* terminator shading, specular glint, fresnel rim */
    g=ctx.createRadialGradient(cx-R*.5,cy-R*.55,R*.15,cx,cy,R*1.06); g.addColorStop(0,'rgba(255,255,255,.07)'); g.addColorStop(.5,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(30,24,24,.62)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.fill();
    ctx.globalCompositeOperation='lighter';
    g=ctx.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.07); g.addColorStop(0,'rgba(160,149,146,0)'); g.addColorStop(.62,'rgba(160,149,146,'+(.30*e)+')'); g.addColorStop(.82,'rgba(246,159,144,'+(.22*e)+')'); g.addColorStop(1,'rgba(246,159,144,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,R*1.07,0,7); ctx.fill();

    /* arcs (additive glow) */
    var rip=[];
    for(i=0;i<CITIES.length;i++){var ct=CITIES[i];
      line(ct.arc,'rgba(246,162,147,'+(.17*ae)+')',.8);
      var ph=((t+ct.off)%ct.per)/ct.per*1.5, head=Math.min(1,ph), tail=Math.max(0,ph-.42);
      var i0=Math.floor(tail*N), i1=Math.floor(head*N);
      for(k=i0;k<i1;k++){var pa=P(ct.arc[k]),pb=P(ct.arc[k+1]); if(pa[2]<=0&&pb[2]<=0) continue;
        var u=(k-i0)/Math.max(1,i1-i0);
        if(k%2===0){ctx.strokeStyle='rgba(246,155,139,'+(u*u*.13*ae)+')';ctx.lineWidth=5+u*3;ctx.beginPath();ctx.moveTo(pa[0],pa[1]);ctx.lineTo(pb[0],pb[1]);ctx.stroke();}
        ctx.strokeStyle='rgba(249,187,176,'+(u*u*.95*ae)+')'; ctx.lineWidth=1+u*1.7; ctx.beginPath(); ctx.moveTo(pa[0],pa[1]); ctx.lineTo(pb[0],pb[1]); ctx.stroke();}
      if(ph<1.0&&ph>0&&ae>0){var hp=P(ct.arc[i1]); if(seen(hp)){var hg=ctx.createRadialGradient(hp[0],hp[1],0,hp[0],hp[1],9);hg.addColorStop(0,'rgba(255,243,210,.95)');hg.addColorStop(1,'rgba(247,171,158,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(hp[0],hp[1],9,0,7);ctx.fill();}}
      if(ph>=1&&ph<1.5) rip.push((ph-1)/.5);
    }

    /* hub: ripples that lie on the surface of the sphere */
    var hp2=P(HUB.v);
    if(hp2[2]>0&&ae>0){
      var pulse=(t%2.6)/2.6, rr=[pulse,(pulse+.5)%1];
      for(i=0;i<rr.length;i++) line(ringAt(.012+rr[i]*.2),'rgba(247,171,158,'+((1-rr[i])*.75*ae)+')',1.3);
      for(i=0;i<rip.length;i++) line(ringAt(.01+rip[i]*.26),'rgba(255,238,196,'+((1-rip[i])*.95*ae)+')',1.7);
      var gl=ctx.createRadialGradient(hp2[0],hp2[1],0,hp2[0],hp2[1],26); gl.addColorStop(0,'rgba(248,179,167,.95)'); gl.addColorStop(1,'rgba(248,179,167,0)');
      ctx.fillStyle=gl; ctx.beginPath(); ctx.arc(hp2[0],hp2[1],26,0,7); ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';

    /* front half of orbit rings + satellites */
    orbitPass(ORB[0],true,t,e); orbitPass(ORB[1],true,t,e);

    /* cities + labels */
    ctx.font='600 11px Nunito,system-ui,sans-serif'; ctx.shadowColor='rgba(39,31,31,.9)'; ctx.shadowBlur=5;
    for(i=0;i<CITIES.length;i++){var c2=CITIES[i],pp=P(c2.v); if(pp[2]<=.05) continue;
      var cal=Math.min(1,(pp[2]-.05)*4)*ae, bp=.5+.5*Math.sin(t*2+i);
      ctx.strokeStyle='rgba(244,135,116,'+(cal*.35*bp)+')'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(pp[0],pp[1],5+bp*3,0,7); ctx.stroke();
      ctx.fillStyle=c2.o?'rgba(244,135,116,'+cal+')':'rgba(240,236,222,'+cal*.85+')'; ctx.beginPath(); ctx.arc(pp[0],pp[1],c2.o?3:2.3,0,7); ctx.fill();
      ctx.textAlign=c2.al; ctx.fillText(c2.n,pp[0]+c2.dx,pp[1]+c2.dy);}
    if(hp2[2]>0&&ae>0){
      ctx.fillStyle='rgba(255,244,214,'+ae+')'; ctx.beginPath(); ctx.arc(hp2[0],hp2[1],3.8,0,7); ctx.fill();
      ctx.font='700 11.5px Nunito,system-ui,sans-serif'; ctx.textAlign='left'; ctx.fillStyle='rgba(247,170,156,'+ae+')'; ctx.fillText(HUB.n,hp2[0]+11,hp2[1]-11);
    }
    ctx.shadowBlur=0;

    /* vignette */
    g=ctx.createRadialGradient(cx,cy,R*1.2,cx,cy,Math.max(W,H)*.78); g.addColorStop(0,'rgba(54,42,42,0)'); g.addColorStop(1,'rgba(54,42,42,.5)');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    if(!still&&vis) raf=requestAnimationFrame(frame);
  }
  function kick(){ if(!raf) raf=requestAnimationFrame(frame); }
  size(); kick();
  new IntersectionObserver(function(es){es.forEach(function(en){vis=en.isIntersecting; if(vis) kick();});}).observe(box);
  var rt; addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(document.body.contains(box)){size();kick();}},150);});
}
/* Menu */
document.getElementById('burger').addEventListener('click',function(){var o=document.body.classList.toggle('nav-open');this.setAttribute('aria-expanded',o);});

/* Footer services */
document.getElementById('f-services').innerHTML=SERVICES.map(function(s){return '<li><a href="'+hrefOf(s.slug)+'">'+s.title+'</a></li>';}).join('');
document.getElementById('yr').textContent=new Date().getFullYear();

/* Boot */
render();
setTimeout(function(){document.getElementById('loader').classList.add('done');
  var agreed=false; try{agreed=sessionStorage.getItem('jc-agree')==='1';}catch(e){}
},reduce?0:350);
})();
