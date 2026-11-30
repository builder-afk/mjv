import sherifPhoto from "@/assets/team/sherif-kottapurath.webp";
import ebaadPhoto from "@/assets/team/ebaad-momin.webp";
import aliPhoto from "@/assets/team/mohammed-ali-shariff.webp";
import imadPhoto from "@/assets/team/imad-shariff.webp";
import praharshPhoto from "@/assets/team/praharsh-shahi.webp";
import areebPhoto from "@/assets/team/areeb-khan.webp";
import anamikaPhoto from "@/assets/team/anamika-saksena.webp";
import ajishPhoto from "@/assets/team/ajish-rahman.webp";
import mobeenPhoto from "@/assets/team/mohammed-mobeen-ismail-batla.webp";
import uzmaPhoto from "@/assets/team/usma.webp";
import shrutiPhoto from "@/assets/team/shruthi.webp";
import abdulRaheemPhoto from "@/assets/team/ch-abdul-raheem-color.webp";
import musthafaPhoto from "@/assets/team/pc-musthafa-color.webp";
import tinyPhilipPhoto from "@/assets/team/tiny-philip.webp";
import vedamoorthyPhoto from "@/assets/team/vedamoorthy-namasivayam-color.webp";
import barakaPhoto from "@/assets/team/baraka-khan-family-office.webp";
import geoffPhoto from "@/assets/team/geoff-woolley-color.webp";
import sridharPhoto from "@/assets/team/sridhar-mitta-color.webp";
import sunilPhoto from "@/assets/team/sunil-kolangara-color.webp";
import kaziPhoto from "@/assets/team/kazi-arif-zaman.webp";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  group: "Leadership" | "Investments" | "Platform";
  photo: string;
  linkedin: string;
  email?: string;
  summary: string;
  intro: string;
  bio: string[];
  philosophy: string;
  focus: string[];
  timeline: { company: string; role: string; years: string }[];
  notable: string[];
  interests: string[];
  testimonial?: { quote: string; author: string };
};

export const team: TeamMember[] = [
  {
    slug: "sherif-kottapurath",
    name: "Sherif Kottapurath",
    role: "Managing Partner",
    group: "Leadership",
    photo: sherifPhoto,
    linkedin: "https://www.linkedin.com/in/sherif/",
    email: "sherif@mountjudi.com",
    summary: "Four decades building enduring technology businesses across continents.",
    intro:
      "Technologist, serial entrepreneur and philanthropist with 40+ years across the global IT industry, several patents, and a lifelong commitment to building institutions that outlast their founders.",
    bio: [
      "Sherif Kottapurath brings over 40 years of experience across the global IT industry. He was among the earliest employees at Wipro, where he set up the Wipro R&D team's US services business and helped shape the company's engineering culture in its formative years.",
      "He went on to serve as Chief Technology Officer at Sun Microsystems, leading product and platform teams building the infrastructure that powered a generation of the internet economy. He holds several patents in his name across enterprise systems and distributed computing.",
      "A serial entrepreneur, Sherif was the Architect of POSibolt, an ERP and retail software platform serving medium-sized companies across Asia, the Middle East, Africa and Europe. He was the CEO of icalibrator training that focused on digital skilling and training. He is also the Founder and Chairman of Rehbar Financial Services, an ethical wealth-management firm serving investors across India.",
      "Beyond technology and finance, Sherif has initiated several philanthropic institutions. He founded LEAD Trust, which has guided many students to admissions at India's top institutions including the IITs and NITs, and helped establish HBS Hospital, which runs one of the largest low-cost dialysis centres in Bangalore.",
      "A 1982 graduate of BITS Pilani, Sherif currently serves on the boards of InnAccel Technologies and Staqu Technologies, and partners with founders at Mount Judi Ventures as a patient, hands-on ally.",
    ],
    philosophy:
      "Enduring companies are built by founders who treat engineering, ethics and customer trust as one discipline.",
    focus: [
      "Enterprise Software",
      "Deep Tech",
      "Healthcare Technology",
      "Digital Infrastructure",
      "Scaling Engineering Orgs",
    ],
    timeline: [
      { company: "Mount Judi Ventures", role: "Managing Partner", years: "Present" },
      { company: "Sun Microsystems", role: "Chief Technology Officer", years: "Prior" },
      {
        company: "Wipro",
        role: "Early Employee / Set up US R&D Services Business",
        years: "Early Career",
      },
      { company: "BITS Pilani", role: "Graduate, Class of 1982", years: "1982" },
    ],
    notable: [
      "ex-CTO, Sun Microsystems",
      "Founder & Chairman, Rehbar Financial Consultants",
      "Architect, POSibolt\u00a0 \u00a0 \u00a0 \u00a0 \u00a0CEO, icalibrator",
      "Board Member: InnAccel & Staqu",
      "Founder, LEAD Trust",
      "HBS Hospital: low-cost dialysis, Bangalore",
      "Multiple patents",
      "BITS Pilani, 1982",
    ],
    interests: ["Philanthropy", "Education", "Healthcare", "Mentoring", "Technology"],
  },
  {
    slug: "ebaad-momin",
    name: "Dr. Ebaad Momin",
    role: "Partner",
    group: "Leadership",
    photo: ebaadPhoto,
    linkedin: "https://www.linkedin.com/in/ebaad-momin-a8435324/",
    email: "ebaad.momin@mountjudi.com",
    summary:
      "Banker-turned-VC, enabling investors to channel capital to fuel the India growth story.",
    intro:
      "Ebaad has spent his career at the intersection of funding and building companies. Starting as a banker, then as an early-stage investor, he builds relationships and channels growth capital into India.",
    bio: [
      "Ebaad Momin leads Business Development, Legal and Compliance at Mount Judi Ventures.\u00a0",
      "He spearheads business development and capital formation by cultivating deep relationships with individual and institutional LPs, managing the end-to-end fundraising lifecycle, and driving investor confidence through transparent reporting.",
      "Additionally, Ebaad oversees legal and compliance functions across the investment lifecycle, including structuring transactions, negotiating shareholder and exit agreements, and ensuring rigorous regulatory adherence for portfolio companies and investors.",
      "Ebaad serves as a Board Observer for the following portfolio companies - Staqu Technologies and Text Mercato Solutions.",
      "Prior to joining Mount Judi, Ebaad was a Director - Business Development at both the Amicorp Group and Kitara Capital. Ebaad commenced his career as a relationship manager for International Banking at ICICI Bank, based out of Dubai. Ebaad has completed his PhD from INCEIF, Kuala Lumpur.",
    ],
    philosophy:
      "We invest in founders whose values we would still admire ten years and one downturn later.",
    focus: ["Consumer", "Healthcare", "Enterprise Software", "Operations", "Founder Partnership"],
    timeline: [
      { company: "Mount Judi Ventures", role: "Partner", years: "Present" },
      { company: "Operator & Investor", role: "Early-stage Investing", years: "Prior" },
    ],
    notable: ["Early-stage Investing", "Operator Experience"],
    interests: ["Reading", "Travel", "Mentoring", "Sports"],
  },
  {
    slug: "mohammed-ali-shariff",
    name: "Mohammed Ali Shariff",
    role: "Partner",
    group: "Leadership",
    photo: aliPhoto,
    linkedin: "https://www.linkedin.com/in/mohammed-ali-shariff/",
    email: "alishariff@mountjudi.com",
    summary:
      "Believer in the power of good capital, innovation and grit to enable societal progress",
    intro:
      "Ali brings an institutional lens to early-stage investing, pairing rigorous underwriting with ethical foundations that anchor Mount Judi's mandate.",
    bio: [
      "Mohammed Ali Shariff leads fund, investments and growth strategy and operations at Mount Judi Ventures, shaping how the firm sources, underwrites, stewards and multiplies capital.  ",
      "Ali brings over 25+ years of global experience across India, the USA, and the UK, spanning Venture Capital, Management Consulting, and Supply Chain IT. His background bridges institutional finance and founder-first investing, an unusual combination that lets MJV move with both the discipline of a mature allocator and the speed of an early-stage partner.",
      "Ali actively contributes as a board member or observer in several of Mount Judi's portfolio companies, including Dil Foods, Lo~ Foods, InnAccel, 4baseCare, Skye Air, Convegenius and Internshala. Ali is also a director at Rehbar Financial Services, which provides ethically compliant financing to SMEs. Ali is committed to building a firm where returns and values are not in tension, but reinforce each other over decades.",
      "Previously, Ali was a Director at Deloitte India and a Manager at PwC. He holds an MSc from the London School of Economics, an MBA from IIM-Ahmedabad, and a CSS from Harvard University, and he ranked first in his university for his BTech in Industrial Engineering.",
      "Beyond his professional endeavors, Ali dedicates his time to social impact, holding key positions with The Lifeline Foundation- which provides interest free microfinance and supports underserved communities in Bangalore, HBS Hospital– operating a low-cost hospital, and Mercy Mission– running the Mercy Blood Centre in Bengaluru.",
    ],
    philosophy:
      "Capital is a commodity. Character, clarity of purpose, patience, and passion are not.",
    focus: [
      "Fund Strategy",
      "LP Relationships",
      "Ethical Investing",
      "Governance",
      "Institutional Capital",
    ],
    timeline: [
      { company: "Mount Judi Ventures", role: "Partner", years: "Present" },
      { company: "Rehbar Financial Services", role: "Director", years: "Present" },
      { company: "Deloitte India", role: "Director", years: "Prior" },
      { company: "PwC", role: "Manager", years: "Prior" },
      { company: "London School of Economics", role: "MSc", years: "" },
      { company: "IIM Ahmedabad", role: "MBA", years: "" },
      { company: "Harvard University", role: "CSS", years: "" },
      { company: "BTech Industrial Engineering", role: "Ranked First in University", years: "" },
    ],
    notable: [
      "25+ years global experience across India, USA & UK",
      "Director at Deloitte India",
      "Manager at PwC",
      "Board Member / Observer: Dil Foods, Lo~ Foods, InnAccel, 4baseCare, Skye Air, Convegenius & Internshala",
      "Director, Rehbar Financial Services",
      "MSc, London School of Economics",
      "MBA, IIM Ahmedabad",
      "CSS, Harvard University",
      "First in University: BTech Industrial Engineering",
      "The Lifeline Foundation, HBS Hospital & Mercy Mission",
    ],
    interests: ["Reading", "Community", "Mentoring", "Travel"],
  },
  {
    slug: "imad-shariff",
    name: "Imad Ahmed Shariff",
    role: "Sr. Manager - Growth",
    group: "Platform",
    photo: imadPhoto,
    linkedin: "https://www.linkedin.com/in/imad-ahmed-shariff/",
    email: "imadshariff@mountjudi.com",
    summary: "Confidant, Coach & Trusted Critic empowering Founders to achieve superior outcomes.",
    intro:
      "Imad leads Platform & Growth at MJV, helping founders tackle their biggest hurdles as a trusted partner alongside them in the trenches.",
    bio: [
      "Imad Shariff leads the Growth function at Mount Judi Ventures, acting as a sparring partner and trusted ally to our Founders, providing candid feedback and clarity to help them accelerate growth and achieve breakout scale.",
      "His work is quiet by design, delivering a compounding advantage in key decisions, enterprise contracts, and market introductions. He partners with founders and their leadership teams to navigate complexity and sharpen focus.",
      "Prior to joining Mount Judi, Imad was an entrepreneur who built and scaled startups across EdTech and Food. He brings a rare combination of sectoral and functional expertise in business strategy, crisis navigation, and organizational build-out, turning early-stage ventures into at-scale businesses. Imad is a passionate problem-solver, toughened by lessons learned from both success and failure.",
      "Imad is certified in Strategic Management and Business Essentials Program by INSEAD and remains a Mechanical Engineer at heart.",
    ],
    philosophy:
      "The best platform work is invisible when it is working, and unmistakable when it is missing.",
    focus: ["Portfolio Growth", "Talent Networks", "Community", "Brand", "Go-to-Market"],
    timeline: [
      { company: "Mount Judi Ventures", role: "Sr. Manager - Growth", years: "Present" },
      { company: "Entrepreneur: EdTech & Food", role: "Founder - Operator", years: "Prior" },
      { company: "INSEAD", role: "Strategic Management & Business Essentials Program", years: "" },
      { company: "Mechanical Engineering", role: "Engineer at Heart", years: "" },
    ],
    notable: [
      "Leads Growth & Platform at Mount Judi Ventures",
      "Entrepreneur across EdTech & Food",
      "Business Strategy, Crisis Navigation & Organizational Build-out",
      "Certified in Strategic Management & Business Essentials: INSEAD",
      "Mechanical Engineer at Heart",
    ],
    interests: ["Community", "Travel", "Sports", "Music"],
  },
  {
    slug: "praharsh-shahi",
    name: "Praharsh Shahi",
    role: "Sr. Manager - Investments",
    group: "Investments",
    photo: praharshPhoto,
    linkedin: "https://www.linkedin.com/in/praharsh-shahi/",
    email: "praharsh@mountjudi.com",
    summary: "Sources Founders with breakout potential to become category-defining champions.",
    intro:
      "Praharsh anchors investments at MJV from initial pitch through term sheet, with a bias for depth, structure and clear-eyed judgement.",
    bio: [
      "Praharsh Shahi leads investment at Mount Judi Ventures, where he is responsible for sourcing of deals and taking them through commercial diligence, investment structuring and portfolio construction.\u00a0He brings a rigorous, research-led approach to every deal, asking questions that separate a good story from a great business.",
      "Praharsh brings in a rich and varied experience prior to joining Mount Judi. He was an investment manager at Klub, Deputy Manager in the Transaction Advisory Services at Protiviti, Senior Analyst in the M&A and Private Equity division in Finvista and a Financial Analyst at Northern Trust.\u00a0",
      "Praharsh has done his MBA from IBS Hyderabad, and BBM from Manipal Academy of Higher Education.",
    ],
    philosophy:
      "Discipline in diligence is the greatest service you can offer a founder and a fund.",
    focus: [
      "Diligence",
      "Deal Structuring",
      "Portfolio Construction",
      "Sector Research",
      "Financial Analysis",
    ],
    timeline: [
      { company: "Mount Judi Ventures", role: "Manager - Investments", years: "Present" },
      { company: "Klub", role: "Investment Manager", years: "Prior" },
      {
        company: "Protiviti",
        role: "Deputy Manager - Transaction Advisory Services",
        years: "Prior",
      },
      { company: "Finvista", role: "Senior Analyst - M&A and Private Equity", years: "Prior" },
      { company: "Northern Trust", role: "Financial Analyst", years: "Prior" },
      { company: "IBS Hyderabad", role: "MBA", years: "" },
      { company: "Manipal Academy of Higher Education", role: "BBM", years: "" },
    ],
    notable: [
      "Investment Execution & Diligence",
      "Investment Manager, Klub",
      "Deputy Manager: TAS, Protiviti",
      "Senior Analyst: M&A / PE, Finvista",
      "Financial Analyst, Northern Trust",
      "MBA, IBS Hyderabad",
      "BBM, Manipal Academy of Higher Education",
    ],
    interests: ["Reading", "Cricket", "Travel", "Cinema"],
  },
  {
    slug: "areeb-khan",
    name: "Areeb Khan",
    role: "Analyst - Investments",
    group: "Investments",
    photo: areebPhoto,
    linkedin: "https://www.linkedin.com/in/amk27004/",
    summary: "Exploring technology-led businesses at the intersection of AI, IoT and deep tech.",
    intro:
      "Areeb combines an engineering foundation with hands-on AI automation experience to identify and evaluate emerging technology businesses.",
    bio: [
      "Areeb Khan is an Analyst at Mount Judi Ventures, where he focuses on identifying and evaluating promising technology-driven companies and emerging opportunities.",
      "With a background in Electronics and Communication Engineering and hands-on experience building AI automation solutions, he brings a technology-first perspective to investment research and diligence.",
      "His core interests span artificial intelligence, IoT, Deep tech and emerging technologies. At Mount Judi Ventures, he has driven operational efficiency by automating repetitive tasks, optimizing manual workflows, and developing end-to-end automation pipelines. He is especially interested in understanding both the underlying technology and the enduring businesses that can be built around it.",
      "Areeb also loves building AI applications and while at college, he built an entire EdTech platform enabling high school students to access high quality curriculum-aligned content",
    ],
    philosophy:
      "The true impact of technology lies in the problems it solves and the value it creates for the society.",
    focus: [
      "Artificial Intelligence",
      "IoT",
      "Deep Tech",
      "Emerging Technologies",
      "Investment Research",
    ],
    timeline: [
      { company: "Mount Judi Ventures", role: "Analyst - Investments", years: "Present" },
      { company: "AI Automation", role: "Solution Building & Technology Research", years: "Prior" },
      { company: "PES University", role: "B.Tech in Electronics and Communication Engineering", years: "" },
    ],
    notable: ["AI Automation", "Technology Research", "Investment Evaluation"],
    interests: ["Artificial Intelligence", "IoT", "Deep Tech", "Emerging Technology"],
  },
  {
    slug: "anamika-saksena",
    name: "Anamika Saksena",
    role: "Analyst - Growth",
    group: "Platform",
    photo: anamikaPhoto,
    linkedin: "https://www.linkedin.com/in/anamikasaksena/",
    summary:
      "Supporting portfolio growth through thoughtful analysis, research and close founder collaboration.",
    intro:
      "Anamika works with MJV's portfolio companies on growth, combining an Economics and Statistics foundation with a research-led approach.",
    bio: [
      "Anamika Saksena is an Analyst in the Growth team at Mount Judi Ventures, supporting portfolio companies as they sharpen priorities, evaluate opportunities and build toward sustainable scale.",
      "An Economics and Statistics graduate from Lady Shri Ram College for Women, she brings a structured, analytical perspective to company building and portfolio support.",
      "Her earlier experience spans business finance and research, giving her a practical understanding of how data, commercial context and clear execution come together in a growing business. Outside work, she is an avid reader and artist.",
    ],
    philosophy: "Good growth work turns careful analysis into clear choices founders can act on.",
    focus: [
      "Portfolio Growth",
      "Business Analysis",
      "Market Research",
      "Growth Strategy",
      "Founder Support",
    ],
    timeline: [
      { company: "Mount Judi Ventures", role: "Analyst - Growth", years: "Present" },
      { company: "QBS Learning", role: "Business Finance Analyst", years: "Prior" },
      { company: "Lady Shri Ram College for Women", role: "Economics & Statistics", years: "2025" },
    ],
    notable: ["Portfolio Growth", "Business Finance", "Economics & Statistics"],
    interests: ["Reading", "Art", "Research", "Company Building"],
  },
  {
    slug: "ajish-rahman",
    name: "Ajish Rahman",
    role: "Investment Associate",
    group: "Investments",
    photo: ajishPhoto,
    linkedin: "https://www.linkedin.com/in/ajish-rahman/",
    summary: "Deep-dive sector research and founder-first evaluation across the pipeline.",
    intro:
      "Ajish leads sector research and pipeline development, spending time with founders and markets to surface the theses MJV builds around.",
    bio: [
      "Ajish Rahman works across the MJV pipeline from thesis development to early founder conversations, with a focus on emerging categories in India.",
      "He believes the best investors are the most curious ones, and treats every founder meeting as a lesson in how a market really works.",
    ],
    philosophy: "Every great investment begins as a question no one else is asking yet.",
    focus: ["Sector Research", "Pipeline Development", "Founder Diligence", "Emerging Categories"],
    timeline: [{ company: "Mount Judi Ventures", role: "Investment Associate", years: "Present" }],
    notable: ["Sector Research", "Founder Evaluation"],
    interests: ["Reading", "Football", "Travel", "Photography"],
  },
  {
    slug: "mohammed-mobeen-ismail-batla",
    name: "Mohammed Mobeen Ismail Batla",
    role: "Investment Analyst",
    group: "Investments",
    photo: mobeenPhoto,
    linkedin: "https://www.linkedin.com/in/mobeen-batla-0a9508106/",
    summary: "Numbers, narratives, and the discipline that turns thesis into decision.",
    intro:
      "Mobeen supports the investment team across financial analysis, market mapping, and the everyday craft of turning a thesis into a decision.",
    bio: [
      "Mohammed Mobeen Ismail Batla is an Investment Analyst at Mount Judi Ventures, contributing to sector research, financial modelling and diligence.",
      "He brings analytical rigor and a founder-first sensibility to every stage of the investment process.",
    ],
    philosophy: "A model is only as honest as the assumptions you're willing to defend out loud.",
    focus: ["Financial Modelling", "Market Mapping", "Diligence Support", "Data Analysis"],
    timeline: [{ company: "Mount Judi Ventures", role: "Investment Analyst", years: "Present" }],
    notable: ["Financial Analysis", "Market Research"],
    interests: ["Reading", "Chess", "Sports", "Technology"],
  },
  {
    slug: "uzma-khanum",
    name: "Uzma Khanum",
    role: "Account & Administrative Officer",
    group: "Platform",
    photo: uzmaPhoto,
    linkedin: "https://www.linkedin.com/in/uzma-khanum-353a63241/",
    summary: "Precision in operations and clear communication is the engine that lets great ventures grow with confidence.",
    intro:
      "Uzma anchors accounts and administration at MJV from regulatory adherences to day-to-day operations, with a bias for precision, process and quiet rigour.",
    bio: [
      "Uzma Khanum anchors the accounts and administrative execution at Mount Judi Ventures, where she is responsible for ensuring regulatory adherences, investor communications and compliances, maintaining statutory records, and managing internal operations and accounts. She brings a meticulous, process-driven approach to every task, ensuring that what needs to get done gets done correctly and on time.",
      "As an early-career professional, she brings a focused and detail-oriented approach to streamlining administrative workflows, coordinating operational frameworks, and supporting organizational efficiency across functions.",
      "Uzma has completed her B. Com and is currently pursuing Company Secretary (CS).",
    ],
    philosophy:
      "Precision in operations and clear communication is the engine that lets great ventures grow with confidence",
    focus: ["Compliance", "Administration", "Governance", "Statutory Records", "Process"],
    timeline: [
      { company: "Mount Judi Ventures", role: "Compliance & Administrative Officer", years: "Present" },
    ],
    notable: ["B. Com", "Pursuing Company Secretary (CS)"],
    interests: ["Compliance", "Process", "Governance"],
  },
  {
    slug: "shruthi-karnam",
    name: "Shruthi Karnam",
    role: "Associate - Compliance and Legal",
    group: "Platform",
    photo: shrutiPhoto,
    linkedin: "https://www.linkedin.com/in/shruthi-karnam-0a69b4137/",
    summary: "Ensuring governance with precision and clarity.",
    intro: "Shruthi supports compliance and corporate governance as Company Secretary at Mount Judi Ventures.",
    bio: [
      "Shruthi is a qualified Company Secretary from the Institute of Company Secretaries of India (ICSI) and a Law Graduate from Karnataka State Law University (KSLU), Class of 2022. She brings over four years of professional experience spanning fundraising, corporate law, regulatory compliance.",
      "At Mount Judi Ventures, Shruthi oversees legal and compliance functions relating to Alternative Investment Funds (AIFs), with a focus on SEBI regulations, fund governance, investor documentation and regulatory reporting. Her responsibilities extend to fundraising support, transaction documentation, statutory compliance and coordination with regulatory authorities and key stakeholders.",
      "Her expertise encompasses the Companies Act, FEMA, LLP regulations and the regulatory framework governing AIFs. She works closely with legal advisors, trustees, custodians and other stakeholders to ensure regulatory adherence and facilitate seamless fund operations. Shruthi also actively contributes to fundraising activities, and helps monitor and improve the legal and governance processes at the portfolio companies.",
      "At Mount Judi Ventures, she works across the firm's legal, compliance and fund operations functions, contributing to the execution of fundraising activities, regulatory obligations and governance processes.",
    ],
    philosophy: "Compliance is not a checklist; it is the culture that protects both the founder and the fund.",
    focus: ["Company Secretarial", "Governance", "Compliance"],
    timeline: [
      { company: "Mount Judi Ventures", role: "Company Secretary", years: "Present" },
      { company: "Anuvritti Corporate Solutions LLP", role: "Associate CS", years: "Prior" },
      { company: "Guitcom Consulting Pvt. Limited", role: "Associate Company Secretary", years: "Prior" },
      { company: "Prozone Advisors Private Limited", role: "Compliance Intern", years: "Prior" },
    ],
    notable: ["Associate - Compliance and Legal"],
    interests: ["Legal", "Governance"],
  },
];

export type GeneralPartner = {
  slug?: string;
  name: string;
  role?: string;
  photo: string;
  linkedin?: string;
  based?: string;
  summary?: string;
  intro?: string;
  bio?: string[];
  bioSections?: { heading?: string; body: string }[];
  philosophy?: string;
  focus?: string[];
  timeline?: { company: string; role: string; years: string }[];
  notable?: string[];
};

/** Anything renderable in the full-screen profile overlay. */
export type ProfilePerson = {
  slug?: string;
  name: string;
  role?: string;
  photo: string;
  linkedin?: string;
  email?: string;
  based?: string;
  intro?: string;
  summary?: string;
  bio?: string[];
  bioSections?: { heading?: string; body: string }[];
  philosophy?: string;
  focus?: string[];
  timeline?: { company: string; role: string; years: string }[];
  notable?: string[];
};

export const generalPartners: GeneralPartner[] = [
  {
    slug: "ch-abdul-raheem",
    name: "C.H. Abdul Raheem",
    role: "General Partner",
    photo: abdulRaheemPhoto,
    linkedin: "https://www.linkedin.com/in/c-h-abdul-raheem-92403733",
    based: "Kochi, India",
    summary:
      "A Chartered Accountant with over 45 years across finance, healthcare and investing — best known for engineering one of India's largest private-equity healthcare transactions.",
    intro:
      "A Chartered Accountant with over 45 years across finance, healthcare and investing — best known for engineering one of India's largest private-equity healthcare transactions.",
    bio: [
      "With over 45 years of executive leadership across finance, manufacturing, healthcare, and petrochemicals, C Abdul Raheem (popularly known as “CH”) brings a rare depth of strategic and operational acumen to Mount Judi Ventures. As a Chartered Accountant who has navigated the boardrooms of multinational giants and the fast-paced corridors of Indian healthcare, CH provides our portfolio companies with the guidance needed to scale sustainably and execute complex financial exits.",
      "CH’s career is defined by his ability to steer organizations through periods of significant transformation. His most notable achievement came during his tenure as Executive Director and CFO of KIMS Healthcare. In 2017, he orchestrated the largest private equity deal in India’s healthcare history—a $200 million investment from True North. This transaction not only substantially deleveraged the company’s balance sheet but also provided highly profitable exits for marquee investors Ascent Capital and Orbimed.",
      "Prior to his success in healthcare, CH honed his expertise on the global stage in the energy and petrochemical sectors. His long-term associations as CFO of Saudi Petrochemicals Company (SADAF)—a joint venture between SABIC and Shell USA—and as General Manager and CFO of Tasnee Petrochemicals (the largest private sector petrochemical manufacturer in Saudi Arabia) have given him an unparalleled understanding of large-scale industrial operations and international capital structures.",
      "Currently, CH serves as a financial advisor to several High-Net-Worth Individuals (HNIs) and corporations, while holding board positions as both an investor and independent director. His commitment to public service is evident through his role as a member of the Expert Committee on Public-Private Partnership for the Kerala Government’s Ministry of Local Administration and his previous tenure as a Senate Member of CUSAT.",
      "A firm believer in the power of knowledge, CH is a founder trustee and currently the Chairman of Social Advancement Foundation of India (SAFI), a non-profit charitable trust, established in September 2001. SAFI operates a set of institutions focused on research and advanced study in Kozhikode. He has served as visiting faculty at Rajagiri Business School, Kochi, and regularly publishes articles on finance and management in leading publications. Away from the numbers, he is a passionate advocate for sustainable agriculture, managing a multi-crop, integrated farm—a testament to his belief in long-term value creation and self-sufficiency.",
    ],
    bioSections: [
      {
        heading: "The Strategist: Navigating Complexity, Delivering Alpha",
        body: "With over 45 years of executive leadership across finance, manufacturing, healthcare, and petrochemicals, C Abdul Raheem (popularly known as “CH”) brings a rare depth of strategic and operational acumen to Mount Judi Ventures. As a Chartered Accountant who has navigated the boardrooms of multinational giants and the fast-paced corridors of Indian healthcare, CH provides our portfolio companies with the guidance needed to scale sustainably and execute complex financial exits.",
      },
      {
        heading: "A Career of Landmark Achievements",
        body: "CH’s career is defined by his ability to steer organizations through periods of significant transformation. His most notable achievement came during his tenure as Executive Director and CFO of KIMS Healthcare. In 2017, he orchestrated the largest private equity deal in India’s healthcare history—a $200 million investment from True North. This transaction not only substantially deleveraged the company’s balance sheet but also provided highly profitable exits for marquee investors Ascent Capital and Orbimed.",
      },
      {
        heading: "Global Perspective, Local Insight",
        body: "Prior to his success in healthcare, CH honed his expertise on the global stage in the energy and petrochemical sectors. His long-term associations as CFO of Saudi Petrochemicals Company (SADAF)—a joint venture between SABIC and Shell USA—and as General Manager and CFO of Tasnee Petrochemicals (the largest private sector petrochemical manufacturer in Saudi Arabia) have given him an unparalleled understanding of large-scale industrial operations and international capital structures.",
      },
      {
        heading: "Governance & Advisory",
        body: "Currently, CH serves as a financial advisor to several High-Net-Worth Individuals (HNIs) and corporations, while holding board positions as both an investor and independent director. His commitment to public service is evident through his role as a member of the Expert Committee on Public-Private Partnership for the Kerala Government’s Ministry of Local Administration and his previous tenure as a Senate Member of CUSAT.",
      },
      {
        heading: "Beyond the Balance Sheet",
        body: "A firm believer in the power of knowledge, CH is a founder trustee and currently the Chairman of Social Advancement Foundation of India (SAFI), a non-profit charitable trust, established in September 2001. SAFI operates a set of institutions focused on research and advanced study in Kozhikode. He has served as visiting faculty at Rajagiri Business School, Kochi, and regularly publishes articles on finance and management in leading publications. Away from the numbers, he is a passionate advocate for sustainable agriculture, managing a multi-crop, integrated farm—a testament to his belief in long-term value creation and self-sufficiency.",
      },
    ],
    focus: ["Healthcare Finance", "Private Equity & Exits", "Industrial Capital", "Board Governance"],
    timeline: [
      { company: "Saudi Petrochemicals Company (SADAF)", role: "Chief Financial Officer", years: "Prior" },
      { company: "Tasnee Petrochemicals", role: "General Manager & CFO", years: "Prior" },
      {
        company: "KIMS Healthcare",
        role: "Executive Director & CFO",
        years: "Long-tenured",
      },
      { company: "4baseCare Genomics", role: "Board Member", years: "Present" },
      { company: "Mount Judi Ventures", role: "General Partner", years: "2017 – Present" },
    ],
    notable: [
      "$200M True North PE deal at KIMS Healthcare (2017)",
      "Former CFO at SADAF (SABIC–Shell JV) & Tasnee Petrochemicals",
      "Chairman, Social Advancement Foundation of India (SAFI)",
      "Chartered Accountant with 45+ years of leadership",
    ],
  },
  {
    slug: "pc-musthafa",
    name: "P.C. Musthafa",
    role: "General Partner",
    photo: musthafaPhoto,
    linkedin: "https://www.linkedin.com/in/musthafa-p-7052082",
    based: "Bengaluru, India",
    summary:
      "From an engineer to building India's most trusted fresh food brand from scratch — with a no-preservatives promise he has defended publicly for two decades.",
    intro:
      "From an engineer to building India's most trusted fresh food brand from scratch — with a no-preservatives promise he has defended publicly for two decades.",
    bio: [
      "P C Musthafa’s (PC) journey is the ultimate masterclass in resilience. Hailing from the highlands of Wayanad, he began life assisting his father in daily wage labor and dropping out of school—a far cry from the boardrooms of today. But fueled by an unyielding belief that \"nothing is bigger than the power of determination,\" he rose to become the Founder and CEO of iD Fresh Food, a $500+ million brand that has revolutionized India’s fresh food market and earned him a coveted cover story on Forbes India. For our portfolio founders, PC is more than a financier; he is a living blueprint of how grit, when paired with strategy, can turn the impossible into inevitable success.",
      "With over 30 years of experience spanning IT, Banking, and FMCG, Musthafa brings a multi-dimensional lens to business building. Under his stewardship, iD Fresh Food has grown into a powerhouse with a dominant footprint across South and East India, as well as the UAE. He transformed a humble kitchen startup into a beloved, trust-driven mass-market brand, proving that quality and consistency can triumph in the most competitive sectors.",
      "PC’s financial acumen is as sharp as his operational instincts. He successfully raised $125+ million across funding rounds from India’s most marquee investors—Sequoia Capital, Helion Ventures, PremjiInvest and Apax Partners. Crucially, he executed these raises on highly equitable terms, demonstrating his exceptional negotiation skills and his deep-seated commitment to fostering fair, long-term partnerships between founders and investors.",
      "His intellectual rigor is underscored by a Computer Science Engineering degree from NIT and an MBA from the prestigious IIM-Bangalore. This rare combination of technical grounding and world-class management thinking allows him to dissect complex business models with surgical precision.",
      "His contributions to Indian entrepreneurship have been recognized with prestigious accolades, including the JCI National Award, the Vocational Excellence Award, and the Entrepreneur India Award.",
      "Musthafa’s personal story—from school dropout to industry titan—makes him an exceptional mentor. He has an innate ability to connect with early-stage founders, instilling in them the courage to persevere through the \"valley of death\" and the wisdom to scale with discipline. He is not just an investor in businesses; he is an investor in the human spirit.",
    ],
    bioSections: [
      {
        heading: "The Determined Visionary: Building Unshakeable Brands from the Ground Up",
        body: "P C Musthafa’s (PC) journey is the ultimate masterclass in resilience. Hailing from the highlands of Wayanad, he began life assisting his father in daily wage labor and dropping out of school—a far cry from the boardrooms of today. But fueled by an unyielding belief that \"nothing is bigger than the power of determination,\" he rose to become the Founder and CEO of iD Fresh Food, a $500+ million brand that has revolutionized India’s fresh food market and earned him a coveted cover story on Forbes India.\n\nFor our portfolio founders, PC is more than a financier; he is a living blueprint of how grit, when paired with strategy, can turn the impossible into inevitable success.",
      },
      {
        heading: "A Disruptor in the Consumer Landscape",
        body: "With over 30 years of experience spanning IT, Banking, and FMCG, Musthafa brings a multi-dimensional lens to business building. Under his stewardship, iD Fresh Food has grown into a powerhouse with a dominant footprint across South and East India, as well as the UAE. He transformed a humble kitchen startup into a beloved, trust-driven mass-market brand, proving that quality and consistency can triumph in the most competitive sectors.",
      },
      {
        heading: "Raising Capital with Integrity",
        body: "PC’s financial acumen is as sharp as his operational instincts. He successfully raised $125+ million across funding rounds from India’s most marquee investors—Sequoia Capital, Helion Ventures, PremjiInvest and Apax Partners. Crucially, he executed these raises on highly equitable terms, demonstrating his exceptional negotiation skills and his deep-seated commitment to fostering fair, long-term partnerships between founders and investors.",
      },
      {
        heading: "A Foundation of Excellence",
        body: "His intellectual rigor is underscored by a Computer Science Engineering degree from NIT and an MBA from the prestigious IIM-Bangalore. This rare combination of technical grounding and world-class management thinking allows him to dissect complex business models with surgical precision.",
      },
      {
        heading: "Awards & Recognition",
        body: "His contributions to Indian entrepreneurship have been recognized with prestigious accolades, including the JCI National Award, the Vocational Excellence Award, and the Entrepreneur India Award.",
      },
      {
        heading: "Beyond the Boardroom",
        body: "Musthafa’s personal story—from school dropout to industry titan—makes him an exceptional mentor. He has an innate ability to connect with early-stage founders, instilling in them the courage to persevere through the \"valley of death\" and the wisdom to scale with discipline. He is not just an investor in businesses; he is an investor in the human spirit.",
      },
    ],
    focus: ["Consumer Brands", "Food & FMCG", "Brand Trust", "Equitable Fundraising"],
    timeline: [
      { company: "IT & Banking", role: "Engineering & Technology", years: "Early career" },
      { company: "iD Fresh Food", role: "Founder & CEO", years: "2005 – Present" },
      { company: "Mount Judi Ventures", role: "General Partner", years: "Present" },
    ],
    notable: [
      "Built $500M+ fresh food brand iD Fresh Food",
      "Raised $125M+ from Sequoia, Helion, PremjiInvest & Apax",
      "NIT & IIM Bangalore alumnus; Forbes India cover story",
      "JCI National, Vocational Excellence & Entrepreneur India Awards",
    ],
  },
  {
    slug: "tiny-philip",
    name: "Tiny Philip",
    role: "General Partner",
    photo: tinyPhilipPhoto,
    linkedin: "https://www.linkedin.com/in/tiny-philip-0164422/",
    based: "Kochi, India",
    summary:
      "An accomplished veteran business consultant who has spent three decades helping family businesses across India and the Gulf become debt-free, disciplined and investable.",
    intro:
      "An accomplished veteran business consultant who has spent three decades helping family businesses across India and the Gulf become debt-free, disciplined and investable.",
    bio: [
      "In a venture landscape often seduced by breakneck speed and unchecked scaling, Tiny Philip stands apart as the voice of prudent, durable success. Known widely as \"The Contrarian Consultant,\" he brings over 30 years of cross-border experience scaling sustainable business models across India, the GCC, and the USA. For Mount Judi Ventures founders, Tiny is the strategic anchor—ensuring ambition is always grounded in governance, cash discipline, and long-term viability.",
      "As Founder and CEO of Results Consulting Group (India) and Managing Partner of Results Consulting Group LLC (USA), Tiny has spent nearly three decades working with SMEs, healthcare institutions, and family-owned enterprises across 50+ industries. His practice transitions owner-run businesses from opportunistic growth to robust, institutional governance. His hands-on expertise in capital restructuring, debt reduction, and profitability enhancement has delivered measurable results for industry leaders including Malabar Gold & Diamonds, Caritas Hospital, and IQRAA Hospital—guiding them toward high ROCE, debt-free structures, and sustainable market leadership.",
      "At Mount Judi Ventures, Tiny serves as a General Partner, bringing his SME turnaround experience and family-business governance judgment to the firm's portfolio. He champions ethical venture capital and equitable investments—ensuring founders receive capital alongside the strategic insulation needed to navigate complexity. Tiny holds a board position at Lo! Foods and serves as a Director at Secura Investments, Kerala's first ethical real estate-focused investment platform.",
      "Tiny is a long-standing columnist for Kerala's premier business magazine, Dhanam, with over 200 published articles dissecting growth traps and market diversification. He is author of the acclaimed book, The Contrarian Approach to Business: The Low-Risk Approach to Success—a definitive guide for entrepreneurs seeking stability in volatile markets.",
      "He holds a B.Tech in Electronics & Communication Engineering from TKM College of Engineering (University of Kerala) and a PGDM from IIM Lucknow.",
      "For our portfolio founders, Tiny is a guardian of fiscal sanity. In a world of high-burn narratives, he teaches the art of building unshakeable businesses that thrive without excessive leverage. His \"contrarian\" perspective ensures Mount Judi Ventures invests in resilience just as much as it invests in revenue.",
    ],
    bioSections: [
      {
        heading: "The Contrarian Consultant: Architect of Sustainable, Low-Risk Growth",
        body: "In a venture landscape often seduced by breakneck speed and unchecked scaling, Tiny Philip stands apart as the voice of prudent, durable success. Known widely as \"The Contrarian Consultant,\" he brings over 30 years of cross-border experience scaling sustainable business models across India, the GCC, and the USA. For Mount Judi Ventures founders, Tiny is the strategic anchor—ensuring ambition is always grounded in governance, cash discipline, and long-term viability.",
      },
      {
        heading: "The Advisory Legacy",
        body: "As Founder and CEO of Results Consulting Group (India) and Managing Partner of Results Consulting Group LLC (USA), Tiny has spent nearly three decades working with SMEs, healthcare institutions, and family-owned enterprises across 50+ industries. His practice transitions owner-run businesses from opportunistic growth to robust, institutional governance. His hands-on expertise in capital restructuring, debt reduction, and profitability enhancement has delivered measurable results for industry leaders including Malabar Gold & Diamonds, Caritas Hospital, and IQRAA Hospital—guiding them toward high ROCE, debt-free structures, and sustainable market leadership.",
      },
      {
        heading: "Venture Capital & Governance",
        body: "At Mount Judi Ventures, Tiny serves as a General Partner, bringing his SME turnaround experience and family-business governance judgment to the firm's portfolio. He champions ethical venture capital and equitable investments—ensuring founders receive capital alongside the strategic insulation needed to navigate complexity. Tiny holds a board position at Lo! Foods and serves as a Director at Secura Investments, Kerala's first ethical real estate-focused investment platform.",
      },
      {
        heading: "The Thought Leader",
        body: "Tiny is a long-standing columnist for Kerala's premier business magazine, Dhanam, with over 200 published articles dissecting growth traps and market diversification. He is author of the acclaimed book, The Contrarian Approach to Business: The Low-Risk Approach to Success—a definitive guide for entrepreneurs seeking stability in volatile markets.",
      },
      {
        heading: "Foundation of Excellence",
        body: "He holds a B.Tech in Electronics & Communication Engineering from TKM College of Engineering (University of Kerala) and a PGDM from IIM Lucknow.",
      },
      {
        heading: "The Mount Judi Ventures Edge",
        body: "For our portfolio founders, Tiny is a guardian of fiscal sanity. In a world of high-burn narratives, he teaches the art of building unshakeable businesses that thrive without excessive leverage. His \"contrarian\" perspective ensures Mount Judi Ventures invests in resilience just as much as it invests in revenue.",
      },
    ],
    focus: ["Capital Restructuring", "Family Business Governance", "Turnaround Strategy", "Low-Risk Growth"],
    timeline: [
      { company: "Results Consulting Group (India)", role: "Founder & CEO", years: "1994 – Present" },
      { company: "Results Consulting Group LLC (USA)", role: "Managing Partner", years: "Present" },
      { company: "Secura Investments", role: "Director", years: "Present" },
      { company: "Lo! Foods", role: "Board Member", years: "Present" },
      { company: "Mount Judi Ventures", role: "General Partner", years: "Present" },
    ],
    notable: [
      "30+ years across India, GCC & USA (50+ industries)",
      "Author, The Contrarian Approach to Business",
      "200+ Dhanam columns & IIM Lucknow alumnus",
      "Board Member, Lo! Foods & Director, Secura Investments",
    ],
  },
  {
    slug: "vedamoorthy-namasivayam",
    name: "Vedamoorthy Namasivayam",
    role: "General Partner",
    photo: vedamoorthyPhoto,
    linkedin: "https://www.linkedin.com/in/namasivayam-vedamoorthy-748835184",
    based: "Bengaluru, India",
    summary:
      "A former Deloitte and PwC partner, translating decades of policy, infrastructure, and institutional expertise into a strategic advantage for startup ventures.",
    intro:
      "A former Deloitte and PwC partner, translating decades of policy, infrastructure, and institutional expertise into a strategic advantage for startup ventures.",
    bio: [
      "With over 40 years of experience steering large, complex, multi-year programmes across energy, infrastructure, social, and government sectors, Vedamoorthy Namasivayam—known to all as Namas—brings an unparalleled understanding of the intersection between public policy, institutional capacity, and large-scale execution. Having operated across India, China, Saudi Arabia, Ghana, Nigeria, and South Asia, he is the connective tissue between governance frameworks and on-ground impact.",
      "Namas spent close to a decade as a Partner at Deloitte India, where he led the firm's Public Sector practice and served as the Energy & Resources industry leader. Prior to that, he spent 14 years as a Partner at PwC, building and expanding the India Public Sector consulting practice from the ground up. Across both global firms, his expertise in change management and large-scale public sector reforms has transformed the operational fabric of numerous state and central government institutions.",
      "Namas served as a distinguished member of the Kerala State Planning Board for a full five-year term (May 2021 – May 2026), advising on the state's most pressing developmental challenges and bridging the gap between economic policy and grassroots implementation.",
      "Namas holds a Master's in Industrial Management from IIT Madras and a Master's in Social Science. He serves as a Trustee of the Foundation for Agrarian Studies and was earlier a Trustee at the MS Swaminathan Research Foundation, reflecting his commitment to evidence-based policy and multidisciplinary research.",
      "At Mount Judi Ventures, Namas serves as a General Partner, translating decades of policy, regulatory, and infrastructure experience into actionable intelligence for portfolio companies. In an era where businesses increasingly intersect with government frameworks—whether through public-private partnerships, infrastructure projects, or regulatory compliance—he offers an irreplaceable strategic advantage.",
      "Namas is the quiet force multiplier every ambitious founder needs. His ability to anticipate policy shifts, regulatory bottlenecks, and execution pitfalls ensures that Mount Judi Ventures invests not just in great ideas, but in ventures built to thrive within the real-world systems that govern society.",
    ],
    bioSections: [
      {
        heading: "The Policy & Infrastructure Architect: Navigating Complexity, Building Institutions",
        body: "With over 40 years of experience steering large, complex, multi-year programmes across energy, infrastructure, social, and government sectors, Vedamoorthy Namasivayam—known to all as Namas—brings an unparalleled understanding of the intersection between public policy, institutional capacity, and large-scale execution. Having operated across India, China, Saudi Arabia, Ghana, Nigeria, and South Asia, he is the connective tissue between governance frameworks and on-ground impact.",
      },
      {
        heading: "A Distinguished Consulting Career",
        body: "Namas spent close to a decade as a Partner at Deloitte India, where he led the firm's Public Sector practice and served as the Energy & Resources industry leader. Prior to that, he spent 14 years as a Partner at PwC, building and expanding the India Public Sector consulting practice from the ground up. Across both global firms, his expertise in change management and large-scale public sector reforms has transformed the operational fabric of numerous state and central government institutions.",
      },
      {
        heading: "Governance at the Highest Level",
        body: "Namas served as a distinguished member of the Kerala State Planning Board for a full five-year term (May 2021 – May 2026), advising on the state's most pressing developmental challenges and bridging the gap between economic policy and grassroots implementation.",
      },
      {
        heading: "Academic & Research Foundation",
        body: "Namas holds a Master's in Industrial Management from IIT Madras and a Master's in Social Science. He serves as a Trustee of the Foundation for Agrarian Studies and was earlier a Trustee at the MS Swaminathan Research Foundation, reflecting his commitment to evidence-based policy and multidisciplinary research.",
      },
      {
        heading: "The Mount Judi Ventures Edge",
        body: "At Mount Judi Ventures, Namas serves as a General Partner, translating decades of policy, regulatory, and infrastructure experience into actionable intelligence for portfolio companies. In an era where businesses increasingly intersect with government frameworks—whether through public-private partnerships, infrastructure projects, or regulatory compliance—he offers an irreplaceable strategic advantage.",
      },
      {
        heading: "Beyond the Boardroom",
        body: "Namas is the quiet force multiplier every ambitious founder needs. His ability to anticipate policy shifts, regulatory bottlenecks, and execution pitfalls ensures that Mount Judi Ventures invests not just in great ideas, but in ventures built to thrive within the real-world systems that govern society.",
      },
    ],
    focus: ["Public Policy", "Infrastructure", "Energy & Resources", "Government Advisory"],
    timeline: [
      { company: "PwC", role: "Partner – India Public Sector Consulting", years: "14 years" },
      {
        company: "Deloitte India",
        role: "Partner – Public Sector & Energy Lead",
        years: "~10 years",
      },
      { company: "Kerala State Planning Board", role: "Member", years: "May 2021 – May 2026" },
      { company: "SP Robotic Works", role: "Director", years: "2021 – Present" },
      { company: "Mount Judi Ventures", role: "General Partner", years: "Present" },
    ],
    notable: [
      "40+ years across India, Middle East, Africa & South Asia",
      "Trustee, Foundation for Agrarian Studies",
      "Earlier Trustee, MS Swaminathan Research Foundation",
      "IIT Madras alumnus",
    ],
  },
  {
    slug: "kazi-arif-zaman",
    name: "Kazi Arif Zaman",
    role: "General Partner",
    photo: kaziPhoto,
    linkedin: "https://www.linkedin.com/in/kaziz",
    based: "Bengaluru, India",
    summary:
      "A career private equity and investment banking professional who has successfully deployed over USD 200 million across venture and growth deals.",
    intro:
      "A career private equity and investment banking professional who has successfully deployed over USD 200 million across venture and growth deals.",
    bio: [
      "With nearly 30 years of experience spanning private equity, venture capital, and investment banking, Kazi Arif Zaman brings comprehensive mastery of the entire deal lifecycle to Mount Judi Ventures. He has led PE investments aggregating over USD 200 million across sectors including business services, consumer services, renewable energy, telecoms, industrials, manufacturing, and retail. His ability to execute across diverse deal genres—buy-outs, cross-border carve-outs, roll-ups, minority later-stage growth capital, early-stage, and platform investments—gives Mount Judi Ventures an unparalleled strategic advantage.",
      "Kazi is currently a Co-Founder at Translation Endeavors, a seed-stage deeptech investment programme catalysing the translation of scientific excellence from India's premier academic institutions into scalable ventures.",
      "Kazi served as Managing Director, Private Equity at Everstone Capital for over nine years, driving mid-market investment strategy. Prior to that, he was an Associate Director at ICICI Venture (2005–2007), at the time India's largest domestic private equity fund manager by AUM. His earlier decade on the sell-side with ANZ Investment Bank / ANZ Grindlays Bank gave him deep expertise in deal execution and transaction structuring.",
      "Kazi serves on the Investment Committee of Mount Judi Ventures and on the Board of Directors of Ascentios Advisors, which acts as Investment Manager to two Category II AIFs registered with SEBI.",
      "Kazi holds a PGDM from IIM Ahmedabad (1996) and a B.Tech with Honours in Electrical Engineering from IIT Kharagpur (1994). He has been a CFA Charterholder since 2001 and served as a Founder Director of the CFA Society India (2005–06). He has also completed the NISM-Series-XIX-C certification for alternative asset managers under SEBI regulations.",
      "At Mount Judi Ventures, Kazi brings the full weight of his institutional experience, deal-making versatility, and regulatory knowledge to the firm's portfolio. His ability to navigate the entire venture lifecycle—from seed-stage deeptech to later-stage growth—ensures that Mount Judi Ventures can support founders at every critical juncture. His extensive network and nuanced understanding of transaction structuring provide portfolio companies with a decisive edge in fundraising, M&A, and strategic exits. Kazi is the steady hand every ambitious founder seeks—a partner who has navigated every market cycle and understands that true value creation requires patience, discipline, and strategic foresight.",
    ],
    bioSections: [
      {
        heading: "The Capital Architect: Orchestrating Value Across the Investment Spectrum",
        body: "With nearly 30 years of experience spanning private equity, venture capital, and investment banking, Kazi Arif Zaman brings comprehensive mastery of the entire deal lifecycle to Mount Judi Ventures. He has led PE investments aggregating over USD 200 million across sectors including business services, consumer services, renewable energy, telecoms, industrials, manufacturing, and retail. His ability to execute across diverse deal genres—buy-outs, cross-border carve-outs, roll-ups, minority later-stage growth capital, early-stage, and platform investments—gives Mount Judi Ventures an unparalleled strategic advantage.",
      },
      {
        heading: "The DeepTech Catalyser",
        body: "Kazi is currently a Co-Founder at Translation Endeavors, a seed-stage deeptech investment programme catalysing the translation of scientific excellence from India's premier academic institutions into scalable ventures.",
      },
      {
        heading: "A Legacy of Institutional Excellence",
        body: "Kazi served as Managing Director, Private Equity at Everstone Capital for over nine years, driving mid-market investment strategy. Prior to that, he was an Associate Director at ICICI Venture (2005–2007), at the time India's largest domestic private equity fund manager by AUM. His earlier decade on the sell-side with ANZ Investment Bank / ANZ Grindlays Bank gave him deep expertise in deal execution and transaction structuring.",
      },
      {
        heading: "Governance & Fiduciary Stewardship",
        body: "Kazi serves on the Investment Committee of Mount Judi Ventures and on the Board of Directors of Ascentios Advisors, which acts as Investment Manager to two Category II AIFs registered with SEBI.",
      },
      {
        heading: "Foundation of Academic Rigour",
        body: "Kazi holds a PGDM from IIM Ahmedabad (1996) and a B.Tech with Honours in Electrical Engineering from IIT Kharagpur (1994). He has been a CFA Charterholder since 2001 and served as a Founder Director of the CFA Society India (2005–06). He has also completed the NISM-Series-XIX-C certification for alternative asset managers under SEBI regulations.",
      },
      {
        heading: "The Mount Judi Ventures Edge",
        body: "At Mount Judi Ventures, Kazi brings the full weight of his institutional experience, deal-making versatility, and regulatory knowledge to the firm's portfolio. His ability to navigate the entire venture lifecycle—from seed-stage deeptech to later-stage growth—ensures that Mount Judi Ventures can support founders at every critical juncture. His extensive network and nuanced understanding of transaction structuring provide portfolio companies with a decisive edge in fundraising, M&A, and strategic exits. Kazi is the steady hand every ambitious founder seeks—a partner who has navigated every market cycle and understands that true value creation requires patience, discipline, and strategic foresight.",
      },
    ],
    focus: ["Private Equity & VC", "DeepTech", "Transaction Structuring", "AIF Governance"],
    timeline: [
      { company: "ANZ Investment Bank / Grindlays", role: "Investment Banking", years: "10 years" },
      { company: "ICICI Venture", role: "Associate Director", years: "2005 – 2007" },
      { company: "Everstone Capital", role: "Managing Director, Private Equity", years: "9+ years" },
      { company: "Translation Endeavors", role: "Co-Founder", years: "Present" },
      { company: "Mount Judi Ventures", role: "General Partner & IC Member", years: "Present" },
    ],
    notable: [
      "USD 200M+ PE investments led",
      "IIM Ahmedabad (1996) & IIT Kharagpur (1994)",
      "CFA Charterholder & Founder Director, CFA Society India",
      "Director, Ascentios Advisors & NISM-Series-XIX-C certified",
    ],
  },
  {
    slug: "baraka-khan-family-office",
    name: "Baraka Khan Family Office",
    role: "Anchor Investor",
    photo: barakaPhoto,
    based: "London · Dubai · South Asia",
    summary:
      "Bringing sovereign-grade capital, cross-border strategic expertise, and deep financial knowledge to bridge the Gulf, the UK, and the subcontinent.",
    intro:
      "Bringing sovereign-grade capital, cross-border strategic expertise, and deep financial knowledge to bridge the Gulf, the UK, and the subcontinent.",
    bio: [
      "Baraka Khan Family Office represents a powerful presence within Mount Judi Ventures. Established by Mr. Iqbal Khan—the pioneering Founding CEO of HSBC Amanah and a Board Member and CEO of Fajr Capital—the Family Office brings a legacy of institutional leadership, deep finance expertise, and an extensive network spanning the Middle East, the UK, and South Asia. At Mount Judi Ventures, the Family Office is represented by Ms. Somaiya Khan Piachaud and Mr. Mohammed Iqbal Khan, who serve as General Partners.",
      "Somaiya is a United Kingdom-based professional with a background spanning finance, media, and community work. She served as General Factotum at PMB Capital Limited (2015–2018) and as a Research Analyst at Edmond de Rothschild (LCF Rothschild) (2012–2015). Earlier, she was Deputy Director at the Muslim Institute (2010) and Features Editor at Emel Media (2008–2009). She holds a BA in Classics with English from King's College London.",
      "Based in London, Mohammed serves as the Head of Business Development MENA at TTB Partners. For Mount Judi, he focuses on internationalising suitable portfolio companies in the Middle East. He was previously Product Commercialisation Officer at Notamvis. Mohammed holds a BSc (Hons) in Economics from the University of Warwick.",
      "Together, Somaiya and Mohammed embody the Family Office's commitment to ethical, cross-border investing. Their combined expertise in finance, research, business development, and community engagement ensures that Mount Judi Ventures can support founders not just in India, but across the Gulf, the UK, and beyond—building truly global ventures rooted in sound governance and strategic capital.",
    ],
    bioSections: [
      {
        heading: "The Cross-Border Catalysts: Bridging Continents, Building Bridges",
        body: "Baraka Khan Family Office represents a powerful presence within Mount Judi Ventures. Established by Mr. Iqbal Khan—the pioneering Founding CEO of HSBC Amanah and a Board Member and CEO of Fajr Capital—the Family Office brings a legacy of institutional leadership, deep finance expertise, and an extensive network spanning the Middle East, the UK, and South Asia. At Mount Judi Ventures, the Family Office is represented by Ms. Somaiya Khan Piachaud and Mr. Mohammed Iqbal Khan, who serve as General Partners.",
      },
      {
        heading: "Somaiya Khan Piachaud",
        body: "Somaiya is a United Kingdom-based professional with a background spanning finance, media, and community work. She served as General Factotum at PMB Capital Limited (2015–2018) and as a Research Analyst at Edmond de Rothschild (LCF Rothschild) (2012–2015). Earlier, she was Deputy Director at the Muslim Institute (2010) and Features Editor at Emel Media (2008–2009). She holds a BA in Classics with English from King's College London.",
      },
      {
        heading: "Mohammed Iqbal Khan",
        body: "Based in London, Mohammed serves as the Head of Business Development MENA at TTB Partners. For Mount Judi, he focuses on internationalising suitable portfolio companies in the Middle East. He was previously Product Commercialisation Officer at Notamvis. Mohammed holds a BSc (Hons) in Economics from the University of Warwick.",
      },
      {
        body: "Together, Somaiya and Mohammed embody the Family Office's commitment to ethical, cross-border investing. Their combined expertise in finance, research, business development, and community engagement ensures that Mount Judi Ventures can support founders not just in India, but across the Gulf, the UK, and beyond—building truly global ventures rooted in sound governance and strategic capital.",
      },
    ],
    focus: [
      "Sovereign-Grade Capital",
      "Cross-Border Strategy",
      "Gulf · UK · Subcontinent",
      "Ethical Investing",
    ],
    notable: [
      "Founded by Mr. Iqbal Khan (Founding CEO, HSBC Amanah & CEO, Fajr Capital)",
      "Ms. Somaiya Khan Piachaud (General Partner)",
      "Mr. Mohammed Iqbal Khan (General Partner)",
    ],
  },
];

export const advisoryBoard: GeneralPartner[] = [
  {
    slug: "geoff-woolley",
    name: 'Geoff "Chester" Woolley',
    role: "Advisory Board",
    photo: geoffPhoto,
    linkedin: "https://www.linkedin.com/in/geoff-woolley-b0665",
    based: "San Francisco, USA",
    summary: "Founding Partner of Patamar Capital and a pioneer of the venture debt asset class.",
    intro:
      "A venture capital pioneer who has managed over USD 2 billion across the US, Europe and Asia, and helped create venture debt as an asset class.",
    bio: [
      'Geoff "Chester" Woolley has been active in venture capital for over 30 years, founding several venture funds across the US, Europe and Asia and managing more than USD 2 billion in investment capital.',
      "As Founding Partner of Dominion Ventures and European Venture Partners (later Kreos Capital), he pioneered venture debt, investing debt and equity into more than 400 companies.",
      "He joined Patamar Capital as a Founding Partner, where the firm focuses on impact venture investing across South and Southeast Asia.",
      "He is also Chairman and co-founder of University Impact, a student-run impact venture firm, and advises Mount Judi Ventures on fund strategy and global market access.",
    ],
    focus: ["Venture Debt", "Impact Investing", "Fund Strategy", "Global Markets"],
    timeline: [
      { company: "Dominion Ventures", role: "Founding Partner", years: "Prior" },
      {
        company: "European Venture Partners / Kreos Capital",
        role: "Founding Partner",
        years: "Prior",
      },
      { company: "Patamar Capital", role: "Founding Partner", years: "2009 – Present" },
      { company: "University Impact", role: "Chairman & Co-founder", years: "Present" },
    ],
    notable: ["USD 2B+ capital managed", "400+ companies backed", "Venture debt pioneer"],
  },
  {
    slug: "sridhar-mitta",
    name: "Dr. Sridhar Mitta",
    role: "Advisory Board",
    photo: sridharPhoto,
    linkedin: "https://www.linkedin.com/in/sridhar-mitta",
    based: "Bengaluru, India",
    summary: "Wipro's first employee and first CTO; founder of e4e and NextWealth.",
    intro:
      "The technologist who helped Azim Premji take Wipro into computing, and has spent five decades building India's technology and entrepreneurship ecosystem.",
    bio: [
      "Dr. Sridhar Mitta has more than 50 years of experience across technology, business, entrepreneurship and social impact in the Indian IT industry.",
      "He was Wipro's first employee when the company entered the computer industry in 1980, and served 20 years as its first Chief Technology Officer and President of Technology Divisions, leading R&D that designed computing systems suited to Indian conditions.",
      "He later founded EnThink Inc. as CEO and e4e Labs as Founder and Managing Director, an incubation and venture-building platform for early technology companies.",
      "He is Founder and Chief Mentor of NextWealth Entrepreneurs, a rural impact-sourcing company, and a recipient of the Dataquest Lifetime Achievement Award. He advises Mount Judi Ventures on technology and deep-tech diligence.",
    ],
    focus: ["Deep Tech", "Product Engineering", "Incubation", "Impact Sourcing"],
    timeline: [
      {
        company: "Wipro",
        role: "First CTO & President, Technology Divisions",
        years: "1980 – 2000",
      },
      { company: "EnThink Inc.", role: "Founder & CEO", years: "Prior" },
      { company: "e4e Labs", role: "Founder & Managing Director", years: "Prior" },
      {
        company: "NextWealth Entrepreneurs",
        role: "Founder & Chief Mentor",
        years: "2008 – Present",
      },
    ],
    notable: [
      "Wipro's first employee and first CTO",
      "Dataquest Lifetime Achievement Award",
      "50+ years in Indian IT",
    ],
  },
  {
    slug: "sunil-kolangara",
    name: "Sunil Kolangara",
    role: "Advisory Board",
    photo: sunilPhoto,
    linkedin: "https://www.linkedin.com/in/sunil-kolangara-902aa91",
    based: "Bengaluru, India",
    summary: "Venture Partner and IC Member at Ascent Capital; 17 years in private equity.",
    intro:
      "A career private equity investor who spent 17 years across three Ascent Capital funds and now advises on venture investment decisions.",
    bio: [
      "Sunil Kolangara is an experienced finance professional with a track record across Indian capital markets, IT, venture capital and private equity.",
      "He served as Investment Partner at Ascent Capital for 17 years across three private equity funds, and continues with the firm as an Investment Committee member and Venture Partner.",
      "He has backed around 25 companies as an investor, including Unicent, Newgen Software Technologies and Forefield, with particular interest in healthcare and consumer technology.",
      "He advises Mount Judi Ventures on portfolio construction, corporate finance and fundraising strategy.",
    ],
    focus: ["Private Equity", "Portfolio Construction", "Healthcare", "Corporate Finance"],
    timeline: [
      { company: "Ascent Capital", role: "Investment Partner", years: "2003 – 2020" },
      { company: "Ascent Capital", role: "IC Member & Venture Partner", years: "2020 – Present" },
      { company: "Mount Judi Ventures", role: "Advisory Board", years: "Present" },
    ],
    notable: [
      "17 years across three PE funds",
      "~25 companies backed",
      "Healthcare and consumer focus",
    ],
  },
];

export const investmentCommittee: GeneralPartner[] = [];

export function getMemberBySlug(slug: string) {
  return team.find((m) => m.slug === slug);
}

export function getAdjacentMembers(slug: string) {
  const i = team.findIndex((m) => m.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined };
  const prev = i > 0 ? team[i - 1] : team[team.length - 1];
  const next = i < team.length - 1 ? team[i + 1] : team[0];
  return { prev, next };
}
