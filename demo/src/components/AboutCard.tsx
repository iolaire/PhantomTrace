import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../theme';
type Props = {
  name: string;
  photo: string;
  lines: string[];
  heading: string;
  entries: {event: string; project: string}[];
};
/** The "about me" slide: photo, a short bio and the list of hackathon entries. Text comes from scenes.json. */
export const AboutCard = ({name, photo, lines, heading, entries}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rise = spring({frame, fps, config: {damping: 200}, durationInFrames: 30});
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        paddingBottom: 150,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 90,
        fontFamily: theme.font,
        color: theme.text,
        opacity: interpolate(rise, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(rise, [0, 1], [30, 0])}px)`,
      }}
    >
      <Img
        src={staticFile(photo)}
        style={{width: 420, height: 420, objectFit: 'cover', borderRadius: 210, border: `6px solid ${theme.accent}`}}
      />
      <div style={{maxWidth: 1000, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -1}}>{name}</div>
        {lines.map((line) => (
          <div key={line} style={{fontSize: 32, color: theme.muted}}>
            {line}
          </div>
        ))}
        <div style={{fontSize: 34, color: theme.accent, marginTop: 24, fontWeight: 700}}>{heading}</div>
        {entries.map((entry) => (
          <div key={entry.event + entry.project} style={{fontSize: 30}}>
            <span style={{color: theme.muted}}>{entry.event}: </span>
            {entry.project}
          </div>
        ))}
      </div>
    </div>
  );
};
