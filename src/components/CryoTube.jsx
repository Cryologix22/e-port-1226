function CryoTube() {
  return (
    <div className="cryo-tube">
      <div className="cryo-tube__casing">
        <div className="cryo-tube__core">
          <span className="cryo-wisp wisp--one" />
          <span className="cryo-wisp wisp--two" />
          <span className="cryo-wisp wisp--three" />
        </div>
      </div>
      <span className="cryo-tube__coupling coupling--top" />
      <span className="cryo-tube__coupling coupling--bottom" />
    </div>
  );
}

export default CryoTube;
