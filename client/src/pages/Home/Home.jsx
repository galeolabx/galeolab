import HiringLink from "../../components/HiringLink";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import portrait from "../../assets/images/founder.jpg";
import companyPortrait from "../../assets/images/rakib-180.png";
import profileIcon from "../../assets/images/rakib-16.png";
import "./site.css";

const platform = [
  [
    "CAD & geometry",
    "Define the part, its dimensions and the features that can change.",
  ],
  [
    "Simulation",
    "Set boundary conditions for fluid flow or structural loads, then check the mesh.",
  ],
  [
    "AI engineering copilot",
    "Review assumptions and identify inputs that need an engineer’s attention.",
  ],
  [
    "Design optimization",
    "Compare design changes against constraints such as mass, stress or drag.",
  ],
];
const solutions = [
  [
    "Mechanical engineering",
    "Where can a part lose weight while staying within its stress and deflection limits?",
  ],
  [
    "Aerospace",
    "How does a change in wing geometry affect lift and drag at the same flight conditions?",
  ],
  [
    "Manufacturing",
    "Can the design meet performance targets with the available materials and tooling?",
  ],
];
function Access() {
  return (
    <Link className="join" to="/early-access">
      Join Waitlist <span aria-hidden="true">↗</span>
    </Link>
  );
}
const founderLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rakib-surma/",
    path: "M2 2h20v20H2zM5 9h3v10H5zm1.5-4.8a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5M10 9v10h3v-5.4c0-2.7 3.3-3 3.3 0V19h3v-6.2c0-4.7-4.5-4.9-6.3-2.5V9z",
  },
  {
    label: "Email",
    href: "mailto:rakib.albatross@gmail.com",
    path: "M1 5a2 2 0 0 1 2-1h18q1.5 0 2 1L12 13zm0 2.5 11 8 11-8V18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2Z",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?view_op=new_profile&hl=en",
    path: "M0 8 12 3l12 5-12 5zM5 12l7 3 7-3v5q-7 5-14 0zm-3-2h1v7l1 3H0l2-3z",
  },
  {
    label: "X",
    href: "https://x.com/rakibsurma",
    path: "M2 2h6.5l5.1 6.9L19.5 2H22l-7.3 8.4L22.8 22h-6.5l-5.7-7.8L3.8 22H1.3l8.2-9.3zm3.5 1.8 11.7 16.4h2L7.5 3.8z",
  },
  {
    label: "Facebook",
    href: "https://web.facebook.com/rakib.surma/",
    path: "M22.8 12a10.8 10.8 0 1 0-12.7 10.6V15H7.4v-3h2.7V9.6c0-3.2 1.9-4.7 4.6-4.7q1.5 0 2.6.3v2.9h-1.7c-1.4 0-1.8.7-1.8 1.9v2h3.4l-.5 3h-2.9v7.6a10.8 10.8 0 0 0 9-10.6",
  },
];

function FounderLinks() {
  return (
    <div className="founderLinks">
      <a
        href="https://rakib-surma.github.io/"
        aria-label="Academic profile"
        title="Academic profile"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={profileIcon} width="16" height="16" alt="" />
      </a>
      {founderLinks.map(({ label, href, path }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          target={href.startsWith("https:") ? "_blank" : undefined}
          rel="noopener noreferrer"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={path} fillRule={label === "LinkedIn" || label === "X" ? "evenodd" : "nonzero"} />
          </svg>
        </a>
      ))}
    </div>
  );
}

function Founder({ company = false }) {
  return (
    <section className="wrap founder">
      <img src={company ? companyPortrait : portrait} loading="lazy" alt="Md Rakibul Islam" />
      <div>
        <small>Founder</small>
        {company ? (
          <>
            <h2>MD RAKIBUL ISLAM (RAKIB)</h2>
            <p><strong>Founder &amp; Research Lead, GaleoLab.</strong></p>
            <p>
              I lead Scientific AI and Computational Aerospace Research at
              GaleoLab. We’re building AI-integrated engineering software grounded
              in computational physics and high-performance computing.
            </p>
            <p>
              My research focuses on computational fluid dynamics (CFD),
              aerothermodynamics, turbulence, and high-speed flows. I’m
              particularly interested in how AI can accelerate simulations and
              advance engineering design.
            </p>
          </>
        ) : (
          <>
            <h2>Md Rakibul Islam (Rakib)</h2>
            <p>Mechanical Design & Simulation Engineer</p>
            <p>
              Rakib founded GaleoLab to bring design and simulation closer together.
              His interests include computational fluid dynamics, finite element
              analysis and design optimization.
            </p>
          </>
        )}
        <div className="actions">
          {company ? <FounderLinks /> : (
            <>
              <a href="https://rakib-surma.github.io/">Academic profile ↗</a>
              <a href="https://www.linkedin.com/in/rakib-surma/">LinkedIn ↗</a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
function Topics({ type, detail }) {
  const isPlatform = type === "platform";
  const Heading = detail ? "h1" : "h2";
  return (
    <section className={"topics " + type}>
      <div className="wrap">
        <small>{isPlatform ? "Platform" : "Solutions"}</small>
        <Heading>
          {isPlatform
            ? "From geometry to design decisions."
            : "Engineering questions by discipline."}
        </Heading>
        {detail && (
          <p>
            {isPlatform
              ? "Our planned workflow connects a CAD model to the assumptions, calculations and design comparisons behind it."
              : "These are the design questions guiding development at GaleoLab."}
          </p>
        )}
        <div className="topicsGrid">
          {(isPlatform ? platform : solutions).map(([title, copy], i) => (
            <article key={title}>
              {isPlatform && <small>0{i + 1}</small>}
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        {!detail && <Link to={"/" + type}>Explore {type} →</Link>}
      </div>
    </section>
  );
}
function Research({ detail }) {
  const Heading = detail ? "h1" : "h2";
  return (
    <section className="wrap science">
      <small>Research</small>
      <Heading>AI for computational engineering</Heading>
      <p>
        Our research interests span fluid dynamics, structural mechanics and
        numerical methods for design optimization.
      </p>
      {detail ? (
        <p>
          One question guides this work. How can AI help engineers compare
          designs while keeping the assumptions and limits of each simulation
          visible?
        </p>
      ) : (
        <Link to="/research">Explore research →</Link>
      )}
    </section>
  );
}
function Waitlist() {
  const { user } = useAuth();
  function draft(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      "Please add me to the GaleoLab early access waitlist.",
      "Interest: " + data.get("interest"),
      "Product updates: " + (data.has("updates") ? "Yes" : "No"),
    ].join("\r\n");
    window.location.href =
      "mailto:galeolab@gmail.com?subject=GaleoLab%20early%20access&body=" +
      encodeURIComponent(body);
  }
  return (
    <section className="wrap narrow">
      <small>Early access · Step 1</small>
      <h1>Join the waitlist</h1>
      <p>
        Choose your interest, then send the draft from the email address you
        want us to contact. You don’t need an account.
      </p>
      <form onSubmit={draft}>
        <label htmlFor="interest">Engineering interest</label>
        <select id="interest" name="interest" required defaultValue="">
          <option value="" disabled>
            Select an area
          </option>
          {[
            "CAD and design",
            "CFD and aerodynamics",
            "FEA and structures",
            "Manufacturing",
            "AI for engineering",
            "Other",
          ].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <label>
          <input type="checkbox" name="updates" /> Also email me product updates
        </label>
        <button className="join">Open email draft ↗</button>
      </form>
      <p>
        Nothing is sent automatically. If your mail app doesn’t open, email your
        interest to <a href="mailto:galeolab@gmail.com">galeolab@gmail.com</a>.
      </p>
      <Link to="/privacy">Privacy</Link>
      <h2>Step 2 · Complete your profile</h2>
      <p>
        When invited, use the same email to set up your profile and select your
        engineering interests.
      </p>
      <Link to={user ? "/profile" : "/signup"}>Complete profile →</Link>
    </section>
  );
}
export default function Home({ page = "home" }) {
  let content;
  if (page === "home")
    content = (
      <>
        <header className="wrap intro">
          <h1>Engineering, Accelerated by AI.</h1>
          <p>
            We’re building a platform that connects CAD, simulation and design
            optimization for mechanical, aerospace and manufacturing engineers.
          </p>
          <div className="actions">
            <HiringLink className="outline" />
            <Access />
            <Link className="outline" to="/platform">
              Explore platform
            </Link>
          </div>
        </header>
        <Topics type="platform" />
        <Topics type="solutions" />
        <Research />
        <Founder />
      </>
    );
  else if (page === "platform" || page === "solutions")
    content = <Topics type={page} detail />;
  else if (page === "research") content = <Research detail />;
  else if (page === "early-access") content = <Waitlist />;
  else if (page === "company")
    content = (
      <>
        <section className="wrap narrow">
          <small>Company</small>
          <h1>About GaleoLab</h1>
          <p>
            We’re building AI tools to help engineers trace a design decision
            back to its geometry, assumptions and simulation results.
          </p>
          <Link to="/contact">Contact GaleoLab →</Link>
        </section>
        <Founder company />
      </>
    );
  else if (page === "privacy")
    content = (
      <section className="wrap narrow">
        <h1>Privacy</h1>
        <p>
          When you send a waitlist email, we use your address and engineering
          interest to respond about access. Product updates are optional.
        </p>
        <p>
          Accounts use Firebase Authentication. Your profile stores your email,
          phone number, engineering interests and registration status.
          Authorized GaleoLab administrators can view these details.
        </p>
        <p>
          You can edit or delete your profile in your account. For removal of
          separate email requests or to stop updates, contact{" "}
          <a href="mailto:galeolab@gmail.com">galeolab@gmail.com</a>.
        </p>
      </section>
    );
  else
    content = (
      <section className="wrap narrow">
        <h1>Contact GaleoLab</h1>
        <p>
          For engineering questions, research collaboration or account support,
          email <a href="mailto:galeolab@gmail.com">galeolab@gmail.com</a>.
        </p>
      </section>
    );
  return (
    <div className="gl">
      {content}
      {!["early-access", "privacy"].includes(page) && (
        <section className="closing">
          <h2>Interested in early access?</h2>
          <div className="actions">
            <HiringLink className="outline" />
            <Access />
          </div>
        </section>
      )}
    </div>
  );
}
