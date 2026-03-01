import { useState } from 'react';
import { Platform, StyleSheet, Text as RNText, View as RNView } from 'react-native';
import {
  BottomSheet,
  Button,
  Capsule,
  Chart,
  Circle,
  ConfirmationDialog,
  ConcentricRectangle,
  ContentUnavailableView,
  ContextMenu,
  Divider,
  Ellipse,
  GlassEffectContainer,
  Grid,
  Group,
  Host,
  HStack,
  Image,
  Label,
  Menu,
  Namespace,
  Popover,
  Rectangle,
  RNHostView,
  RoundedRectangle,
  ScrollView,
  ShareLink,
  Text,
  UnevenRoundedRectangle,
  VStack,
} from '@expo/ui/swift-ui';
import {
  background,
  buttonStyle,
  clipShape,
  foregroundStyle,
  frame,
  padding,
} from '@expo/ui/swift-ui/modifiers';

const chartData = [
  { x: 'Mon', y: 2 },
  { x: 'Tue', y: 4 },
  { x: 'Wed', y: 6 },
  { x: 'Thu', y: 3 },
  { x: 'Fri', y: 5 },
];

const namespaceId = 'expo-ui-swiftui-namespace';

export default function AdvancedSwiftUIScreen() {
  const iosVersion = typeof Platform.Version === 'number' ? Platform.Version : 0;

  const [isPopoverPresented, setIsPopoverPresented] = useState(false);
  const [isDialogPresented, setIsDialogPresented] = useState(false);
  const [isSheetPresented, setIsSheetPresented] = useState(false);
  const [lastAction, setLastAction] = useState('None');

  return (
    <Host style={styles.host} useViewportSizeMeasurement>
      <ScrollView axes="vertical" showsIndicators>
        <VStack spacing={18} modifiers={[padding({ all: 16 })]}>
          <VStack spacing={4}>
            <Text>SwiftUI Advanced Components</Text>
            <Text modifiers={[foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
              Menus, presentation APIs, charts, shapes, and RN interop.
            </Text>
          </VStack>

          <HStack spacing={12} alignment="center">
            <Menu label="Quick actions" systemImage="ellipsis.circle">
              <Button label="Duplicate" onPress={() => setLastAction('Duplicate')} />
              <Divider />
              <Button label="Delete" role="destructive" onPress={() => setLastAction('Delete')} />
            </Menu>

            <Popover isPresented={isPopoverPresented} onIsPresentedChange={setIsPopoverPresented}>
              <Popover.Trigger>
                <Button label="Open popover" />
              </Popover.Trigger>
              <Popover.Content>
                <VStack spacing={8} modifiers={[padding({ all: 12 })]}>
                  <Text>Popover content rendered in SwiftUI.</Text>
                  <Button label="Close" onPress={() => setIsPopoverPresented(false)} />
                </VStack>
              </Popover.Content>
            </Popover>
          </HStack>

          <ContextMenu>
            <ContextMenu.Trigger>
              <Button label="Long press for context menu" modifiers={[buttonStyle('bordered')]} />
            </ContextMenu.Trigger>
            <ContextMenu.Preview>
              <VStack spacing={8} modifiers={[padding({ all: 12 })]}>
                <Image systemName="doc.text" size={20} color="#2563EB" />
                <Text>Draft.md</Text>
              </VStack>
            </ContextMenu.Preview>
            <ContextMenu.Items>
              <Button label="Rename" onPress={() => setLastAction('Rename')} />
              <Button label="Archive" onPress={() => setLastAction('Archive')} />
            </ContextMenu.Items>
          </ContextMenu>

          <ConfirmationDialog
            title="Publish update?"
            isPresented={isDialogPresented}
            onIsPresentedChange={setIsDialogPresented}>
            <ConfirmationDialog.Trigger>
              <Button label="Open confirmation dialog" onPress={() => setIsDialogPresented(true)} />
            </ConfirmationDialog.Trigger>
            <ConfirmationDialog.Actions>
              <Button label="Publish" onPress={() => setLastAction('Published')} />
              <Button label="Cancel" role="cancel" onPress={() => setLastAction('Cancelled')} />
            </ConfirmationDialog.Actions>
            <ConfirmationDialog.Message>
              <Text>This will push changes to all testers.</Text>
            </ConfirmationDialog.Message>
          </ConfirmationDialog>

          <Button label="Open bottom sheet" onPress={() => setIsSheetPresented(true)} />
          <BottomSheet isPresented={isSheetPresented} onIsPresentedChange={setIsSheetPresented}>
            <Group modifiers={[padding({ all: 16 })]}>
              <VStack spacing={10}>
                <Text>BottomSheet content</Text>
                <Text modifiers={[foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}>
                  Last action: {lastAction}
                </Text>
                <Button label="Dismiss" onPress={() => setIsSheetPresented(false)} />
              </VStack>
            </Group>
          </BottomSheet>

          <Divider />

          {iosVersion >= 16 ? (
            <VStack spacing={8}>
              <Text>Chart (iOS 16+)</Text>
              <Chart data={chartData} type="bar" showLegend barStyle={{ cornerRadius: 6 }} />
            </VStack>
          ) : (
            <Text>Chart requires iOS 16+.</Text>
          )}

          {iosVersion >= 17 ? (
            <ContentUnavailableView
              title="No Reports"
              systemImage="tray"
              description="Generate your first report from the dashboard."
            />
          ) : (
            <Text>ContentUnavailableView requires iOS 17+.</Text>
          )}

          {iosVersion >= 16 ? (
            <ShareLink item="https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/">
              <Label title="Share SwiftUI docs" systemImage="square.and.arrow.up" />
            </ShareLink>
          ) : (
            <Text>ShareLink requires iOS 16+.</Text>
          )}

          <Namespace id={namespaceId}>
            <GlassEffectContainer spacing={10}>
              <HStack spacing={10} alignment="center">
                <Image
                  systemName="sparkles"
                  color="white"
                  size={16}
                  modifiers={[
                    frame({ width: 28, height: 28 }),
                    background('#2563EB'),
                    clipShape('roundedRectangle', 6),
                  ]}
                />
                <Text>Namespace + GlassEffectContainer</Text>
              </HStack>
            </GlassEffectContainer>
          </Namespace>

          <VStack spacing={8}>
            <Text>Grid</Text>
            <Grid horizontalSpacing={18} verticalSpacing={10}>
              <Grid.Row>
                <Text>Q1</Text>
                <Text>24%</Text>
              </Grid.Row>
              <Grid.Row>
                <Text>Q2</Text>
                <Text>48%</Text>
              </Grid.Row>
              <Grid.Row>
                <Text>Q3</Text>
                <Text>74%</Text>
              </Grid.Row>
            </Grid>
          </VStack>

          <VStack spacing={8}>
            <Text>Shapes</Text>
            <HStack spacing={10} alignment="center">
              <Rectangle modifiers={[frame({ width: 22, height: 22 }), foregroundStyle('#0EA5E9')]} />
              <RoundedRectangle
                cornerRadius={6}
                modifiers={[frame({ width: 22, height: 22 }), foregroundStyle('#FB7185')]}
              />
              <Ellipse modifiers={[frame({ width: 28, height: 20 }), foregroundStyle('#F59E0B')]} />
              <UnevenRoundedRectangle
                topLeadingRadius={10}
                bottomTrailingRadius={10}
                modifiers={[frame({ width: 24, height: 24 }), foregroundStyle('#22C55E')]}
              />
              <Capsule modifiers={[frame({ width: 30, height: 18 }), foregroundStyle('#A78BFA')]} />
              <Circle modifiers={[frame({ width: 22, height: 22 }), foregroundStyle('#EF4444')]} />
            </HStack>
            <ConcentricRectangle
              modifiers={[frame({ width: 50, height: 30 }), foregroundStyle('#14B8A6')]}
            />
          </VStack>

          <VStack spacing={8}>
            <Text>RNHostView</Text>
            <RNHostView matchContents>
              <RNView style={styles.rnCard}>
                <RNText style={styles.rnTitle}>React Native inside SwiftUI</RNText>
                <RNText style={styles.rnBody}>
                  RNHostView renders regular React Native elements in this SwiftUI tree.
                </RNText>
              </RNView>
            </RNHostView>
          </VStack>
        </VStack>
      </ScrollView>
    </Host>
  );
}

const styles = StyleSheet.create({
  host: {
    flex: 1,
  },
  rnCard: {
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 10,
    minWidth: 240,
  },
  rnTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  rnBody: {
    fontSize: 12,
    color: '#334155',
    lineHeight: 18,
  },
});
