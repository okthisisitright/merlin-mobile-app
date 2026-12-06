import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppHeader } from '../../src/components/common/AppHeader';
import { ScreenTransition } from '../../src/components/common/ScreenTransition';
import { clinicalProblems } from '../../src/data/calculatorRules';
import { calculateDailyWaterConsumption } from '../../src/services/calculatorEngine';
import { BirdCategory } from '../../src/types/calculator';
import { refinedColors as colors } from '../../src/theme/colors';
import { MotionPressable as Pressable } from '../../src/components/common/MotionPressable';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardLayout } from '../../src/hooks/useKeyboardVisible';
import { useReducedMotion } from '../../src/hooks/useReducedMotion';
import { useCalculatorSession, useCalculatorDispatch } from '../../src/state/CalculatorSessionProvider';
import { typography } from '../../src/theme/typography';
import { useHaptics } from '../../src/hooks/useHaptics';

const STEPS = ['Concern', 'Birds', 'Flock', 'Weight', 'Hours', 'Water'] as const;
const BIRD_CATEGORIES: { name: BirdCategory; note: string }[] = [
  { name: 'Broiler', note: 'Commercial meat flock' },
  { name: 'Layer', note: 'Egg production flock' },
  { name: 'Breeder', note: 'Parent stock flock' },
  { name: 'Desi', note: 'Backyard / indigenous flock' },
];
const DURATION_PRESETS = [
  { label: 'Half day', hours: '12' },
  { label: '1 day', hours: '24' },
  { label: '2 days', hours: '48' },
  { label: '4 days', hours: '96' },
] as const;

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export default function CalculatorScreen() {
  const params = useLocalSearchParams<{ reset?: string }>();
  const dispatch = useCalculatorDispatch();
  const previousReset = useRef<string | undefined>(undefined);
  useEffect(() => { if(params.reset && previousReset.current !== params.reset) {previousReset.current=params.reset;dispatch({type:'reset'});} },[params.reset,dispatch]);
  return <CalculatorFlow key={params.reset ?? 'calculator'} />;
}

function CalculatorFlow() {
  const router = useRouter();
  const { triggerLight, triggerSelection, triggerSuccess } = useHaptics();
  const session = useCalculatorSession();
  const dispatch = useCalculatorDispatch();
  const { step, problemId, birdCategory, flockCount, avgWeightKg, durationHours, manualWaterLitres } = session;
  const update = (patch: Partial<typeof session>) => dispatch({ type: 'update', patch });
  const setProblemId = (value: string) => update({ problemId: value });
  const setBirdCategory = (value: BirdCategory) => update({ birdCategory: value });
  const setFlockCount = (value: string) => update({ flockCount: value });
  const setAvgWeightKg = (value: string) => update({ avgWeightKg: value });
  const setDurationHours = (value: string) => update({ durationHours: value });
  const setManualWaterLitres = (value: string) => update({ manualWaterLitres: value });
  const insets = useSafeAreaInsets();
  const { keyboardVisible, keyboardOverlap, onContainerLayout } =
    useKeyboardLayout();
  const scrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const reduced = useReducedMotion();
  const [error, setError] = useState('');

  const stepOpacity = useMemo(() => new Animated.Value(1), []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [step]);

  useEffect(() => {
    if (keyboardVisible && step === 5) {
      const timer = setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 90);
      return () => clearTimeout(timer);
    }
  }, [keyboardVisible, step]);


  useEffect(() => {
    const animation = Animated.timing(stepOpacity, {
      toValue: 1, duration: reduced ? 0 : 160,
      easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== 'web',
    });
    stepOpacity.setValue(reduced ? 1 : 0.85);
    animation.start();
    return () => animation.stop();
  }, [step, reduced, stepOpacity]);

  const flock = Number(flockCount);
  const weight = Number(avgWeightKg);
  const hours = Number(durationHours);
  const safeHours = Number.isFinite(hours) && hours > 0 ? hours : 24;

  const waterEstimate = useMemo(
    () =>
      calculateDailyWaterConsumption(
        Number.isFinite(flock) ? flock : 0,
        Number.isFinite(weight) ? weight : 0,
        birdCategory,
        undefined,
        safeHours
      ),
    [birdCategory, flock, safeHours, weight]
  );

  const selectedProblem = useMemo(
    () => clinicalProblems.find((p) => p.id === problemId),
    [problemId]
  );

  const validateStep = () => {
    if (step === 2 && (!Number.isFinite(flock) || flock <= 0))
      return 'Enter a flock size greater than zero.';
    if (step === 3 && (!Number.isFinite(weight) || weight <= 0))
      return 'Enter a valid average bird weight.';
    if (step === 4 && (!Number.isFinite(hours) || hours <= 0))
      return 'Enter a cycle duration in hours greater than zero.';
    if (step === 5 && manualWaterLitres && Number(manualWaterLitres) <= 0)
      return 'Water intake must be greater than zero.';
    return '';
  };

  const continueFlow = () => {
    const nextError = validateStep();
    setError(nextError);
    if (nextError) return;
    triggerLight();
    if (step < STEPS.length - 1) {
      const nextStep = step + 1;
      if (nextStep === 5) {
        Keyboard.dismiss();
      }
      update({ step: nextStep });
      return;
    }
    Keyboard.dismiss();
    triggerSuccess();
    router.push({
      pathname: '/calculator-result',
      params: {
        problemId,
        birdCategory,
        flockCount,
        avgWeightKg,
        durationHours: String(safeHours),
        manualWaterLitres,
      },
    });
  };

  const goBack = () => {
    setError('');
    triggerLight();
    if (step <= 2) {
      Keyboard.dismiss();
    }
    if (step > 0) update({ step: step - 1 });
  };

  const renderStep = () => {
    if (step === 0) {
      return (
        <View style={styles.optionGrid}>
          {clinicalProblems.map((problem) => {
            const selected = problemId === problem.id;
            return (
              <Pressable
                key={problem.id}
                onPress={() => {
                  triggerSelection();
                  setProblemId(problem.id);
                }}
                style={({ pressed }) => [
                  styles.concernCard,
                  selected && styles.optionSelected,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
              >
                <View style={styles.concernTopRow}>
                  <View style={[styles.concernIcon, selected && styles.concernIconSelected]}>
                    <MaterialCommunityIcons
                      name={problem.icon as IconName}
                      size={24}
                      color={selected ? colors.onSecondary : colors.primary}
                    />
                  </View>
                  <View style={[styles.radioPip, selected && styles.radioPipActive]} />
                </View>
                <Text style={styles.concernName} numberOfLines={3}>
                  {problem.name}
                </Text>
              </Pressable>
            );
          })}
        </View>
      );
    }

    if (step === 1) {
      return (
        <View style={styles.selectionList}>
          {BIRD_CATEGORIES.map((item) => {
            const selected = birdCategory === item.name;
            return (
              <Pressable
                key={item.name}
                onPress={() => {
                  triggerSelection();
                  setBirdCategory(item.name);
                }}
                style={({ pressed }) => [
                  styles.selectionRow,
                  selected && styles.optionSelected,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
              >
                <View style={styles.selectionCopy}>
                  <Text style={styles.selectionText}>{item.name}</Text>
                  <Text style={styles.selectionNote}>{item.note}</Text>
                </View>
                <MaterialCommunityIcons
                  name={selected ? 'radiobox-marked' : 'radiobox-blank'}
                  size={24}
                  color={selected ? colors.primary : colors.outline}
                />
              </Pressable>
            );
          })}
        </View>
      );
    }

    if (step === 2 || step === 3) {
      const isFlock = step === 2;
      const value = isFlock ? flockCount : avgWeightKg;
      const setValue = isFlock ? setFlockCount : setAvgWeightKg;
      return (
        <View
          style={[
            styles.inputPanel,
            keyboardVisible && styles.inputPanelCompact,
          ]}
        >
          <Text style={styles.instrumentLabel}>
            {isFlock ? 'Total bird count' : 'Mean weight per bird'}
          </Text>
          <TextInput
            value={value}
            onChangeText={(text) => {
              setError('');
              setValue(text.replace(isFlock ? /[^0-9]/g : /[^0-9.]/g, ''));
            }}
            keyboardType={isFlock ? 'number-pad' : 'decimal-pad'}
            returnKeyType="done"
            blurOnSubmit
            onSubmitEditing={() => Keyboard.dismiss()}
            style={[
              styles.numberInput,
              keyboardVisible && styles.numberInputCompact,
            ]}
            autoFocus
            selectTextOnFocus
            accessibilityLabel={isFlock ? 'Flock size' : 'Average bird weight in kilograms'}
          />
          <Text style={styles.inputUnit}>{isFlock ? 'birds' : 'kilograms per bird'}</Text>
          {isFlock ? (
            <View
              style={[
                styles.quickRow,
                keyboardVisible && styles.quickRowCompact,
              ]}
            >
              {[5000, 10000, 25000, 50000].map((count) => {
                const active = flockCount === String(count);
                return (
                  <Pressable
                    key={count}
                    onPress={() => {
                      triggerSelection();
                      setError('');
                      setFlockCount(String(count));
                    }}
                    style={[styles.quickButton, active && styles.quickButtonActive]}
                  >
                    <Text style={[styles.quickText, active && styles.quickTextActive]}>
                      {count.toLocaleString()}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : (
            <View
              style={[
                styles.quickRow,
                keyboardVisible && styles.quickRowCompact,
              ]}
            >
              {['0.85', '1.45', '2.10', '2.60'].map((preset) => {
                const active = avgWeightKg === preset;
                return (
                  <Pressable
                    key={preset}
                    onPress={() => {
                      triggerSelection();
                      setError('');
                      setAvgWeightKg(preset);
                    }}
                    style={[styles.quickButton, active && styles.quickButtonActive]}
                  >
                    <Text style={[styles.quickText, active && styles.quickTextActive]}>
                      {preset} kg
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      );
    }

    if (step === 4) {
      return (
        <View
          style={[
            styles.inputPanel,
            keyboardVisible && styles.inputPanelCompact,
          ]}
        >
          <Text style={styles.instrumentLabel}>Medicine cycle duration</Text>
          <TextInput
            value={durationHours}
            onChangeText={(text) => {
              setError('');
              setDurationHours(text.replace(/[^0-9.]/g, ''));
            }}
            keyboardType="decimal-pad"
            returnKeyType="done"
            blurOnSubmit
            onSubmitEditing={() => Keyboard.dismiss()}
            style={[
              styles.numberInput,
              keyboardVisible && styles.numberInputCompact,
            ]}
            autoFocus
            selectTextOnFocus
            accessibilityLabel="Medicine cycle duration in hours"
          />
          <Text style={styles.inputUnit}>hours of treatment</Text>

          <View
            style={[
              styles.quickRow,
              keyboardVisible && styles.quickRowCompact,
            ]}
          >
            {DURATION_PRESETS.map((preset) => {
              const active = durationHours === preset.hours;
              return (
                <Pressable
                  key={preset.label}
                  onPress={() => {
                    triggerSelection();
                    setError('');
                    setDurationHours(preset.hours);
                  }}
                  style={[styles.durationPresetBtn, active && styles.quickButtonActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text style={[styles.durationPresetTitle, active && styles.quickTextActive]}>
                    {preset.label}
                  </Text>
                  <Text style={[styles.durationPresetSub, active && styles.durationPresetSubActive]}>
                    {preset.hours}h
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.liveWaterPreview}>
            <MaterialCommunityIcons name="water-outline" size={18} color={colors.primary} />
            <Text style={styles.liveWaterPreviewText}>
              Suggested water for {safeHours}h: {waterEstimate.suggestedLitres.toLocaleString()} L
            </Text>
          </View>
        </View>
      );
    }

    return (
      <View
        style={[
          styles.waterPanel,
          keyboardVisible && styles.waterPanelCompact,
        ]}
      >
        <View style={styles.waterHeaderBadge}>
          <MaterialCommunityIcons name="water-outline" size={22} color={colors.primary} />
          <Text style={styles.waterBadgeText}>Suggested for {safeHours} hours</Text>
        </View>
        <Text
          style={[
            styles.waterValue,
            keyboardVisible && styles.waterValueCompact,
          ]}
        >
          {waterEstimate.suggestedLitres.toLocaleString()} L
        </Text>
        <Text style={styles.waterCopy}>
          Calculated water for {safeHours}h ({waterEstimate.dailyLitres.toLocaleString()} L per 24h day)
        </Text>
        <View
          style={[
            styles.manualField,
            keyboardVisible && styles.manualFieldCompact,
          ]}
        >
          <Text style={styles.fieldLabel}>Use your measured water for these {safeHours} hours instead</Text>
          <TextInput
            value={manualWaterLitres}
            onChangeText={(text) => {
              setError('');
              setManualWaterLitres(text.replace(/[^0-9]/g, ''));
            }}
            onFocus={() => {
              setTimeout(() => {
                scrollRef.current?.scrollToEnd({ animated: true });
              }, 90);
            }}
            placeholder={`Optional litres for ${safeHours} hours`}
            placeholderTextColor={colors.outline}
            keyboardType="number-pad"
            returnKeyType="done"
            blurOnSubmit
            onSubmitEditing={() => Keyboard.dismiss()}
            style={styles.manualInput}
          />
        </View>
      </View>
    );
  };

  const prompts = [
    'What is the main flock concern?',
    'Which birds are being treated?',
    'How many birds are in the flock?',
    'What is the average bird weight?',
    'How long will you run this cycle?',
    'Confirm water for this cycle',
  ];

  return (
    <ScreenTransition variant="fade" style={styles.screen}>
      <View style={styles.screen} onLayout={onContainerLayout}>
        <View style={[styles.screen, { paddingBottom: keyboardOverlap }]}>
          <AppHeader tone="refined" title="Dose calculator" />
          <View style={styles.progressRow}>
            {STEPS.map((label, index) => (
              <View
                key={label}
                style={[
                  styles.progressSegment,
                  index < step && styles.progressComplete,
                  index === step && styles.progressActive,
                ]}
              />
            ))}
          </View>

          <ScrollView
            ref={scrollRef}
            contentContainerStyle={[
              styles.content,
              keyboardVisible && styles.contentCompact,
            ]}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.stepMetaRow}>
              <View style={styles.stepPill}>
                <Text style={styles.stepCount}>
                  Step {step + 1} of {STEPS.length}
                </Text>
              </View>
              {keyboardVisible ? (
                <Pressable
                  onPress={() => Keyboard.dismiss()}
                  style={styles.dismissKeyboardPill}
                  accessibilityRole="button"
                  accessibilityLabel="Dismiss keyboard"
                >
                  <MaterialCommunityIcons
                    name="keyboard-close"
                    size={16}
                    color={colors.primary}
                  />
                  <Text style={styles.dismissKeyboardText}>Done</Text>
                </Pressable>
              ) : step > 0 && selectedProblem ? (
                <View style={styles.contextPill}>
                  <Text style={styles.contextPillText} numberOfLines={1}>
                    {birdCategory} · {Number(flockCount || 0).toLocaleString()} · {safeHours}h
                  </Text>
                </View>
              ) : null}
            </View>

            <Animated.View
              style={{
                opacity: stepOpacity,
              }}
            >
              <Text
                style={[
                  styles.title,
                  keyboardVisible && styles.titleCompact,
                ]}
              >
                {prompts[step]}
              </Text>
              {renderStep()}
            </Animated.View>
          </ScrollView>
          <View
            style={{
              backgroundColor: colors.background,
              paddingHorizontal: 22,
              paddingTop: 8,
              paddingBottom: keyboardVisible
                ? 12
                : 94 + Math.max(insets.bottom, 14),
            }}
          >
            {error ? (
              <Text accessibilityLiveRegion="polite" style={styles.error}>
                {error}
              </Text>
            ) : null}
            <View style={styles.footer}>
              {step > 0 ? (
                <Pressable
                  onPress={goBack}
                  style={({ pressed }) => [
                    styles.backButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.backText}>Back</Text>
                </Pressable>
              ) : null}
              <Pressable
                onPress={continueFlow}
                style={({ pressed }) => [
                  styles.continueButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.continueText}>
                  {step === STEPS.length - 1 ? 'Calculate Dose' : 'Next Step'}
                </Text>
                <MaterialCommunityIcons
                  name="arrow-right"
                  size={20}
                  color={colors.onPrimary}
                />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </ScreenTransition>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 22,
    paddingTop: 10,
  },
  progressSegment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.surfaceContainerHigh,
  },
  progressComplete: {
    backgroundColor: colors.primary,
  },
  progressActive: {
    backgroundColor: colors.accent,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 24,
  },
  contentCompact: {
    paddingTop: 12,
    paddingBottom: 16,
  },
  stepMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  stepPill: { paddingVertical: 4 },
  stepCount: {
    ...typography.monoSm,
    color: colors.onSurface,
  },
  contextPill: { paddingVertical: 4, maxWidth: '62%' },
  contextPillText: {
    ...typography.monoSm,
    color: colors.primary,
  },
  dismissKeyboardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  dismissKeyboardText: {
    ...typography.monoSm,
    color: colors.primary,
  },
  title: {
    ...typography.headlineLg,
    color: colors.onSurface,
    marginBottom: 22,
  },
  titleCompact: {
    fontSize: 22,
    lineHeight: 28,
    marginBottom: 12,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  concernCard: {
    width: '48.2%',
    minHeight: 142,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
    justifyContent: 'space-between',
  },
  optionSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
    backgroundColor: colors.accentSoft,
  },
  concernTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  concernIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceContainerLow,
  },
  concernIconSelected: {
    backgroundColor: colors.accent,
  },
  radioPip: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.surfaceContainerHigh,
  },
  radioPipActive: {
    backgroundColor: colors.primary,
  },
  concernName: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  selectionList: {
    gap: 12,
  },
  selectionRow: {
    minHeight: 74,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectionCopy: {
    flex: 1,
    paddingRight: 12,
  },
  selectionText: {
    ...typography.headlineSm,
    color: colors.onSurface,
  },
  selectionNote: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  inputPanel: {
    minHeight: 268,
    borderRadius: 28,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputPanelCompact: {
    minHeight: 184,
    padding: 16,
  },
  instrumentLabel: {
    ...typography.monoSm,
    color: colors.onSurfaceVariant,
    marginBottom: 8,
  },
  numberInput: {
    ...typography.monoLg,
    fontSize: 38,
    lineHeight: 46,
    color: colors.onSurface,
    minWidth: 180,
    maxWidth: '100%',
    height: 76,
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.accent,
  },
  numberInputCompact: {
    fontSize: 32,
    lineHeight: 38,
    height: 58,
  },
  inputUnit: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 12,
  },
  quickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 22,
    width: '100%',
  },
  quickRowCompact: {
    marginTop: 14,
  },
  quickButton: {
    minHeight: 42,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationPresetBtn: {
    flexBasis: '46%',
    flexGrow: 1,
    minWidth: 104,
    minHeight: 54,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationPresetTitle: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  durationPresetSub: {
    ...typography.monoSm,
    color: colors.onSurfaceVariant,
    marginTop: 1,
  },
  durationPresetSubActive: {
    color: colors.accent,
  },
  quickButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  quickText: {
    ...typography.monoSm,
    color: colors.onSurface,
  },
  quickTextActive: {
    color: colors.onPrimary,
  },
  liveWaterPreview: {
    marginTop: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: '100%',
  },
  liveWaterPreviewText: {
    ...typography.monoSm,
    color: colors.primary,
    flexShrink: 1,
  },
  waterPanel: {
    borderRadius: 28,
    backgroundColor: colors.surfaceBright,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
  },
  waterPanelCompact: {
    padding: 16,
  },
  waterHeaderBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.accentSoft,
  },
  waterBadgeText: {
    ...typography.monoSm,
    color: colors.primary,
  },
  waterValue: {
    ...typography.monoLg,
    fontSize: 38,
    lineHeight: 46,
    color: colors.onSurface,
    marginTop: 16,
  },
  waterValueCompact: {
    fontSize: 30,
    lineHeight: 36,
    marginTop: 10,
  },
  waterCopy: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 4,
  },
  manualField: {
    width: '100%',
    marginTop: 28,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  manualFieldCompact: {
    marginTop: 16,
    paddingTop: 14,
  },
  fieldLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
    marginBottom: 10,
  },
  manualInput: {
    height: 54,
    borderRadius: 18,
    paddingHorizontal: 16,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.border,
    ...typography.monoMd,
    color: colors.onSurface,
  },
  error: {
    ...typography.bodySm,
    color: colors.error,
    marginTop: 14,
  },
  footer: {
    marginTop: 8,
    flexDirection: 'row',
    gap: 12,
  },
  backButton: {
    minWidth: 96,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceBright,
  },
  backText: {
    ...typography.labelLg,
    color: colors.onSurface,
  },
  continueButton: {
    flex: 1,
    minHeight: 56,
    borderRadius: 28,
    backgroundColor: '#24633F',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.98 }],
  },
});
