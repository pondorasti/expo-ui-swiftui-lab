import { useState } from 'react';
import { Platform, StyleSheet } from 'react-native';
import {
  Button,
  ColorPicker,
  DatePicker,
  DisclosureGroup,
  Divider,
  Form,
  Gauge,
  Host,
  HStack,
  Image,
  Label,
  LabeledContent,
  List,
  Picker,
  ProgressView,
  ScrollView,
  Section,
  SecureField,
  Slider,
  Spacer,
  Stepper,
  Text,
  TextField,
  Toggle,
  VStack,
  ZStack,
} from '@expo/ui/swift-ui';
import { frame, foregroundStyle, padding, tag, tint } from '@expo/ui/swift-ui/modifiers';

const initialTasks = ['Kickoff sync', 'Wireframe review', 'QA checklist'];

type Plan = 'starter' | 'pro' | 'team';

export default function CoreSwiftUIScreen() {
  const iosVersion = typeof Platform.Version === 'number' ? Platform.Version : 0;

  const [isEnabled, setIsEnabled] = useState(true);
  const [sliderValue, setSliderValue] = useState(42);
  const [stepperValue, setStepperValue] = useState(2);
  const [plan, setPlan] = useState<Plan>('pro');
  const [accentColor, setAccentColor] = useState<string | null>('#2D6DF6');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [progress, setProgress] = useState(0.62);
  const [isDisclosureOpen, setIsDisclosureOpen] = useState(true);
  const [notes, setNotes] = useState('');
  const [password, setPassword] = useState('');
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedRows, setSelectedRows] = useState<(string | number)[]>([]);
  const [resetToken, setResetToken] = useState(0);

  const resetDemo = () => {
    setIsEnabled(true);
    setSliderValue(42);
    setStepperValue(2);
    setPlan('pro');
    setAccentColor('#2D6DF6');
    setSelectedDate(new Date());
    setProgress(0.62);
    setIsDisclosureOpen(true);
    setNotes('');
    setPassword('');
    setTasks(initialTasks);
    setSelectedRows([]);
    setResetToken((value) => value + 1);
  };

  const deleteTasks = (indices: number[]) => {
    setTasks((current) => current.filter((_, index) => !indices.includes(index)));
  };

  return (
    <Host style={styles.host} useViewportSizeMeasurement modifiers={[tint(accentColor ?? '#2D6DF6')]}>
      <ScrollView axes="vertical" showsIndicators>
        <VStack spacing={18} modifiers={[padding({ all: 16 })]}>
          <VStack spacing={4}>
            <Text>SwiftUI Core Components</Text>
            <Text modifiers={[foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
              iOS {iosVersion}. Layout, controls, text input, and list primitives.
            </Text>
          </VStack>

          <HStack spacing={12} alignment="center">
            <Image systemName="swift" size={30} color="#F97316" />
            <Label title="Expo UI SwiftUI" systemImage="sparkles" />
            <Spacer />
            <Button label="Reset demo" onPress={resetDemo} />
          </HStack>

          <Divider />

          <VStack spacing={10}>
            <Text>Stack Layout</Text>
            <HStack spacing={12} alignment="center">
              <Text modifiers={[padding({ all: 6 })]}>HStack + Spacer</Text>
              <Spacer />
              <ZStack modifiers={[frame({ width: 44, height: 44 })]}>
                <Image systemName="square.fill" size={44} color="#BFDBFE" />
                <Text>Z</Text>
              </ZStack>
            </HStack>
          </VStack>

          <Divider />

          <Form>
            <Section title="Controls">
              <Toggle label="Enable notifications" isOn={isEnabled} onIsOnChange={setIsEnabled} />
              <Slider
                value={sliderValue}
                min={0}
                max={100}
                step={1}
                label={<Text>Volume: {sliderValue}</Text>}
                onValueChange={setSliderValue}
              />
              <Stepper
                key={`stepper-${resetToken}`}
                label={`Items per batch: ${stepperValue}`}
                defaultValue={stepperValue}
                min={1}
                max={10}
                onValueChanged={(value) => {
                  setStepperValue(value);
                  setProgress(Math.min(1, value / 10));
                }}
              />
              <DatePicker
                title="Target date"
                selection={selectedDate}
                onDateChange={setSelectedDate}
                displayedComponents={['date', 'hourAndMinute']}
              />
              <Picker<Plan> label="Plan" selection={plan} onSelectionChange={setPlan}>
                <Text modifiers={[tag('starter')]}>Starter</Text>
                <Text modifiers={[tag('pro')]}>Pro</Text>
                <Text modifiers={[tag('team')]}>Team</Text>
              </Picker>
              <ColorPicker
                label="Accent color"
                selection={accentColor}
                onSelectionChange={setAccentColor}
                supportsOpacity={false}
              />
            </Section>

            <Section title="Text Input">
              <TextField
                key={`notes-${resetToken}`}
                placeholder="Project notes"
                defaultValue={notes}
                onChangeText={setNotes}
              />
              <SecureField
                key={`password-${resetToken}`}
                placeholder="Temporary password"
                defaultValue={password}
                onChangeText={setPassword}
              />
              <DisclosureGroup
                label="Preview notes"
                isExpanded={isDisclosureOpen}
                onIsExpandedChange={setIsDisclosureOpen}>
                <Text modifiers={[foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                  {notes.length > 0 ? notes : 'No notes yet.'}
                </Text>
              </DisclosureGroup>
            </Section>

            <Section title="Status">
              <ProgressView value={progress}>
                <Text>Build progress</Text>
              </ProgressView>
              <Gauge
                value={progress}
                min={0}
                max={1}
                currentValueLabel={<Text>{Math.round(progress * 100)}%</Text>}>
                <Text>CI health</Text>
              </Gauge>
              {iosVersion >= 16 ? (
                <LabeledContent label="Selected plan">
                  <Text>{plan}</Text>
                </LabeledContent>
              ) : (
                <Text>Selected plan: {plan}</Text>
              )}
            </Section>

            <Section title="List + Section">
              <List selection={selectedRows} onSelectionChange={setSelectedRows}>
                <List.ForEach onDelete={deleteTasks}>
                  {tasks.map((task) => (
                    <Text key={task} modifiers={[tag(task)]}>
                      {task}
                    </Text>
                  ))}
                </List.ForEach>
              </List>
            </Section>
          </Form>
        </VStack>
      </ScrollView>
    </Host>
  );
}

const styles = StyleSheet.create({
  host: {
    flex: 1,
  },
});
