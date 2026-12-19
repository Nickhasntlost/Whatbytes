import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { appColors } from '../theme';

interface DoodleProps {
  color?: string;
}

export function SunArrowDoodle({ color = appColors.muted }: DoodleProps) {
  return (
    <Svg
      width={64}
      height={48}
      viewBox="0 0 64 48"
      fill="none"
      style={{ marginTop: -8 }}
    >
      <Circle
        cx="38"
        cy="14"
        r="5"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M38 4v3M38 21v3M28 14h3M45 14h3M31 7l2 2M43 19l2 2M45 7l-2 2M33 19l-2 2"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10 38c8-1 16-4 22-9"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M28 28l4 1-1 4"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SquigglyUnderline({
  color = appColors.muted,
  width = 108,
}: DoodleProps & { width?: number }) {
  return (
    <Svg width={width} height={8} viewBox="0 0 110 8" fill="none">
      <Path
        d="M2 5c6-3 12 3 18 0s12-3 18 0 12 3 18 0 12-3 18 0 12 3 18 0 12-3 16 0"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function StarArrowDoodle({ color = appColors.muted }: DoodleProps) {
  return (
    <Svg
      width={56}
      height={48}
      viewBox="0 0 56 48"
      fill="none"
      style={{ marginTop: -4 }}
    >
      <Path
        d="M26 6l2.5 5.5 6 .7-4.4 4.1 1.1 5.9L26 19.3l-5.2 2.9 1.1-5.9-4.4-4.1 6-.7L26 6z"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4 34c7 0 14-3 19-7"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M19 26l4 1-1 4"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SmileyArrowDoodle({ color = appColors.muted }: DoodleProps) {
  return (
    <Svg
      width={40}
      height={32}
      viewBox="0 0 40 32"
      fill="none"
      style={{ marginTop: -12 }}
    >
      <Circle
        cx="8"
        cy="20"
        r="5"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="6.5" cy="19" r="0.6" fill={color} />
      <Circle cx="9.5" cy="19" r="0.6" fill={color} />
      <Path
        d="M6.5 21.5c1 1 2.2 1 3 0"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16 20c6-2 10-7 11-14"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M24 9l3-3 2 4"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function EmptyNotepadDoodle({ color = appColors.muted }: DoodleProps) {
  return (
    <Svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <Path
        d="M13 7h14a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15 14h10M15 20h10M15 26h6"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16 7V5M24 7V5"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function FabArrowDoodle({ color = appColors.muted }: DoodleProps) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      style={{ transform: [{ translateY: 8 }] }}
    >
      <Path
        d="M4 6c8 2 14 8 18 18"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M17 21l5 3 2-5"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PencilDoodle({ color = appColors.muted }: DoodleProps) {
  return (
    <Svg
      width={56}
      height={40}
      viewBox="0 0 56 40"
      fill="none"
      style={{ marginTop: 8 }}
    >
      <Path
        d="M2 34c4 1 8-1 12 0"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M22 30l18-18 5 5-18 18-6 1 1-6z"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M37 15l5 5"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M21 31l4 4"
        stroke={color}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SparkleSunDoodle({ color = appColors.muted }: DoodleProps) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function MistyMountainBackdrop() {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 342 124"
    >
      <Defs>
        <LinearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#8A877F" />
          <Stop offset="0.55" stopColor="#65625B" />
          <Stop offset="1" stopColor="#46433E" />
        </LinearGradient>
        <LinearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#D6D1C6" stopOpacity={0.28} />
          <Stop offset="1" stopColor="#46433E" stopOpacity={0.05} />
        </LinearGradient>
        <LinearGradient id="scrimGrad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={appColors.scrim} stopOpacity={0.85} />
          <Stop offset="0.55" stopColor={appColors.scrim} stopOpacity={0.55} />
          <Stop offset="1" stopColor={appColors.scrim} stopOpacity={0.35} />
        </LinearGradient>
      </Defs>

      <Rect x="0" y="0" width="342" height="124" fill="url(#skyGrad)" />
      {/* Distant ridges */}
      <Path
        d="M0 78 L58 46 L112 68 L178 32 L248 64 L302 40 L342 58 L342 124 L0 124 Z"
        fill="#53504A"
      />
      {/* Soft valley mist */}
      <Rect x="0" y="54" width="342" height="44" fill="url(#mistGrad)" />
      {/* Midground ridges */}
      <Path
        d="M0 94 L72 64 L138 84 L214 52 L286 78 L342 62 L342 124 L0 124 Z"
        fill="#393732"
      />
      {/* Foreground ridge */}
      <Path
        d="M0 108 L92 86 L168 102 L252 78 L342 96 L342 124 L0 124 Z"
        fill="#282622"
      />
      {/* Editorial scrim matching 03_task_list */}
      <Rect x="0" y="0" width="342" height="124" fill="url(#scrimGrad)" />
    </Svg>
  );
}
