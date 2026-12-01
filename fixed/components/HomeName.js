import ScrambleText from './ScrambleText';

const NAME = '[Kaixin Elliot Zhou]';

export default function HomeName() {
  return (
    <h1 className="name">
      <span className="name-glitch">
        <ScrambleText as="span">{NAME}</ScrambleText>
        <span className="name-glitch__slice name-glitch__slice--top" aria-hidden="true">{NAME}</span>
        <span className="name-glitch__slice name-glitch__slice--bottom" aria-hidden="true">{NAME}</span>
      </span>
    </h1>
  );
}
