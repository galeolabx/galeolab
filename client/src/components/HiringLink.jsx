export default function HiringLink({ className, onClick }) {
  const applicationUrl = import.meta.env.VITE_HIRING_URL;
  if (!applicationUrl?.startsWith("https://")) {
    return <span className="hiring-label">We're Hiring</span>;
  }
  return (
    <a className={className} onClick={onClick} href={applicationUrl}>
      We're Hiring
    </a>
  );
}
