import HiringLink from "../../components/HiringLink";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import portrait from "../../assets/images/founder.jpg";
import companyPortrait from "../../assets/images/rakib-180.png";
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
          <a href="https://rakib-surma.github.io/">Academic profile ↗</a>
          <a href="https://www.linkedin.com/in/rakib-surma/">LinkedIn ↗</a>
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
