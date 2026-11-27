export default function PageHeader(props) {
  return (
    <>
      <div className="py-4 mb-4 border-bottom">
        <h1 className="display-6 mb-1">{props.text}</h1>
        {props.subtext && <p className="lead text-muted mb-0">{props.subtext}</p>}
      </div>
    </>
  );
}