import React from 'react';
import {
  Modal as RNModal,
  Platform,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  View,
  type ModalProps as RNModalProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from './../hooks/useTheme';
import Block from './Block';
import Button from './Button';
import Image from './Image';
import Text from './Text';

export type AppModalProps = Omit<RNModalProps, 'transparent' | 'children' | 'onRequestClose'> & {
  id?: string;
  /** Optional title shown in a header row */
  title?: string;
  /** Called when user requests close (X button, backdrop, Android back) */
  onRequestClose: () => void;
  /** Apply extra styles to the inner card container */
  contentStyle?: StyleProp<ViewStyle>;
  /** Close when tapping the dark backdrop */
  closeOnBackdropPress?: boolean;
  children?: React.ReactNode;
};

const Modal: React.FC<AppModalProps> = ({
  id = 'Modal',
  title,
  onRequestClose,
  contentStyle,
  closeOnBackdropPress = true,
  animationType = 'slide',
  visible,
  ...props
}) => {
  const { assets, colors, sizes } = useTheme();

  // map id to a11y/testing attr
  const modalID = Platform.OS === 'android' ? { accessibilityLabel: id } : { testID: id };

  return (
    <RNModal
      {...modalID}
      {...props}
      visible={!!visible}
      transparent
      animationType={animationType}
      onRequestClose={onRequestClose}
    >
      {/* Backdrop */}
      <Pressable
        style={styles.backdrop}
        onPress={closeOnBackdropPress ? onRequestClose : undefined}
      >
        {/* Stop backdrop press inside the card */}
        <Pressable onPress={() => {}} style={styles.fill}>
          <KeyboardAvoidingView
            behavior={Platform.select({ ios: 'padding', android: undefined })}
            style={styles.fill}
          >
            {/* Bottom sheet look, like your original */}
            <Block justify="flex-end" style={styles.fill}>
              <Block
                safe
                card
                flex={0}
                color="rgba(0,0,0,0.8)"         // your theme
                style={[{ borderRadius: sizes.radius, overflow: 'hidden' }, contentStyle]}
              >
                {/* Header (title + close) */}
                {(title || true) && (
                  <Block
                    row
                    align="center"
                    justify="space-between"
                    padding={sizes.sm}
                    style={{ borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#000000' }}
                  >
                    <Text style={{ fontWeight: '600', fontSize: 18, color: colors.white }}>
                      {title ?? ''}
                    </Text>
                    <Button onPress={onRequestClose}>
                      <Image source={assets.close} color={colors.white} />
                    </Button>
                  </Block>
                )}

                {/* Body */}
                <Block flex={0} paddingHorizontal={sizes.padding} paddingVertical={sizes.sm}>
                  {props.children}
                </Block>
              </Block>
            </Block>
          </KeyboardAvoidingView>
        </Pressable>
      </Pressable>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  fill: { flex: 1 },
});

export default React.memo(Modal);
