import React from 'react';
import { Platform, StyleSheet, Text as RNText, TextProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { useTheme } from '../hooks/useTheme';

type ColorKey = 'primary'|'secondary'|'tertiary'|'black'|'white'|'gray'|'danger'|'warning'|'success'|'info';

type Props = TextProps & {
  id?: string;
  center?: boolean;
  gradient?: string[];            // e.g., ['#34d399','#60a5fa','#a78bfa']
  color?: string;
  opacity?: number;

  // predefined color booleans (maps to theme.colors)
  primary?: boolean; secondary?: boolean; tertiary?: boolean;
  black?: boolean; white?: boolean; gray?: boolean;
  danger?: boolean; warning?: boolean; success?: boolean; info?: boolean;

  size?: number;
  bold?: boolean;
  semibold?: boolean;
  weight?: TextProps['style'] extends (infer T)[] ? never : any;

  h1?: boolean; h2?: boolean; h3?: boolean; h4?: boolean; h5?: boolean; p?: boolean;
  font?: string;
  align?: 'auto'|'left'|'right'|'center'|'justify';
  transform?: 'none'|'capitalize'|'uppercase'|'lowercase';
  lineHeight?: number;
  position?: 'absolute'|'relative';

  right?: number; left?: number; top?: number; bottom?: number;

  start?: { x: number; y: number };
  end?: { x: number; y: number };

  marginBottom?: number; marginTop?: number; marginHorizontal?: number; marginVertical?: number;
  marginRight?: number; marginLeft?: number;
  paddingBottom?: number; paddingTop?: number; paddingHorizontal?: number; paddingVertical?: number;
  paddingRight?: number; paddingLeft?: number;
};

const Typography: React.FC<Props> = (props) => {
  const {
    id = 'Text',
    children,
    style,
    center, gradient, color, opacity,
    primary, secondary, tertiary, black, white, gray, danger, warning, success, info,
    size, bold, semibold, weight,
    h1, h2, h3, h4, h5, p,
    font, align, transform, lineHeight, position,
    right, left, top, bottom,
    start, end,
    marginBottom, marginTop, marginHorizontal, marginVertical,
    marginRight, marginLeft, paddingBottom, paddingTop, paddingHorizontal, paddingVertical,
    paddingRight, paddingLeft,
    ...rest
  } = props;

  const { colors, sizes, lines, weights, fonts } = useTheme();

  const colorKey: ColorKey | null =
    primary ? 'primary' :
    secondary ? 'secondary' :
    tertiary ? 'tertiary' :
    black ? 'black' :
    white ? 'white' :
    gray ? 'gray' :
    danger ? 'danger' :
    warning ? 'warning' :
    success ? 'success' :
    info ? 'info' :
    null;

  const textColor = color ?? (colorKey ? colors?.[colorKey] : undefined);

  const textStyles = StyleSheet.flatten([
    style,
    {
      color: colors.text,
      fontSize: sizes.text,
      lineHeight: lines.text,
      fontWeight: weights.text,
      fontFamily: fonts.text,
      ...(textColor && { color: textColor }),
      ...(h1 && { fontSize: sizes.h1, lineHeight: lines.h1, fontWeight: weights.h1, fontFamily: fonts.h1 }),
      ...(h2 && { fontSize: sizes.h2, lineHeight: lines.h2, fontWeight: weights.h2, fontFamily: fonts.h2 }),
      ...(h3 && { fontSize: sizes.h3, lineHeight: lines.h3, fontWeight: weights.h3, fontFamily: fonts.h3 }),
      ...(h4 && { fontSize: sizes.h4, lineHeight: lines.h4, fontWeight: weights.h4, fontFamily: fonts.h4 }),
      ...(h5 && { fontSize: sizes.h5, lineHeight: lines.h5, fontWeight: weights.h5, fontFamily: fonts.h5 }),
      ...(p &&  { fontSize: sizes.p,  lineHeight: lines.p,  fontWeight: weights.p,  fontFamily: fonts.p  }),
      ...(marginBottom && { marginBottom }),
      ...(marginTop && { marginTop }),
      ...(marginHorizontal && { marginHorizontal }),
      ...(marginVertical && { marginVertical }),
      ...(marginRight && { marginRight }),
      ...(marginLeft && { marginLeft }),
      ...(paddingBottom && { paddingBottom }),
      ...(paddingTop && { paddingTop }),
      ...(paddingHorizontal && { paddingHorizontal }),
      ...(paddingVertical && { paddingVertical }),
      ...(paddingRight && { paddingRight }),
      ...(paddingLeft && { paddingLeft }),
      ...(center && { textAlign: 'center' }),
      ...(align && { textAlign: align }),
      ...(bold && { fontFamily: fonts.bold }),
      ...(semibold && { fontFamily: fonts.semibold }),
      ...(weight && { fontWeight: weight }),
      ...(transform && { textTransform: transform }),
      ...(font && { fontFamily: font }),
      ...(size && { fontSize: size }),
      ...(color && { color }),
      ...(opacity && { opacity }),
      ...(lineHeight && { lineHeight }),
      ...(position && { position }),
      ...(right !== undefined && { right }),
      ...(left !== undefined && { left }),
      ...(top !== undefined && { top }),
      ...(bottom !== undefined && { bottom }),
    },
  ]);

  const gradientHeight =
    Number((textStyles as any)?.lineHeight || (textStyles as any)?.fontSize || 0) +
    Number(
      (textStyles as any)?.marginVertical ||
      (textStyles as any)?.marginTop ||
      (textStyles as any)?.marginBottom ||
      0
    );

  const textID = Platform.OS === 'android' ? { accessibilityLabel: props.id ?? 'Text' } : { testID: props.id ?? 'Text' };

  // Web fallback: MaskedView doesn’t work on web
  if (gradient && Platform.OS !== 'web') {
    return (
      <MaskedView
        maskElement={
          <RNText {...textID} {...rest} style={textStyles}>
            {children}
          </RNText>
        }>
        <LinearGradient
          colors={gradient}
          start={start ?? { x: 0, y: 0 }}
          end={end ?? { x: 0.2, y: 0 }}
          style={{ flex: 1, height: gradientHeight, flexWrap: 'wrap' }}
        />
      </MaskedView>
    );
  }

  return (
    <RNText {...textID} {...rest} style={textStyles}>
      {children}
    </RNText>
  );
};

export default React.memo(Typography);
